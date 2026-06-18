# HW3.Mini_KB — 迷你知識庫

AI Agent 開發實戰課程 **課後作業（B）作業 3**：使用向量資料庫建立小型知識庫並測試搜尋功能。

本專案以「開發工具介紹」為主題，建立 5 筆知識內容（VS Code、Git、Docker、Postman、npm），透過 Embeddings API 向量化後存入知識庫，並以語意相似度搜尋。

## 功能特色

- OpenAI Embeddings 向量化（`text-embedding-3-small`）
- 向量資料庫儲存與搜尋（lowdb + JSON）
- 知識庫自動初始化（5 筆開發工具介紹）
- 支援自訂搜尋與作業測試（3 種不同問法）

## 專案結構

```
HW3.Mini_KB/
├── main.js                  # 主程式（初始化 + 選單操作）
├── init_kb.js               # 知識庫初始化程式
├── search.js                # 搜尋測試程式
├── data/knowledge.js        # 5 筆知識內容
├── db/vectorStore.js        # 向量資料庫操作
├── lib/
│   ├── embeddings.js        # Embeddings API
│   ├── similarity.js        # 餘弦相似度計算
│   ├── initKnowledgeBase.js
│   └── runSearchTests.js
└── .data/vectors.json       # 向量資料（執行時產生）
```

## 安裝與執行

```bash
npm install
cp .env.example .env   # 填入 OPENAI_API_KEY
node main.js
```

主程式會自動初始化知識庫，並提供選單：搜尋、作業測試、重新初始化。

## 作業完成項目

- [x] Embeddings 相關程式
- [x] 向量資料庫操作程式
- [x] 知識庫初始化程式（5 筆知識內容）
- [x] 搜尋測試程式（3 種不同問法驗證相關性）

---

## 程式執行紀錄（CMD）

<details>
<summary>點此展開完整終端機輸出（3 種問法搜尋測試）</summary>

```text
~/projects/stackblitz-starters-gr6bqb5o
❯ node main.js
作業 3：迷你知識庫

✔ 請選擇功能 執行作業測試（3 種問法）
開始搜尋測試（3 種不同問法）

--- 測試 1 ---
問題：我想找一個可以寫程式、還能裝外掛的編輯器
最相關：VS Code（相似度：0.4889）
內容：Visual Studio Code（VS Code）是微軟推出的免費程式碼編輯器，支援語法高亮、IntelliSense 自動完成、除錯與 Git 整合，並可透過擴充套件擴充功能，是開發者常用的編輯工具。

--- 測試 2 ---
問題：團隊要怎麼一起管理程式碼版本？
最相關：Git（相似度：0.5592）
內容：Git 是分散式版本控制系統，可追蹤程式碼變更、建立分支與合併，並透過 GitHub 等平台進行團隊協作。常用指令包含 git init、git add、git commit 與 git push。

--- 測試 3 ---
問題：要怎麼測試 REST API 的回應？
最相關：Postman（相似度：0.5930）
內容：Postman 是 API 測試與開發工具，可發送 HTTP 請求、管理 API 集合、設定環境變數，並協助開發者驗證 REST API 的回應內容與狀態碼。

✔ 請選擇功能 離開
再見！
```

</details>

## 注意事項

- 請勿將 `.env` 或 API Key 提交至 GitHub
- `.data/` 資料夾內含向量資料，可依需求決定是否加入版控
