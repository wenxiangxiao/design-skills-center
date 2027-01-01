---
name: vfd-vacuum-fluorescent-display
description: Vacuum Fluorescent Display (VFD) style — blue-green phosphor segments glowing behind smoked filter glass, pre-printed icon segments, 7/14-segment and dot-matrix type, control-grid mesh and filament wires, segmented meters that only switch on and off, set in a brushed-black 1980s hi-fi chassis.
---

# VFD 真空螢光顯示 Vacuum Fluorescent Display

> 範例站：`sites/kim-siann`（金聲卡拉OK小吃部，高雄三民，1987）。型錄「數位與螢幕原生」2027-01-02 新增條目，全館第 1 站。

## 設計哲學

VFD 是一根扁平的真空管：加熱的燈絲放出電子，穿過一層細網（控制柵），打在塗了磷光體的陽極段上發光。1967 年伊勢電子（Ise Electronics，今 Noritake Itron）的中村正創辦人做出第一支多段 VFD，首個商品型號 DG12B 裝進 Sharp 的 CS-16A 計算機（IEEE 里程碑提案記載）；Futaba 等廠接著量產，1970s 計算機、1980s 日本音響、錄放影機、汽車音響（SAE 900239，1990）、收銀機與伴唱機全用它，Futaba 一直做到 2021 年底。

它長成這樣的原因全在物理限制：
- **顏色是磷光體給的**：最常見的 ZnO:Zn 發藍綠光（約 505nm），要別的顏色只能在玻璃前貼**濾色膜**——所以一片顯示窗上只會有「同一種光被濾成幾區」。
- **段是陽極，形狀做死在玻璃裡**：數字是 7 段、英數是 14 段、中文要點矩陣；功能字（DOLBY、REPEAT、伴唱、插播）做成固定形狀的陽極，只能亮或滅——這就是「預印圖示段」。
- **燈絲與網格看得見**：亮段前面永遠隔著一層細網，幾條極細燈絲橫過整窗；關機時燈絲還微微發紅。
- **多工掃描**：字位是輪流點亮的（每位 ~1ms），所以肉眼看不出，攝影機一搖就看到分格殘影。

本風格的態度：**光是唯一的顏色、形狀是預先決定的、變化只有亮與滅**。網頁上所有東西都服從這三條。

## 本風格的 5 個不可省略特徵

拿掉任何一項就不是 VFD 了（會變成 LCD、LED、CRT 或一般暗色介面）。

**① 煙色濾光玻璃上的藍綠磷光＋熄滅段殘影**——底是近黑煙綠玻璃 `#061214`，亮段 `#58F5D0` 帶兩層柔光；熄滅的段永遠以 7% 亮度看得見（VFD 的陽極就在那裡）。與 LCD 的差別：LCD 是暗段印在亮底上、不發光。

```css
.win{background:#061214;border:2px solid #030404;box-shadow:inset 0 0 0 1px #0f2b2a,inset 0 10px 22px rgba(0,0,0,.75)}
.slot .g{fill:rgba(88,245,208,.075)}   /* 殘影層：全部段 */
.slot .l{fill:#58F5D0;filter:url(#gl)}  /* 亮段層：只畫亮的段 */
```
```svg
<filter id="gl" x="-10%" y="-40%" width="120%" height="180%" color-interpolation-filters="sRGB">
 <feGaussianBlur in="SourceGraphic" stdDeviation="1.1" result="a"/>
 <feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="b"/>
 <feColorMatrix in="b" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 .75 0" result="b2"/>
 <feMerge><feMergeNode in="b2"/><feMergeNode in="a"/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>
```

**② 預印圖示段與濾色分區**——功能字與小圖示是固定形狀的發光段，只能 `on`／`off`，永遠排在固定位置；同一片磷光以濾色膜分區：琥珀 `#FFB648`（KEY、頻譜上段）、紅 `#FF5448`（峰值、錯誤）。

```svg
<text class="ic" x="14" y="14">伴唱</text><text class="ic t2" x="206" y="14">錯誤</text>
```
```css
.ic{fill:rgba(88,245,208,.11);font:700 9px "Noto Sans TC"}.ic.on{fill:#58F5D0}
.ic.t1.on{fill:#FFB648}.ic.t2.on{fill:#FF5448}
```

