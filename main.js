import { input } from '@inquirer/prompts';
import { client, DEFAULT_MODEL } from './lib/openai.js';
import { getConvertUnitTool, convertUnit } from './tools/convert_unit.js';
import { spinner } from './utils/spinner.js';

const AVAILABLE_TOOLS = {
  convert_unit: convertUnit,
};

const tools = [getConvertUnitTool];

const messages = [
  {
    role: 'system',
    content:
      '你是單位換算助理，請用繁體中文回覆。當使用者詢問溫度、距離、重量換算時，務必呼叫 convert_unit 工具。呼叫工具時，from_unit 與 to_unit 請使用 C、F、km、mile、kg、lb。',
  },
];

const MAX_TOOL_ROUNDS = 5;

try {
  while (true) {
    const userQuestion = (await input({ message: '請輸入你的問題：' })).trim();

    if (userQuestion === '') continue;
    if (userQuestion.toLowerCase() === 'exit') {
      console.log('再會~');
      break;
    }

    messages.push({ role: 'user', content: userQuestion });

    for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
      const spin = spinner('思考中...').start();
      let response;

      try {
        response = await client.chat.completions.create({
          model: DEFAULT_MODEL,
          messages,
          tools,
          tool_choice: 'auto',
        });
      } finally {
        spin.stop();
      }

      const message = response.choices[0].message;
      messages.push(message);

      if (!message.tool_calls || message.tool_calls.length === 0) {
        const reply = message.content?.trim();
        if (reply) {
          console.log(`\n${reply}\n`);
        } else {
          console.log('\n（模型沒有回傳文字內容，請再試一次）\n');
        }
        break;
      }

      for (const toolCall of message.tool_calls) {
        const fnName = toolCall.function.name;
        const args = JSON.parse(toolCall.function.arguments);
        console.log(`\n[呼叫工具] ${fnName}(${JSON.stringify(args)})`);

        const fn = AVAILABLE_TOOLS[fnName];
        if (!fn) {
          throw new Error(`未註冊的工具：${fnName}`);
        }

        const result = await fn(args);
        console.log(`[工具結果] ${JSON.stringify(result)}`);

        messages.push({
          role: 'tool',
          tool_call_id: toolCall.id,
          content: JSON.stringify(result),
        });
      }

      if (round === MAX_TOOL_ROUNDS - 1) {
        console.log('\n（工具呼叫次數過多，請換個問題再試）\n');
      }
    }
  }
} catch (err) {
  if (err.name === 'ExitPromptError') {
    console.log('\n再會~');
  } else {
    console.error('\n發生錯誤：', err.message || err);
    throw err;
  }
}
