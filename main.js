import { input } from '@inquirer/prompts';
import { chat, createMessages } from './lib/chatManager.js';

const messages = createMessages();

console.log('作業 4：YouBike 與時間小幫手');
console.log('輸入 exit 可離開\n');

try {
  while (true) {
    const userQuestion = (await input({ message: '請輸入你的問題：' })).trim();

    if (userQuestion === '') continue;
    if (userQuestion.toLowerCase() === 'exit') {
      console.log('再會~');
      break;
    }

    const reply = await chat(userQuestion, messages);
    console.log(`\n${reply}\n`);
  }
} catch (err) {
  if (err.name === 'ExitPromptError') {
    console.log('\n再會~');
  } else {
    console.error('\n發生錯誤：', err.message || err);
    throw err;
  }
}
