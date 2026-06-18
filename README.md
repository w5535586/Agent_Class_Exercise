# HW2.Convert_Unit — 單位換算工具

AI Agent 開發實戰課程 **課後作業（B）作業 2**：新增 Function Calling 單位換算工具。

本專案實作 `convert_unit` 工具，讓 AI 可進行攝氏/華氏、公里/英里、公斤/磅的單位換算，並整合至互動式主程式。

## 功能特色

- Function Calling 單位換算工具（`convert_unit`）
- 支援三組換算：°C ↔ °F、km ↔ mile、kg ↔ lb
- 不支援的單位組合會回傳錯誤訊息
- 互動式 CLI，可看到工具呼叫與結果

## 專案結構

```
HW2.Convert_Unit/
├── main.js              # 主程式（互動式對話 + 工具呼叫）
├── function_call.js     # 工具註冊與 Function Calling 示範
├── tools/
│   └── convert_unit.js  # 單位換算工具（JSON Schema + 實作）
├── lib/openai.js
└── config.js
```

## 安裝與執行

```bash
npm install
cp .env.example .env   # 填入 OPENAI_API_KEY
node main.js
```

輸入 `exit` 可結束程式。

## 作業完成項目

- [x] 建立單位換算工具檔案，定義 `convert_unit` JSON Schema
- [x] 實作攝氏/華氏、公里/英里、公斤/磅換算
- [x] 不支援單位組合回傳錯誤訊息
- [x] 在工具註冊中註冊工具
- [x] 測試 AI 正確呼叫單位換算工具

---

## 程式執行紀錄（CMD）

<details>
<summary>點此展開完整終端機輸出（3 組換算測試）</summary>

```text
~/projects/stackblitz-starters-mjrc2qus
❯ node main.js
(node:28) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/projects/stackblitz-starters-mjrc2qus/main.js is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/projects/stackblitz-starters-mjrc2qus/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
✔ 請輸入你的問題： 25 度 C 是華氏幾度

[呼叫工具] convert_unit({"value":25,"from_unit":"C","to_unit":"F"})
[工具結果] {"from_unit":"C","to_unit":"F","original_value":25,"converted_value":77}

25°C 等於 77°F。

✔ 請輸入你的問題： 10 公⾥等於幾英⾥？

[呼叫工具] convert_unit({"value":10,"from_unit":"km","to_unit":"mile"})
[工具結果] {"from_unit":"km","to_unit":"mile","original_value":10,"converted_value":6.21371}

10 公里 約等於 6.21371 英里。

✔ 請輸入你的問題： 70 公⽄是幾磅？

[呼叫工具] convert_unit({"value":70,"from_unit":"kg","to_unit":"lb"})
[工具結果] {"from_unit":"kg","to_unit":"lb","original_value":70,"converted_value":154.3234}

70 公斤 約等於 154.3234 磅。

? 請輸入你的問題：

再會~
```

</details>

## 注意事項

- 請勿將 `.env` 或 API Key 提交至 GitHub
