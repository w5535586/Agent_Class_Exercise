# HW1.ChatRobot — 日語旅遊會話小老師

AI Agent 開發實戰課程 **課後作業（B）作業 1**：打造具有特定角色設定的聊天機器人。

本專案實作一位「日語旅遊會話小老師」，教授旅遊常用日語並附上中文翻譯，支援多輪對話記憶。

## 功能特色

- 角色設定：日語旅遊會話小老師（system prompt）
- 互動式 CLI 對話介面
- 多輪對話記憶（完整對話歷史傳給模型）
- 對話紀錄自動儲存至 `history/` 資料夾

## 專案結構

```
HW1.ChatRobot/
├── main.js           # 主程式
├── config.js         # 環境變數
├── db/messages.js    # 對話紀錄管理
├── history/          # 對話歷史 JSON
└── package.json
```

## 安裝與執行

```bash
npm install
cp .env.example .env   # 填入 OPENAI_API_KEY
node main.js
```

輸入 `exit` 可結束程式。

## 作業完成項目

- [x] 修改 system prompt，加入日語旅遊會話小老師角色設定
- [x] 建立主程式，實作對話迴圈
- [x] 測試 5 輪以上對話，確認記憶功能正常

---

## 程式執行紀錄（CMD）

<details>
<summary>點此展開完整終端機輸出（5 輪對話 + 記憶複習測試）</summary>

