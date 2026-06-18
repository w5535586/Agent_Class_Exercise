import { input, select } from '@inquirer/prompts';
import { getDocumentCount, search } from './db/vectorStore.js';
import { initKnowledgeBase } from './lib/initKnowledgeBase.js';
import { runSearchTests } from './lib/runSearchTests.js';

console.log('作業 3：迷你知識庫\n');

if (getDocumentCount() === 0) {
  console.log('偵測到知識庫尚未建立，將自動初始化...\n');
  await initKnowledgeBase();
}

try {
  while (true) {
    const action = await select({
      message: '請選擇功能',
      choices: [
        { name: '搜尋知識庫', value: 'search' },
        { name: '執行作業測試（3 種問法）', value: 'test' },
        { name: '重新初始化知識庫', value: 'init' },
        { name: '離開', value: 'exit' },
      ],
    });

    if (action === 'exit') {
      console.log('再見！');
      break;
    }

    if (action === 'init') {
      await initKnowledgeBase();
      continue;
    }

    if (action === 'test') {
      await runSearchTests();
      continue;
    }

    const query = (await input({ message: '請輸入搜尋問題：' })).trim();
    if (query === '') continue;

    const results = await search(query, 3);

    console.log('\n搜尋結果：');
    for (const [index, result] of results.entries()) {
      console.log(
        `\n${index + 1}. ${result.title}（相似度：${result.score.toFixed(4)}）`
      );
      console.log(result.content);
    }
    console.log();
  }
} catch (err) {
  if (err.name === 'ExitPromptError') {
    console.log('\n再見！');
  } else {
    console.error('\n發生錯誤：', err.message || err);
    throw err;
  }
}
