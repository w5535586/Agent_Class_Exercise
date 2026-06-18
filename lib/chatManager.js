import { client, DEFAULT_MODEL } from './openai.js';
import { AVAILABLE_TOOLS, tools } from './toolRegistry.js';
import { spinner } from '../utils/spinner.js';

export const SYSTEM_PROMPT =
  '你是台北生活小幫手，請用繁體中文回答。你可以查詢現在時間，也能查詢台北市各行政區的 YouBike 可借站點。當使用者問現在幾點、日期或時間時，請呼叫 get_current_time。當使用者問某行政區有沒有 YouBike 可以借時，請呼叫 get_youbike_by_district，並使用行政區名稱（例如大安區、信義區），不要只傳台北市。';

const MAX_TOOL_ROUNDS = 5;

export function createMessages() {
  return [{ role: 'system', content: SYSTEM_PROMPT }];
}

export async function chat(userQuestion, messages) {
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
      return message.content?.trim() || '（模型沒有回傳文字內容，請再試一次）';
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
      return '（工具呼叫次數過多，請換個問題再試）';
    }
  }

  return '（無法完成回覆，請再試一次）';
}
