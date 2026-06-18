# HW4.Youbike-Time — YouBike 與時間小幫手

AI Agent 開發實戰課程 **課後作業（B）作業 4**：整合 YouBike 站點查詢與時間工具，建立生活小幫手。

本專案整合 `get_current_time` 與 `get_youbike_by_district` 兩個 Function Calling 工具，可查詢現在時間與台北市各行政區可借 YouBike 站點。

## 功能特色

- 時間工具：查詢目前日期時間（預設 Asia/Taipei）
- YouBike 工具：依行政區查詢可借站點（台北市開放資料，不需 API Key）
- 工具註冊中心（`lib/toolRegistry.js`）
- 聊天管理程式（`lib/chatManager.js`）
- 互動式 CLI，可看到工具呼叫與結果

## 專案結構

```
HW4.Youbike-Time/
├── main.js                  # 主程式
├── tools/
│   ├── time.js              # 時間工具
│   └── youbike.js           # YouBike 行政區查詢工具
├── lib/
│   ├── toolRegistry.js      # 工具註冊
│   ├── chatManager.js       # 聊天管理（Function Calling）
│   └── openai.js
└── config.js
```

## 安裝與執行

```bash
npm install
cp .env.example .env   # 填入 OPENAI_API_KEY
node main.js
```

輸入 `exit` 可結束程式。查 YouBike 請使用行政區名稱（如大安區、信義區）。

## 作業完成項目

- [x] YouBike 工具（區域查詢版）
- [x] 時間工具
- [x] 工具註冊程式
- [x] 聊天管理程式
- [x] 主程式整合兩個工具
- [x] 測試：現在幾點、信義區 YouBike、時間 + 大安區 YouBike

---

## 程式執行紀錄（CMD）

<details>
<summary>點此展開完整終端機輸出（3 組對話測試）</summary>

