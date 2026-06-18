import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import { createEmbedding } from '../lib/embeddings.js';
import { cosineSimilarity } from '../lib/similarity.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '..', '.data');

if (!existsSync(DATA_DIR)) {
  mkdirSync(DATA_DIR, { recursive: true });
}

const filepath = join(DATA_DIR, 'vectors.json');
const adapter = new JSONFile(filepath);
const db = new Low(adapter, { documents: [] });

await db.read();

export function getDocumentCount() {
  return db.data.documents.length;
}

export async function clearDocuments() {
  db.data.documents = [];
  await db.write();
}

export async function addDocument({ id, title, content }) {
  const embedding = await createEmbedding(content);

  db.data.documents.push({
    id,
    title,
    content,
    embedding,
  });

  await db.write();
}

export async function search(query, topK = 3) {
  if (db.data.documents.length === 0) {
    throw new Error('知識庫是空的，請先執行 node main.js 初始化資料。');
  }

  const queryEmbedding = await createEmbedding(query);

  const results = db.data.documents
    .map((doc) => ({
      id: doc.id,
      title: doc.title,
      content: doc.content,
      score: cosineSimilarity(queryEmbedding, doc.embedding),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  return results;
}