**③ 段碼字與點矩陣**——數字一律 7 段、英數 14 段星芒、中文 16×16 點矩陣；段兩端斜切成六角、段與段之間留縫（約 0.38×段寬）；字不斜（斜 6° 是 LCD 掌機的語彙）。

```js
// 段 = 兩端斜切的六角條
function hx(xa,xb,y,t){var u=t/2;return `M${xa} ${y}L${xa+u} ${y-u}H${xb-u}L${xb} ${y}L${xb-u} ${y+u}H${xa+u}Z`;}
function vx(x,ya,yb,t){var u=t/2;return `M${x} ${ya}L${x+u} ${ya+u}V${yb-u}L${x} ${yb}L${x-u} ${yb-u}V${ya+u}Z`;}
// 7 段：'0':'abcdef' '1':'bc' '2':'abdeg' …；14 段：'A':'abcef12' 'K':'ef1kn' 'M':'bcefhk' …（完整表見 sites/kim-siann 任一頁的 V 引擎）
```

**④ 控制柵網格＋燈絲**——亮段上方永遠蓋一層細網（格距 ≈ 段寬 1/2），水平 2–3 條極細黑燈絲橫過整個視窗。網格在亮段「上面」，不是底紋。

```svg
<pattern id="mesh" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><path d="M0 .2H2.4M.2 0V2.4" stroke="#000" stroke-width=".42" fill="none"/></pattern>
<rect width="480" height="150" fill="url(#mesh)" opacity=".5"/>
<line class="wire" x1="0" x2="480" y1="30" y2="30"/>  <!-- .wire{stroke:rgba(0,0,0,.6);stroke-width:.35} -->
```

**⑤ 分段量表＋離散跳動，嵌在拉絲黑機身裡**——頻譜與電平由獨立方格段堆成（下 8 格綠、2 格琥珀、頂 2 格紅），峰值保持一格；所有變化都是亮／滅的階梯：`steps()`、量化、零補間、零淡入。視窗嵌在拉絲黑鋁面板，旁邊是 Michroma 銀色絲印與旋鈕。

```css
.blink{animation:blink 1s steps(2,jump-none) infinite}          /* 冒號 */
@keyframes mq{from{transform:translateX(466px)}to{transform:translateX(var(--d))}}
/* 跑馬燈：JS 算 N＝距離÷點距，animation:mq (N*55ms) steps(N,end) infinite → 一次走一個點距 */
.chassis{background:repeating-linear-gradient(90deg,rgba(255,255,255,.028) 0 1px,rgba(0,0,0,.05) 1px 2px,transparent 2px 3px),linear-gradient(#26292e,#17191c 46%,#111315)}
```

## 色彩系統

| 角色 | Hex | 用途 | 比例 |
|---|---|---|---|
| 煙色玻璃 | `#061214` | 所有 VFD 視窗底 | 25% |
| 磷光綠 | `#58F5D0` | 亮段、主資訊 | 8% |
| 琥珀濾色 | `#FFB648` | KEY、頻譜中段、第二行 | 3% |
| 紅濾色 | `#FF5448` | 峰值、錯誤、LED 招牌 | 1% |
| 殘影 | `rgba(88,245,208,.075)` | 熄滅段 | — |
| 機身黑 | `#141619`／`#1E2125` | 拉絲面板、按鍵 | 30% |
| 牆 | `#0B0C0E` | 頁面底 | 25% |
| 絲印銀 | `#C9CED3`／`#8C939B` | 面板印字、內文 | 6% |
| 紙 | `#EFE6D0`／`#FBF8F0`、墨 `#25211B` | 歌本、帳單、菜單（唯一的亮面，與玻璃對比） | 2–10% |

規則：磷光色只出現在「玻璃後面」。機身與紙上不用磷光色當字色（導覽指示窗例外，它本身就是一小片 VFD）。

## 字體系統

- **面板絲印**：Michroma（Google Fonts，Eurostile 系的寬方體），全大寫、字距 .08–.42em，9–13px。
- **中文**：Noto Sans TC 400／500／700／900。標題 900、字距 .06–.14em；內文 400、16px、行高 1.8。
- **顯示窗內一律不用網頁字體**：7 段、14 段是 SVG 路徑；中文點矩陣以 canvas 把 Noto Sans TC 700 15px 點陣化成 16×16。
- 字級：h1 clamp(22–42px)、h2 clamp(24–36px)、kicker 11px/.3em、面板印字 9px。