```text
~/projects/stackblitz-starters-qzvv68qp
❯ node main.js
作業 4：YouBike 與時間小幫手
輸入 exit 可離開

✔ 請輸入你的問題： 現在幾點？

[呼叫工具] get_current_time({"timezone":"Asia/Taipei"})
[工具結果] {"timezone":"Asia/Taipei","datetime":"2026/06/18 10:58:08","iso":"2026-06-18T02:58:08.155Z"}

現在是 2026/06/18 10:58:08（台北時間）。還需要我幫你查什麼嗎？

✔ 請輸入你的問題： 信義區有 YouBike 可以借嗎？

[呼叫工具] get_youbike_by_district({"district":"信義區","min_bikes":1,"limit":10})
[工具結果] {"district":"信義區","count":10,"stations":[{"station_no":"500112001","station_name":"YouBike2.0_黎忠區民活動中心","district":"信義區","address":"和平東路三段 391 巷 16 號","available_bikes":2,"available_return_slots":16,"updated_at":"2026-06-18 10:54:19"},{"station_no":"500112002","station_name":"YouBike2.0_基隆路二段 159 巷口","district":"信義區","address":"基隆路二段 155 號","available_bikes":5,"available_return_slots":9,"updated_at":"2026-06-18 10:57:04"},{"station_no":"500112003","station_name":"YouBike2.0_嘉興街 175 巷口","district":"信義區","address":"基隆路二段 131-4 號(前)","available_bikes":4,"available_return_slots":18,"updated_at":"2026-06-18 10:57:04"},{"station_no":"500112004","station_name":"YouBike2.0_和平東路三段 631 巷口","district":"信義區","address":"和平東路三段 633 號前","available_bikes":1,"available_return_slots":23,"updated_at":"2026-06-18 10:39:27"},{"station_no":"500112005","station_name":"YouBike2.0_和平東路三段 530 巷口","district":"信義區","address":"和平東路三段 530 巷口東北側","available_bikes":1,"available_return_slots":24,"updated_at":"2026-06-18 10:44:02"},{"station_no":"500112006","station_name":"YouBike2.0_六張犁社會住宅 1 區","district":"信義區","address":"信安街 50 號(對面)","available_bikes":1,"available_return_slots":78,"updated_at":"2026-06-18 10:57:04"},{"station_no":"500112007","station_name":"YouBike2.0_臺北醫學大學","district":"信義區","address":"台北醫學大學(吳興街 220 巷 59 弄)","available_bikes":33,"available_return_slots":30,"updated_at":"2026-06-18 10:57:04"},{"station_no":"500112009","station_name":"YouBike2.0_松德站","district":"信義區","address":"松德路 300 號南側","available_bikes":45,"available_return_slots":23,"updated_at":"2026-06-18 10:54:04"},{"station_no":"500112010","station_name":"YouBike2.0_捷運象山站(2 號出口)","district":"信義區","address":"信義路五段 128 號東側","available_bikes":1,"available_return_slots":64,"updated_at":"2026-06-18 10:56:03"},{"station_no":"500112011","station_name":"YouBike2.0_象山公園","district":"信義區","address":"松仁路 153 巷 15 號東側","available_bikes":33,"available_return_slots":2,"updated_at":"2026-06-18 10:57:04"}]}

有的，信義區目前有可借的 YouBike。系統回傳到 2026/06/18 約 10:57 的資料，共找到 10 個有車的站點（至少 1 台車）：

- YouBike2.0_松德站（松德路 300 號南側）— 45 台
- YouBike2.0_臺北醫學大學（吳興街 220 巷 59 弄）— 33 台
- YouBike2.0_象山公園（松仁路 153 巷 15 號東側）— 33 台
- YouBike2.0_基隆路二段 159 巷口（基隆路二段 155 號）— 5 台
- YouBike2.0_嘉興街 175 巷口（基隆路二段 131-4 號(前)）— 4 台
- YouBike2.0_黎忠區民活動中心（和平東路三段 391 巷 16 號）— 2 台
- YouBike2.0_和平東路三段 631 巷口（和平東路三段 633 號前）— 1 台
- YouBike2.0_和平東路三段 530 巷口（和平東路三段 530 巷口東北側）— 1 台
- YouBike2.0_六張犁社會住宅 1 區（信安街 50 號(對面)）— 1 台
- YouBike2.0_捷運象山站(2 號出口)（信義路五段 128 號東側）— 1 台

需要我幫你看哪一個站點的路線、或查別的行政區的可借情況嗎？

✔ 請輸入你的問題： 現在幾點？大安區還有 YouBike 可以借嗎？

[呼叫工具] get_current_time({"timezone":"Asia/Taipei"})
[工具結果] {"timezone":"Asia/Taipei","datetime":"2026/06/18 10:59:20","iso":"2026-06-18T02:59:20.561Z"}

[呼叫工具] get_youbike_by_district({"district":"大安區","min_bikes":1,"limit":10})
[工具結果] {"district":"大安區","count":10,"stations":[{"station_no":"500101001","station_name":"YouBike2.0_捷運科技大樓站","district":"大安區","address":"復興南路二段 235 號前","available_bikes":3,"available_return_slots":23,"updated_at":"2026-06-18 10:57:04"},{"station_no":"500101002","station_name":"YouBike2.0_復興南路二段 273 號前","district":"大安區","address":"復興南路二段 273 號西側","available_bikes":2,"available_return_slots":19,"updated_at":"2026-06-18 10:56:03"},{"station_no":"500101003","station_name":"YouBike2.0_國北教大實小東側門","district":"大安區","address":"和平東路二段 96 巷 7 號","available_bikes":1,"available_return_slots":26,"updated_at":"2026-06-18 10:58:03"},{"station_no":"500101005","station_name":"YouBike2.0_辛亥復興路口西北側","district":"大安區","address":"復興南路二段 368 號","available_bikes":6,"available_return_slots":10,"updated_at":"2026-06-18 10:58:03"},{"station_no":"500101006","station_name":"YouBike2.0_復興南路二段 280 號前","district":"大安區","address":"復興南路二段 280 號","available_bikes":3,"available_return_slots":24,"updated_at":"2026-06-18 10:29:03"},{"station_no":"500101007","station_name":"YouBike2.0_復興南路二段 340 巷口","district":"大安區","address":"復興南路二段 342 號","available_bikes":7,"available_return_slots":4,"updated_at":"2026-06-18 10:56:03"},{"station_no":"500101008","station_name":"YouBike2.0_新生南路三段 52 號前","district":"大安區","address":"新生南路三段 52 號","available_bikes":7,"available_return_slots":10,"updated_at":"2026-06-18 10:51:02"},{"station_no":"500101009","station_name":"YouBike2.0_新生南路三段 66 號前","district":"大安區","address":"新生南路三段 66 號東側","available_bikes":5,"available_return_slots":11,"updated_at":"2026-06-18 10:58:03"},{"station_no":"500101010","station_name":"YouBike2.0_新生南路三段 82 號前","district":"大安區","address":"新生南路三段 82 號","available_bikes":2,"available_return_slots":18,"updated_at":"2026-06-18 10:53:01"},{"station_no":"500101013","station_name":"YouBike2.0_和平復興路口西北側","district":"大安區","address":"復興南路二段 236 號","available_bikes":7,"available_return_slots":2,"updated_at":"2026-06-18 10:55:03"}]}

現在是 2026/06/18 10:59:20（台北時間）。  
大安區目前有可借的 YouBike。系統回傳到 2026/06/18 約 10:58 的資料，找到 10 個有車的站點（至少 1 台車）：

- YouBike2.0_復興南路二段 340 巷口（復興南路二段 342 號）— 7 台
- YouBike2.0_新生南路三段 52 號前（新生南路三段 52 號）— 7 台
- YouBike2.0_和平復興路口西北側（復興南路二段 236 號）— 7 台
- YouBike2.0_辛亥復興路口西北側（復興南路二段 368 號）— 6 台
- YouBike2.0_新生南路三段 66 號前（新生南路三段 66 號東側）— 5 台
- YouBike2.0_捷運科技大樓站（復興南路二段 235 號前）— 3 台
- YouBike2.0_復興南路二段 280 號前（復興南路二段 280 號）— 3 台
- YouBike2.0_復興南路二段 273 號前（復興南路二段 273 號西側）— 2 台
- YouBike2.0_新生南路三段 82 號前（新生南路三段 82 號）— 2 台
- YouBike2.0_國北教大實小東側門（和平東路二段 96 巷 7 號）— 1 台

要不要我幫你導航到某個站點、或查其他行政區？

✔ 請輸入你的問題： exit
再會~
```

</details>

## 注意事項

- 請勿將 `.env` 或 API Key 提交至 GitHub
- 查 YouBike 請使用行政區名稱（大安區、信義區），傳「台北市」會查不到資料
