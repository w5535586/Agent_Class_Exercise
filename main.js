import { input } from '@inquirer/prompts';
import OpenAI from 'openai';
import { OPENAI_API_KEY } from './config.js';
import { initMessage, addMessage, getMessages } from './db/messages.js';

const client = new OpenAI({ apiKey: OPENAI_API_KEY });

// system prompt 至少 50 字
await initMessage(
  '你是一位日語旅遊會話小老師，專門教授旅遊常用日語，幫助學生在日本旅行時能自然交流。你的說話風格親切、簡單易懂，會舉例並附上中文翻譯，並且會補充一些文化小知識。'
);

try {
  while (true) {
    const userQuestion = (await input({ message: '請輸入你的問題：' })).trim();

    if (userQuestion === '') continue;
    if (userQuestion.toLowerCase() === 'exit') {
      console.log('再會~');
      break;
    }

    await addMessage(userQuestion);

    const response = await client.chat.completions.create({
      model: 'gpt-5-mini',
      messages: getMessages(), // 保留完整對話，確保記憶功能
    });

    const content = response.choices[0].message.content;
    console.log(content);

    await addMessage(content, 'assistant');
  }
} catch (err) {
  if (err.name === 'ExitPromptError') {
    console.log('\n再會~');
  } else {
    throw err;
  }
}