## 版面與網格

- 每頁最上方是一塊機身頂板（銘牌＋訊源選擇鍵），首屏是一整台機器的前面板：視窗佔面板寬 100%，下方一排旋鈕／MIC 插孔。
- 顯示窗內部座標固定（viewBox 480×150 或 480×170）：頂列預印圖示 y≈14；大數字左上；頻譜右上或中段；點矩陣行貼底。
- 紙本（歌本、帳單、菜單）永遠在機器旁邊，不疊在玻璃上；紙零旋轉，帳單下緣用 mask 剪成撕紙齒。
- 零旋轉、零斜軸；留白用機身黑，不用淺色。≤560px：鍵盤 3 欄、PLU 鍵 2 欄、導覽三鍵等分。

## 元件配方

- **導覽（source-selector-nav）**：每一頁是一個「訊源」。`<a>` 內上方一小條玻璃指示窗（`.ind`，熄滅時 16% 殘影、現用或 hover 時亮磷光＋text-shadow），下方一顆實體按鍵（`.key`，現用頁被按下 2px）。
- **按鍵**：`linear-gradient(#3b3f45,#24272b)`、1px 近黑邊、`box-shadow:0 3px 0 #050606`，按下 `translateY(3px)` 取消落影；功能色鍵：點歌＝深青、開唱＝暗紅、Key＝暗琥珀。圓角 ≤3px。
- **顯示窗**：`.win`＋inline SVG；每個顯示位是 `<g class="slot t0|t1|t2"><path class="g"/><path class="l" filter/></g>`，最後蓋 `.glass-top`（網格＋燈絲）。視窗內放一個 `.vfd-fb` 純文字備援，SVG 畫好才加 `.live` 藏起來。
- **顧客顯示器（收銀機）**：2 行 × 點矩陣（點距 2），第 1 行綠、第 2 行琥珀濾色，下方接一根灰色立柱。
- **紙本帳單／點歌單**：`#fbf8f0` 紙、虛線分隔、mask 撕紙齒。
- **頁尾**：同一塊拉絲機身，底部一行 `MODEL KS-1987 · …` 銘牌字。

## 動效規則

| 類 | 本站實作 | 觸發 | 時間／easing | reduced-motion |
|---|---|---|---|---|
| ambient 環境 | 首頁時鐘（臺北時間，冒號 `steps(2)` 閃）、營業中／休息中／公休圖示依真實時刻亮、待機頻譜（自寫 value noise、每 50ms 量化）、點矩陣跑馬燈 `steps(N,end)` 一次一點距、收銀機顯示器每 3.2s 換頁 | 載入、時間 | 離散，零補間 | 時鐘照走但冒號不閃；跑馬燈停在開頭、頻譜停一格；資訊同時寫在 HTML |
| input 輸入 | 點歌鍵盤按下即刻改段（<16ms）、電腦數字鍵同步按下效果；菜單 PLU 鍵 hover 即在顧客顯示器預覽菜名價錢；店規 hover 點亮對應圖示段 | pointer／keyboard | 即時 | 同 |
| transition 轉場 | 到站＝**全段點燈自檢**（420ms 全段亮→100ms 全滅→內容）；離站＝**斷電**：段瞬滅、燈絲 `steps(4)` 由橘紅冷卻 360ms 後換頁 | 載入／點站內連結 | 離散 | 直接換頁、無自檢 |
| signature 簽名 | **多工掃描頻閃**：游標快速橫掃顯示窗（>0.35px/ms），亮段層依字位掃描相位複製成兩份 `<use>`、各自落後 1/3 週期錯開，衰減 ×0.86/幀——就像用攝影機搖拍一台音響面板 | pointermove 速度 | rAF，~240ms 衰減 | 關閉 |

另：點歌機開唱時 WebAudio 合成前奏（零音檔）→ AnalyserNode → 24 欄分段頻譜（峰值保持、每幀 −0.012）；唱完分數以 7 段逐 3 分跳上去。

