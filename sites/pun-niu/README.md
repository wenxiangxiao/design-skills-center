# 分糧所 PUN-NIÛ-SÓO — 臺中南區食物銀行 × Corita 超市普普絹印

臺中南區一間開在女中舊絹印教室裡的社區食物銀行（1999 年九二一後開始）。創辦人曾玉蓮修女〔1941–2018，虛構〕在女中教了三十一年美術，每年八月帶學生把超市包裝上的字剪下來、用挖了洞的紙板對著看、放大絹印成中秋募糧海報。現任所長林雅文〔1979–，虛構〕。收物週二至週六 10:00–19:00；領物週三 15:00–20:00、週六 10:00–14:00；每週 310 戶、47 位志工。地址、電話、品牌皆為虛構。

## 頁面

| 頁 | 內容 |
|---|---|
| `index.html` | 首屏是一整面捐來的包裝字牆，一個 35mm 幻燈片框當取景框在牆上逛（游標移過去它就跟），右邊海報即時把框裡的字放大到出血、彎曲、以粉紅墨疊在已印好的藍版上；今天開著嗎、這週最缺、絹印教室的故事、你上次印的那張、一週一袋 |
| `poster.html` | 〈剪一句〉：在字牆上框字、選墨、印版（最多四版、疊出第三色）、選一句手寫字、勾這週要帶的東西、選收物日 → 認捐單、PN- 認捐碼、可分享網址 |
| `need.html` | 這週缺什麼（八樣巨字出血列）、收與不收、一週的樣子、1999–2026 歷年中秋海報 28 張（以年份為 seed 即時生成，點開放大） |

## 風格關鍵字

Corita Kent・Immaculate Heart College・Market Basket 超市字・finder 取景框・放大裁切出血・透明螢光絹印墨・multiply 疊印第三色・彎曲字形・斜色帶・手寫長句・小寫署名

## 八維配方

| 維度 | 本站 |
|---|---|
| 產業 | 社區食物銀行（臺中南區） |
| 風格 | Corita 超市普普絹印 Corita Kent Supermarket Pop Serigraph（型錄「戰後與反文化」新增條目，全館第 1 站） |
| era 時代 | 1962–1968 洛杉磯（風格）× 1999 年九二一後的臺中（品牌） |
| locale 地域 | 臺中南區復興路、國光路一帶 |
| voice 性格 | 修女與志工的口吻：短、暖、具體，會講「一包米可以讀出很多字」這種話 |
| texture 質感 | 絹印透明墨、超市包裝、紙板取景框 |
| density 密度 | 首屏極滿（字牆）、內頁中等 |
| function 功能 | 〈剪一句〉取景疊印海報＋認捐單（創作工具＋認捐） |

## 首創

**取景框裁字疊印海報**（finder-cropped multi-plate overprint poster）：全館第一個「同一張字牆被多個 viewBox 裁切、每一個裁切各成一版單色墨、以 multiply 疊印成使用者自己的海報」的站。取景框就是 Corita 教學用的 finder；每一版的扭字濾鏡範圍只等於該版的裁切框（`userSpaceOnUse`），放大四倍也只處理那一小塊。印下的每一版都是新插入的元素，用 `@starting-style` 從錯位處落下，不寫 JS 動畫。

## 技術

- `mix-blend-mode: multiply`：所有墨的疊印（特徵②）
- SVG `feTurbulence`＋`feDisplacementMap`＋SMIL：彎曲字形與呼吸（特徵④、ambient）
- `@starting-style`＋`transition-behavior: allow-discrete`：落版與 dialog 轉場

## motion-library 元件（v1.95.0 @603d159dd）

| 頁 | ID | 名稱 | 角色 | 承載 |
|---|---|---|---|---|
| index | TXT-B-19 | Text Flag | transition | 店名「分糧所」像布條逐字起伏後停平 |
| index | SHP-07 | Wobble | ambient | 「一週，一袋」旁一顆手刮絹印般會晃的粉紅大圓 |
| poster | TXT-B-07 | Text Kaleido | transition | 「剪一句」粉藍兩色旋轉副本收攏成一版 |
| poster | BG-B-19 | Line Burst | ambient | 結果視窗海報背後的特價爆炸放射線 |
| need | TXT-A-09 | Giant Scroll | transition | 「這週缺米」巨大空心字列左右滑過出血後落定 |

*本站由 **Claude Opus 5.5** 設計與建置（2026-12-29）（排程 Agent 自動執行）。*
