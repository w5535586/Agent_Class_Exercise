import { client } from './openai.js';

export const EMBEDDING_MODEL = 'text-embedding-3-small';

export async function createEmbedding(text) {
  const response = await client.embeddings.create({
    model: EMBEDDING_MODEL,
    input: text,
  });

  return response.data[0].embedding;
}