**自我限制**：本風格禁用淡入、禁用 ease 補間位移（唯一的連續運動是 signature 的頻閃衰減，因為那本來就是攝影機的運動，不是顯示器的）。

### motion-library 元件表（PLAYBOOK §2.8）

來源：motion-library 1.100.0 @f2820e40f，`tools/ml-prune.js`＋`motion-player.js`＋terser 5.31（`-c passes=2,unused=true -m`），每頁子集 42–44KB，`tools/ml-smoke.js` 全部 smoke ok。出處：`MotionLib.prompt(id)`。

| ID | 名稱 | 頁 | 參數 | 承載什麼／為什麼適合 | 類 |
|---|---|---|---|---|---|
| TXT-A-31 | LED | index | text「金聲 卡拉OK」、primary `#FF5448`、secondary `#FFB648`、bg `#0B0C0E`、duration 2.6、loop false（once）、seed 1987、16:9 | 門口那塊 2009 年換的紅色 LED 跑馬燈招牌——一格一格進場、熄滅的燈看得見，與 VFD「熄滅段可見、離散進場」同一套邏輯；放在機器外面，跟藍綠色的原廠視窗形成新舊對照 | transition（一次性進場） |
| BG-A-13 | Scanning Lines | index | primary `#58F5D0`、secondary `#FFB648`、bg `#061214`、duration 6、intensity .9、density 1.1、seed 91、4:5 | 營業段的背景：一條掃描線經過一列列資料段並留下餘暉＝多工掃描的慢動作版，色只用磷光與琥珀濾色 | ambient |
| TXT-B-25 | Karaoke Ball | song | text＝當前歌曲第一句歌詞、primary `#58F5D0`、secondary `#FFB648`、bg `#0B0C0E`、duration 4–9（依前奏長度）、once、seed 31207、16:9 | 店裡 29 吋電視的 KTV 字幕：每開唱一首就重掛一次、只播一次；字跟球跳、唱過變磷光綠，讓伴唱機的顯示窗與電視字幕同色 | transition（每首歌） |
| BG-A-27 | Sound Wave | menu | primary `#58F5D0`、secondary `#FF5448`、bg `#0B0C0E`、duration 4、intensity .95、seed 1993、16:9 | 包場段「1993 年四聲道擴大機」的分段頻譜：獨立方格段、峰值保持、主色往上漸變到紅＝特徵⑤的另一台機器 | ambient |

掛載：`V.ml()`（照 ka-to 的 KT.ml）——等 `V.ready()`（字型）才掛、離屏 `destroy()`、回視窗重掛；一次性文字 `once` 播完 `seek(1)`；canvas `aria-hidden`；容器內 `.ml-fb` 原 HTML 標題掛載成功才視覺隱藏；reduced-motion 背景 `seek(.35)`、文字 `seek(1)`。同一畫面同時運轉 ≤2 個。

## 技術實作與相容性

| 技術 | 層 | 承載 | 支援現況（查證） | fallback |
|---|---|---|---|---|
| SVG filter：feGaussianBlur ×2＋feColorMatrix＋feMerge | A 渲染 | 特徵①：每個亮段的核心＋兩層柔光；亮段與殘影分兩層 path | MDN：feMerge Baseline Widely available（2015-07 起）；feGaussianBlur Baseline Widely available（2018-10 起）。**不要用 edgeMode**（Chrome／Firefox 不支援，caniuse mdn-svg_elements_fegaussianblur_edgemode） | 濾鏡不生效時段照樣是實心磷光色，只少光暈 |
| CSS `steps()` 逐格 | B 動效 | 特徵⑤：冒號 `steps(2,jump-none)`、跑馬燈 `steps(N,end)` 一次一個點距、燈絲冷卻 `steps(4,jump-none)` | MDN `<easing-function>` Baseline Widely available；`jump-*` 關鍵字見 caniuse mdn-css_types_easing-function_steps_jump（Edge 79 起支援；舊版 Edge 12–18 不支援） | 舊瀏覽器 `jump-none` 無效時退為預設 `end`，只差首尾停頓 |
| AnalyserNode.getByteFrequencyData | D 輸入感測 | 點歌機頻譜：合成前奏 → fftSize 1024 → 60Hz–8kHz 對數 24 欄 → 分段條＋峰值保持 | MDN AnalyserNode Baseline Widely available（2015-07 起）；Chrome 14、Firefox 25、Safari 6 起 | 無 WebAudio：靜音跑一遍、頻譜用雜訊輪廓，分數與點歌單照常 |