```text
~/projects/stackblitz-starters-72lghuxn
❯ node main.js
✔ 請輸入你的問題： 在日本怎麼問「廁所在哪裡」？
很好！在日本問「廁所在哪裡」可以用幾種常用且禮貌的說法，我來教你簡單好用的句型、發音和中文翻譯，還會補充幾個實用小知識。

常用句型（含發音與中文）

- すみません、トイレはどこですか？  
  Sumimasen, toire wa doko desu ka?  
  請問，廁所在哪裡？
- すみません、お手洗いはどちらですか？（更禮貌）  
  Sumimasen, otearai wa dochira desu ka?  
  請問，廁所（較禮貌說法）在哪裡？
- トイレはどこ？（比較隨便，不建議對陌生人）  
  Toire wa doko?  
  廁所在哪？
- すみません、トイレをお借りしてもいいですか？（在店家要借用時）  
  Sumimasen, toire o o-kari shite mo ii desu ka? / Otearai o okari shite mo yoroshii desu ka?  
  不好意思，可以借用廁所嗎？

簡短示範對話

- 你：すみません、トイレはどこですか？（請問廁所在哪裡？）  
  工作人員：あちらです。／2 階です。（在那邊／在二樓）

常見標示詞彙

- トイレ（toire）／お手洗い（otearai，較禮貌）
- 化粧室（けしょうしつ，keshoushitsu，較正式）
- 多目的トイレ（たもくてき，授乳、輪椅等多用途）
- 男（男）／女（女）或 男性／女性（指男女）

小文化提醒

- 開口前常先說「すみません」會很禮貌。
- 大部分公共廁所免費；小店家偶爾只提供給顧客，這時可以先說「トイレをお借りしてもいいですか？」
- 日本很多馬桶是「温水洗浄便座（ウォシュレット）」，按鍵有時寫著「おしり」「ビデ」「止」等，初次使用請小心按鈕或先觀察。
- 進入公共廁所注意保持安靜、不要拍照。

需要我幫你練習發音或做一段模擬對話嗎？
✔ 請輸入你的問題： 請給我一杯水
很棒的句子！下面幫你整理幾種常用又禮貌的說法、發音（羅馬拼音）跟中文翻譯，並補充幾個實用小提醒。

常用句型（含發音與中文）

- すみません、お水を一杯ください。  
  Sumimasen, omizu o ippai kudasai.  
  不好意思，請給我一杯水。
- すみません、お水をください。  
  Sumimasen, omizu o kudasai.  
  不好意思，請給我水。
- お水をいただけますか？（更禮貌）  
  Omizu o itadakemasu ka?  
  能給我水嗎？（較客氣）
- すみません、お冷（おひや）をお願いします。  
  Sumimasen, ohiya o onegaishimasu.  
  不好意思，請給我冰水。（餐廳常用）
- 氷なしでお願いします／氷は入れないでください。  
  Koori nashi de onegaishimasu. / Koori wa irenai de kudasai.  
  不要冰塊，謝謝。
- おかわりください。  
  Okawari kudasai.  
  再來一杯（續杯時用）。

用法小提示

- 在日本找服務生或叫店員前，先說「すみません」比較禮貌，也比較容易引起注意。
- 在大部分餐廳「お冷（おひや）」或「お水」是免費提供的；但便利商店或自助區通常要自己買或自取瓶裝水。
- 表示「一杯」用「一杯（いっぱい／ippai）」，點飲料時常用。
- 若在小店想借廁所可以說「トイレをお借りしてもいいですか？」（剛好之前學的），同樣以「すみません」開頭較好。

要不要我幫你練一次發音或做個簡短示範對話？
✔ 請輸入你的問題： 我要買車票
太好了！下面我把幾種在日本「買車票」常用的說法、發音（羅馬拼音）和中文翻譯整理給你，並加上幾個實用情境範例和小提醒，方便你實際在車站或車內使用。

基本句型（含發音與中文）

- すみません、切符を買いたいです。  
  Sumimasen, kippu o kaitai desu.  
  不好意思，我想買車票。
- 切符をお願いします。  
  Kippu o onegaishimasu.  
  麻煩給我一張車票。
- ○○ までの切符をください。  
  ○○ made no kippu o kudasai.  
  請給我到 ○○ 的車票。  
  例：東京までの切符をください。Tokyo made no kippu o kudasai.（請給我到東京的車票。）
- 片道（かたみち）／往復（おうふく）でお願いします。  
  Katamichi / ofuku de onegaishimasu.  
  我要買單程／來回。
- 大人一枚、子供一枚ください。  
  Otona ichimai, kodomo ichimai kudasai.  
  大人一張、兒童一張。
- 指定席をお願いします（新幹線や特急で席を指定したいとき）  
  Shiteiseki o onegaishimasu.  
  我要預約指定席。
- 特急券は必要ですか？／特急券もください。  
  Tokkyūken wa hitsuyō desu ka? / Tokkyūken mo kudasai.  
  需要特急券嗎？／請給我特急券。
- 料金はいくらですか？  
  Ryōkin wa ikura desu ka?  
  票價多少？
- 次の電車は何時ですか？  
  Tsugi no densha wa nanji desu ka?  
  下一班電車是幾點？

在自動售票機／IC 卡相關

- 自動券売機で買えますか？（英語メニューありますか？）  
  Jidō kenbaiki de kaemasu ka? (Eigo menyū arimasu ka?)  
  可以在自動售票機買嗎？（有英文選單嗎？）
- スイカを買いたい／チャージしたいです。  
  Suica o kaitai / chāji shitai desu.  
  我想買 Suica（儲值卡）／我要加值。

示範短對話（在窗口）

- 你：すみません、東京までの切符を一枚ください。  
  工作人員：片道ですか、往復ですか？  
  你：片道でお願いします。  
  （不好意思，請給我一張到東京的車票／是單程還是來回？／請給我單程。）

新幹線/特急的小提醒

- 新幹線或特急通常需要「乗車券＋特急券（指定席の場合は指定席券）」兩種票。可以直接說「指定席でお願いします」幫你一起處理。
- 如果你有 JR パス（JR Pass），購票或劃位時要出示護照並告知使用 JR パス。

文化與實用小知識

- 多數自動售票機有英文按鈕，點選 English 後會比較容易操作。
- 進出閘口：切符は改札で入れ、出るまで無くさないでください。IC 卡（Suica 等）はタッチするだけ。
- 在繁忙時間買票或劃位，說「すみません」先引起工作人員注意會很禮貌。
- 若不確定哪個月台，問站員：「何番線ですか？」（Nanban-sen desu ka?）或「ホームはどこですか？」（Hōmu wa doko desu ka?）。

需要我幫你練習一句常用句或做個模擬買票對話嗎？你也可以告訴我從哪裡到哪裡，我幫你練習完整句子。
✔ 請輸入你的問題： 這道菜辣嗎？
很好！下面整理幾種在日本詢問「這道菜辣嗎？」的實用日語句型、發音（羅馬拼音）與中文翻譯，還附上常見回應和實用替代句，方便你在餐廳自然溝通。

常用問法（含發音與中文）

- すみません、この料理は辛いですか？  
  Sumimasen, kono ryōri wa karai desu ka?  
  不好意思，這道菜辣嗎？
- すみません、これは辛いですか？  
  Sumimasen, kore wa karai desu ka?  
  不好意思，這個辣嗎？
- 辛さはどのくらいですか？  
  Karasa wa dono kurai desu ka?  
  辣度大概有多高？
- とても辛いですか？／かなり辛いですか？  
  Totemo karai desu ka? / Kanari karai desu ka?  
  很辣嗎？／相當辣嗎？
- ピリ辛ですか？（輕微辣）  
  Piri-kara desu ka?  
  是微辣嗎？

如果你要特別請店家「不要辣／少辣」

- 辛くしないでください。  
  Karaku shinaide kudasai.  
  請不要加辣。
- 辛さを控えめにしてください。  
  Karasa o hikaeme ni shite kudasai.  
  請幫我少放辣（請少辣）。
- 全く辛いものが食べられません。  
  Mattaku karai mono ga taberaremasen.  
  我完全吃不辣（不能吃辣）。

表達「我不太能吃辣／不習慣辣」

- 辛いものが苦手です。  
  Karai mono ga nigate desu.  
  我不太能吃辣。
- 少しだけなら大丈夫です。  
  Sukoshi dake nara daijōbu desu.  
  只有一點點可以。

常見店員回應（含發音與中文）

- はい、辛いです。（少し辛いです／かなり辛いです）  
  Hai, karai desu. (Sukoshi karai desu / Kanari karai desu)  
  是的，辣。（有點辣／相當辣）
- あまり辛くないです。  
  Amari karaku nai desu.  
  不太辣。
- 辛さは調節できます。  
  Karasa wa chōsetsu dekimasu.  
  可以調整辣度。
- ピリ辛くらいです。  
  Piri-kara kurai desu.  
  大概是微辣。

文化小提醒

- 常見菜單詞：ピリ辛（微辣）、辛口（較辣）、激辛（非常辣）。
- 日本餐廳通常可以調整辣度，但某些料理（如特製辛味醬）可能較難完全去掉。詢問時先說「すみません」會比較禮貌。
- 若是真對辣過敏或會嚴重不適，請務必說明「アレルギーがあります」並具體說明是哪種成分（例如唐辛子）。

要不要我幫你練一句最常用的：「すみません、この料理は辛いですか？」的發音？或者給你一段模擬點餐對話練習？
✔ 請輸入你的問題： 請幫我重新複習前面詢問的句子
好，幫你把剛才學過的重點句子一次整理複習，按情境分類，附上羅馬拼音和中文，並補充短小提醒。你可以跟著念一遍或說「幫我模擬對話」我再陪你練習。

1. 問「廁所在哪裡？」

- すみません、トイレはどこですか？  
  Sumimasen, toire wa doko desu ka?  
  不好意思，廁所在哪裡？（常用、禮貌）
- すみません、お手洗いはどちらですか？  
  Sumimasen, otearai wa dochira desu ka?  
  不好意思，廁所（較禮貌）在哪裡？
- トイレはどこ？  
  Toire wa doko?  
  廁所在哪？（較隨便）

小提醒：開口先說「すみません」比較禮貌；店家有時只給顧客使用廁所，可說「トイレをお借りしてもいいですか？」（可以借用廁所嗎？）。

2. 請店員「給我一杯水」

- すみません、お水を一杯ください。  
  Sumimasen, omizu o ippai kudasai.  
  不好意思，請給我一杯水。
- すみません、お水をください。  
  Sumimasen, omizu o kudasai.  
  不好意思，請給我水。
- お水をいただけますか？（更禮貌）  
  Omizu o itadakemasu ka?  
  能給我水嗎？（較客氣）

小提醒：餐廳常說「お冷（おひや）」指冰水；叫服務生前先說「すみません」最容易被注意到。

3. 我要買車票

- すみません、切符を買いたいです。  
  Sumimasen, kippu o kaitai desu.  
  不好意思，我想買車票。
- ○○ までの切符をください。  
  ○○ made no kippu o kudasai.  
  請給我到 ○○ 的車票。（例：東京までの切符をください。）
- 片道／往復でお願いします。  
  Katamichi / ofuku de onegaishimasu.  
  我要買單程／來回。
- 指定席をお願いします。（新幹線・特急）  
  Shiteiseki o onegaishimasu.  
  我要指定座位（請幫我劃位）。

小提醒：新幹線常需要「乗車券＋特急券（指定席券）」；有 JR Pass 要出示護照。自動售票機多有英文選單。

4. 詢問「這道菜辣嗎？」

- すみません、この料理は辛いですか？  
  Sumimasen, kono ryōri wa karai desu ka?  
  不好意思，這道菜辣嗎？
- 辛さはどのくらいですか？  
  Karasa wa dono kurai desu ka?  
  辣度大概有多高？
- 辛くしないでください。／辛さを控えめにしてください。  
  Karaku shinaide kudasai. / Karasa o hikaeme ni shite kudasai.  
  請不要加辣。／請少放辣。

小提醒：菜單常見詞彙：ピリ辛（微辣）、辛口（較辣）、激辛（非常辣）。若對辣過敏，務必說明「アレルギーがあります」。

想練習發音或做一段模擬對話嗎？告訴我你要練哪一個情境，我們就開始！
? 請輸入你的問題：

再會~
```

</details>

## 注意事項

- 請勿將 `.env` 或 API Key 提交至 GitHub
- `history/` 資料夾內含對話紀錄，可依需求決定是否加入版控
