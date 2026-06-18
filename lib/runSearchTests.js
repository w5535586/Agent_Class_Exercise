import { search } from '../db/vectorStore.js';

export const TEST_QUERIES = [
  '我想找一個可以寫程式、還能裝外掛的編輯器',
  '團隊要怎麼一起管理程式碼版本？',
  '要怎麼測試 REST API 的回應？',
];

export async function runSearchTests() {
  console.log('開始搜尋測試（3 種不同問法）\n');

  for (const [index, query] of TEST_QUERIES.entries()) {
    console.log(`--- 測試 ${index + 1} ---`);
    console.log(`問題：${query}`);

    const results = await search(query, 1);
    const top = results[0];

    console.log(`最相關：${top.title}（相似度：${top.score.toFixed(4)}）`);
    console.log(`內容：${top.content}\n`);
  }
}