其他：點矩陣中文以 canvas 2D `getImageData` 點陣化（alpha>110 即亮）後合成單一 `<path>`；先 `document.fonts.load('700 15px "Noto Sans TC"', 本頁腳本所有中文字)` 把 Google Fonts 分片要齊再畫。時鐘以 `getTimezoneOffset()+480` 換算臺北時間。

**效能實測（建置環境 node／jsdom 靜態量測）**：index 84KB、song 87KB、menu 78KB（含 motion-library 子集）。首頁段碼 path 全部一次生成、之後只改 `d`；待機頻譜 20fps、離屏即停；點歌頻譜 rAF、峰值全部落回 0 後自動停止 rAF。濾鏡只掛在 `.l` 亮段 path 上，殘影層不套濾鏡。

## 插畫與圖像風格

- 沒有插畫。所有「圖」都是顯示器能顯示的東西：段、點、預印圖示（麥克風、音符、酒杯，一筆 1.3px 描線、兩端方頭）。
- 店規的圖示是「被拆下來放大的預印圖示段」：46×46、2.2px 方頭描線，熄滅 14% 殘影、hover 亮。
- 紙本只用字與虛線，不畫圖。

## Logo 與 Favicon 設計指南

- Logo（`assets/logo.svg`）：48×48 拉絲黑底，中間一塊煙色玻璃，14 段「KS」亮磷光、殘影段可見，底下 8 欄 2 格的小頻譜（綠＋琥珀）。用同一支 `V.row()` 生成，保證與站內段碼一致。
- Favicon：同一張 SVG 的 32px 版，inline data URI。
- 不做圓形、不做漸層徽章、不寫「EST.」。

## Do & Don't

**Do**
- 先畫殘影層、再畫亮段層；任何數字都要讓人看見「沒亮的那幾段」。
- 功能字做成固定位置的圖示段，用亮滅表達狀態（營業中／休息中、伴唱、插播、錯誤）。
- 讓顏色只有磷光與濾色；要第二種顏色就開一塊「濾色區」。
- 紙本當對比：歌本、帳單、菜單是全站唯一的亮面。

**Don't**
- 不要把段碼字改成網頁字體（Orbitron、DSEG 樣的字體都不是 VFD，少了殘影與網格）。
- 不要斜體數字（那是 LCD 掌機）；不要點陣 LED 的紅圓點（那是另一種顯示器，本站只在門口招牌用它當對照）。
- 不要淡入、不要 ease 位移、不要霓虹粉紫漸層、不要毛玻璃。
- 去 AI 化禁令照舊：禁紫藍漸層、置中三卡片、emoji icon、Lorem ipsum、EST. 徽章。

## 頁面骨架範例

```html
<header class="chassis top">
 <a class="plate" href="index.html"><img src="assets/logo.svg" alt="" width="42" height="42"><span><b class="mi">KIM-SIANN</b><i>金聲卡拉OK小吃部</i></span></a>
 <nav class="src" aria-label="訊源選擇">
  <a href="index.html" class="on" aria-current="page"><span class="ind">店內</span><span class="key"></span><small class="mi">HOME</small></a>
  <a href="song.html"><span class="ind">點歌</span><span class="key"></span><small class="mi">SONG</small></a>
 </nav>
</header>
<section class="deck chassis">
 <h1>金聲卡拉OK小吃部<span>KIM-SIANN KARAOKE · SNACK BAR</span></h1>
 <div class="win" id="hero-win"><p class="vfd-fb">營業時間 18:00–02:00　週一公休</p></div>
</section>
<script>
var svg=V.el('svg',{viewBox:'0 0 480 150',role:'img','aria-label':'螢光顯示窗'});V.defs(svg,'h',2.5);
var clk=V.slot(svg,'h',0),r=V.row('12 34',14,26,30,58,5.6,40,7);clk.base(r.g);clk.set(r.l);
V.glassTop(svg,'h',480,150);document.getElementById('hero-win').appendChild(svg);
</script>
```
