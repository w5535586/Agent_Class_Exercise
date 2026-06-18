import { getDocumentCount } from './db/vectorStore.js';
import { runSearchTests } from './lib/runSearchTests.js';

if (getDocumentCount() === 0) {
  console.error('知識庫是空的，請先執行：node main.js');
  process.exit(1);
}

await runSearchTests();
