import OpenAI from 'openai';
import { OPENAI_API_KEY } from '../config.js';

if (!OPENAI_API_KEY) {
  throw new Error(
    '缺少 OPENAI_API_KEY。請在專案根目錄建立 .env 並設定 OPENAI_API_KEY=你的金鑰。'
  );
}

export const client = new OpenAI({ apiKey: OPENAI_API_KEY });

export const DEFAULT_MODEL = 'gpt-5-mini';
