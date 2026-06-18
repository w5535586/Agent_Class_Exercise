import {
  addDocument,
  clearDocuments,
  getDocumentCount,
} from '../db/vectorStore.js';
import { knowledgeItems } from '../data/knowledge.js';

export async function initKnowledgeBase() {
  console.log('開始初始化知識庫...\n');

  await clearDocuments();

  for (const item of knowledgeItems) {
    console.log(`加入：${item.title}`);
    await addDocument(item);
  }

  console.log(`\n知識庫初始化完成，共 ${getDocumentCount()} 筆資料。\n`);
}
