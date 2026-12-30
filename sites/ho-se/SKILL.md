---
name: dmg-four-shade-dot-matrix
description: Early-1990s green dot-matrix handheld look — four shades of pea green only, everything on an 8×8 tile grid at integer scale, bitmap type in double-framed window boxes, hardware limits (background/window/sprite layers, LCD ghosting) used as layout and motion rules.
---

# 四階綠點陣掌機 DMG 4-Shade Dot-Matrix

> 範例站：`sites/ho-se`（好勢電器修理・嘉義小家電修理行）。本規格書不綁產業，任何網站都能套用。

## 設計哲學

1989 年的綠色點陣掌機（任天堂 DMG-01，設計者橫井軍平與開發一部）用一塊 160×144、無背光的 STN 反射式液晶，只顯示 **4 階灰**——在那塊偏黃綠的玻璃上看起來就是四種綠。它長成這樣不是品味，是限制：

- 顯示器 2 bit／像素 → **只有 4 種顏色**，中間調只能靠棋盤抖色（dither）。
- 畫面由 8×8 的瓦片（tile）組成：背景層（BG）可整片捲動（SCX/SCY 暫存器），視窗層（Window）固定不捲動、拿來放對話框與 HUD，精靈（OBJ）是 8×8／8×16 的小圖、每條掃描線最多 10 個。
- 調色盤暫存器 BGP 把 2 bit 的「色號」對應到 4 階明度；改 BGP 就能讓整個畫面一起變亮變暗——遊戲的淡入淡出就是這樣做的。
- 液晶反應慢，移動的東西會留下**殘影**（ghosting），一階一階退掉。
- 橫井軍平的設計觀「枯れた技術の水平思考」（用成熟、便宜的技術做新的事）就是這台機器的性格：粗糙的螢幕、四顆電池、三十小時。

這個風格的美感來自**誠實地服從限制**：四色、整數倍放大、瓦片網格、對話框、方向鍵。拿掉任何一條，它就變成一般的「像素風」。

## 本風格的 5 個不可省略特徵

### ① 只有四階綠，零第五色、零漸層、零透明

色票鎖死四格（見色彩系統）。中間調一律用 2×2 棋盤抖色，不准用 opacity。所有外來圖像（含動畫元件）要先依亮度量化回這四格才能上屏。

```css
:root{--c0:#CADC9F;--c1:#8BAC0F;--c2:#306230;--c3:#0F380F}
/* 中間調＝抖色，不是半透明 */
.dith{background-color:var(--c0);
  background-image:linear-gradient(45deg,var(--c1) 25%,transparent 25%,transparent 75%,var(--c1) 75%),
                   linear-gradient(45deg,var(--c1) 25%,transparent 25%,transparent 75%,var(--c1) 75%);
  background-size:4px 4px;background-position:0 0,2px 2px}
```

```js
// 任何畫面 → 4 階（BGP 量化）
const LUM=[[202,220,159],[139,172,15],[48,98,48],[15,56,15]].map(([r,g,b])=>.299*r+.587*g+.114*b);
function shadeOf(r,g,b){const L=.299*r+.587*g+.114*b;let best=0;for(let j=1;j<4;j++)if(Math.abs(L-LUM[j])<Math.abs(L-LUM[best]))best=j;return best}
```

### ② 8×8 瓦片網格＋整數倍放大＋看得見的像素縫

畫面邏輯解析度固定（主畫面 160×144，10:9），用 canvas 畫在原尺寸，再以**整數倍** CSS 放大並 `image-rendering:pixelated`；放大到 ≥4 倍時疊一層最亮色的 1px 格線＝液晶像素之間的縫。HTML 版面也走 8px 基線：間距、框線都是 4 或 8 的倍數。

```css
.lcd{position:relative;display:inline-block;line-height:0;border:8px solid var(--c3)}
.lcd canvas{display:block;image-rendering:pixelated;image-rendering:crisp-edges}
.lcd::after{content:"";position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(90deg,var(--c0) 1px,transparent 1px),linear-gradient(var(--c0) 1px,transparent 1px);
  background-size:var(--s) var(--s);opacity:var(--gap,0)}
```
```js
function fit(cv,box,W,H){const s=Math.max(1,Math.floor((box.clientWidth-16)/W));
  cv.style.width=W*s+'px';cv.style.height=H*s+'px';
  cv.parentNode.style.setProperty('--s',s+'px');cv.parentNode.style.setProperty('--gap',s>=4?1:0)}
```

### ③ 點陣字＋雙框視窗對話框＋▼ 提示

所有文字用點陣字（中文 DotGothic16、拉丁 Silkscreen），關閉字體平滑。說話一律放在「視窗層」的雙框盒子裡：外框最暗、內圈一條最亮、再一條次暗——是兩圈色帶，不是陰影。文字逐字出現，打完在右下角出現閃爍的 ▼；選項前面是 ▶ 游標。

```css
body{font-family:"DotGothic16","Silkscreen",monospace;-webkit-font-smoothing:none}
.win{background:var(--c0);border:4px solid var(--c3);
  box-shadow:inset 0 0 0 4px var(--c0),inset 0 0 0 8px var(--c2);padding:20px 24px}
.more{position:absolute;right:16px;bottom:10px;border:6px solid transparent;border-top:8px solid currentColor;
  animation:blink 1s steps(1) infinite}
@keyframes blink{50%{visibility:hidden}}
.menu li.on::before{content:"";position:absolute;left:4px;top:8px;border:6px solid transparent;border-left:8px solid currentColor}
```

### ④ 硬體層級當版面：背景層捲動、視窗層不動、精靈在上

畫面一定分三層：可捲動的背景瓦片地圖（地圖比畫面大，鏡頭跟著角色走）、固定的視窗層（HUD 條、對話框）、16×16 的角色精靈。HUD 永遠釘在畫面頂端 16px，不跟地圖捲。

```js
// 背景層：rows＝字串陣列（一字一塊 8×8），scx/scy＝捲動暫存器，raster(y)＝逐掃描線位移
P.bg(tiles,rows,camX,camY-16, warp ? y=>Math.sin(y/6+f/3)*warp/5 : null);
// 精靈
P.blit(S.kidU, px-camX, py-camY+16);
// 視窗層 HUD：最後畫、不捲動
P.rect(0,0,160,16,0); P.rect(0,14,160,2,3);
```

### ⑤ 裝飾母題：瓦片圖樣與 LCD 殘影

裝飾只能來自瓦片：木地板、牆板、棋盤地毯、斑馬線、草地點、屋瓦斜紋——每種都是一塊 8×8 字串。動態的裝飾是**逐階殘影**：顯示值每 2 格才朝目標色移一階，移動的東西拖著兩三階的尾巴。

```js
// 8×8 瓦片：0 最亮 → 3 最暗，'.' 透明
const FLOOR=["00000000","00000000","00000000","11111111","00010000","00010000","00010000","11111111"];
// LCD 殘影：一次只退一階，全程仍在 4 色內
if(step){ if(disp[i]<target) disp[i]++; else if(disp[i]>target) disp[i]--; }
```

## 色彩系統

| 色號 | hex | 用途 | 約佔比 |
|---|---|---|---|
| c0 | `#CADC9F` | 最亮：液晶底、紙面、像素縫 | 55% |
| c1 | `#8BAC0F` | 亮綠：牆面、抖色中間調、分隔線 | 18% |
| c2 | `#306230` | 暗綠：輔助文字、框線內圈、道路 | 15% |
| c3 | `#0F380F` | 最暗：文字、外框、輪廓、現用狀態反白 | 12% |

規則：沒有第五色。沒有白、沒有黑——最亮和最暗都是綠。強調用反白（c3 底 c0 字），不是換顏色。網頁背景＝c0 整片。

**BGP 淡出順序**（換頁轉場）：`[0,1,2,3] → [0,0,1,2] → [0,0,0,1] → [0,0,0,0]`，每階 90ms；淡入反向。DOM 以 `data-fade` 重新對應 CSS 變數同步。

## 字體系統

- 中文：**DotGothic16**（Google Fonts，點陣風日文字體，涵蓋常用漢字；缺字由瀏覽器補）。
- 拉丁標籤與數字：**Silkscreen**（Google Fonts）。
- 字級只用 8 的倍數：12（註記）／16（內文，行高 24）／24／32（章標，行高 40）／40（H1，行高 48）。字重只有 400——點陣字沒有粗體，強調靠反白。
- `-webkit-font-smoothing:none`；禁止 letter-spacing 微調、禁止斜體。

## 版面與網格

- 8px 基線網格；所有 margin／padding／框線為 4 或 8 的倍數；零旋轉角度、零圓角。
- 主畫面一塊 LCD（10:9）＋其下的對話框，佔首屏左側；右側或下方是文字區。
- 留白規則：區塊之間 64px；視窗盒內 20–24px；表格以 4px 的 c1 粗線分列。
- 導覽是「開始選單」：一個固定的雙框視窗（桌機右上 168px 寬，≤860px 落為底部橫條），▶ 游標指著目前頁並反白。

## 元件配方

- **nav（開始選單）**：`.start.win` 固定定位；標題列 `START ▾`；`li a[aria-current]` c3 底 c0 字＋左側 ▶；底部 4px c2 線下寫營業時間與即時營業狀態。
- **按鈕**：`.btn` c3 底 c0 字，hover 變 c2；次要按鈕 `.btn.lt` c0 底＋inset 4px c3 框。無圓角、無陰影、無過場——按下就是換色。
- **卡片＝視窗**：一律 `.win` 雙框；暗版 `.win.dark` 把內圈換成 c1。
- **表格＝道具表**：表頭 Silkscreen 12px、底線 4px c3；每列一個 16×16 精靈（canvas 放大 3 倍）＋文字＋價錢。
- **表單＝RPG 問答**：不放輸入框，改成對話框裡的 ▶ 選單，一次問一題，B 鍵回上一題；上方 4 格進度條（目前格反白、完成格 c3 框）。
- **footer**：頂 8px c3 粗線，12px c2 字，橫排。

## 動效規則

全部走「格」：用 `steps()`、逐格整數位移、每 2 格一字，禁止 ease 曲線與淡入淡出（換頁的「淡」是 BGP 三階跳，不是 opacity）。

| 種類 | 本站實作 | 觸發 | 時間 |
|---|---|---|---|
| ambient | 瓦片動畫：電扇兩格輪換（每 8 格）、掛鐘擺錘（每 32 格）、工作台小電視雪花（每 4 格重抽）、師傅呼吸 1px、街區水溝兩格水紋、公車每 7 秒開過 | 無 | 60fps 主迴圈 |
| input | 方向鍵／點擊走格子（16px 分 8 格滑過，1px 走路彈跳），LCD 逐階殘影拖尾；選單 ▶ 跟著 ↑↓／滑鼠 | 鍵盤 A/B／方向鍵、點擊 | <16ms 反應 |
| transition | BGP 三階淡出→換頁→三階淡入；對話逐字（33ms/字）；街區「進店裡」逐掃描線正弦扭曲 40 格＋淡出；報修單落入背包 `steps(6)` | 點連結、選選項 | 每階 90ms |
| signature | **開機捲落**：店標以 1px／格從畫面外往下捲到中央、停住，電鍋圖示反白閃一次（每次瀏覽第一次；任意鍵略過），捲動中 LCD 殘影拉出逐階拖尾 | 首次載入 | 約 1.9 秒 |

**prefers-reduced-motion**：不播開機、殘影關閉（直接顯示目標色）、走路一格到位、瓦片動畫停在第一格、BGP 換頁直接切、對話一次顯示全文、元件停格（背景 `seek(.35)`、一次性文字 `seek(1)`）。資訊零損失。

### motion-library 元件表

元件畫在不可見的小畫布，`onFrame` 時縮到邏輯解析度、依亮度量化成 4 階、套 LCD 殘影後才上屏（見 `HS.ml`）——所以元件原本的漸層、半透明、平滑字體都會被壓成四階點陣，這是本站對特徵 ① 的保證。版本：motion-library 1.97.0 @f1583cac5。開發 prompt 出處：`MotionLib.prompt(id)`。

| 頁 | ID | 名稱 | 參數 | 承載什麼／為什麼適合 | 動效類型 |
|---|---|---|---|---|---|
| index | BG-B-23 | Line Tunnel | colors c2/c3/c0、duration 6、density 1、intensity .8、seed 1979、1:1、邏輯 96px | 「這個月的工作台」旁的方框隧道：同心矩形旋轉內縮，量化後就是掌機開場常見的方塊隧道；零曲線，合瓦片網格 | ambient |
| index | TXT-B-32 | Shuffle Letters | text「拆開・歸位・好勢」、c1/c2/c0、1.8s、loop:false、seed 7、16:9、邏輯 240px | 字被打亂再歸位＝拆開修好裝回去；一次性進場 | transition |
| fix | TXT-A-30 | Reveal Outline | text「報修單」、c3/c2/c0、1.6s、loop:false、seed 3、16:9、邏輯 160px | 標題外框逐段描出再填實，像點陣螢幕一筆一筆畫字；亮底→字量化為 c3 | transition |
| fix | BG-B-02 | Halftone Wave | c2/c1/c0、5s、density 1、intensity .9、seed 214、16:9、邏輯 120px | 工作台下方的網點波；網點量化後就是棋盤抖色的中間調（特徵 ①⑤） | ambient |
| map | TXT-A-09 | Giant Scroll | text「怎麼來」、c2/c1/c0、2.4s、loop:false、seed 9、16:9、邏輯 200px | 大字橫向捲過再停住＝背景層 SCX 捲動；一次性 | transition |
| map | SHP-35 | Stroke Trace | c3/c1/c0、1.6s、loop:false、seed 214、1:1、邏輯 48px | 地址旁的星形被描出＝地圖上的目的地標記 | transition |

掛載規則（照 `sites/ka-to` 的 `KT.ml`）：等 `document.fonts.ready`；離屏 `destroy()`、回到視窗重掛；一次性元件播一次、重掛直接 `seek(1)`；canvas `aria-hidden`；容器保留 `.ml-fb` 原 HTML 標題，掛載成功才視覺隱藏；同一畫面同時運轉 ≤2 個。

## 插畫與圖像風格

- 全站零點陣圖檔：所有圖像都是 JS 字串定義的 8×8 瓦片與 16×16 精靈，由自寫 PPU 畫進 canvas；logo 與 favicon 是同一套像素輸出成 SVG `<rect>`。
- 精靈畫法：輪廓 c3、受光面 c0、主體 c1、陰影 c2；不畫反鋸齒、不畫高光漸層；臉是 2 個像素的眼睛。
- 物件比例：人物 16×16、家電 16×16、樹 16×16，一律站在 16px 格子上。
- 禁止：照片、寫實插畫、向量平滑曲線、任何第五色、模仿特定遊戲角色或主機外觀（本風格是螢幕語言，不畫主機機殼）。

## Logo 與 Favicon 設計指南

- Logo：16×16 像素電鍋圖示＋5×7 點陣字「HÓ-SÈ」（重音符也是像素），SVG `shape-rendering="crispEdges"`、每個像素一個 `<rect>`，只用四色。
- Favicon：同一顆電鍋，底色 c1，data URI inline SVG。
- 套用到別的品牌：選一個 16×16 能畫清楚的物件＋品牌名的 5×7 點陣字；不要用現成字體轉外框。

## Do & Don't

**Do**：四色鎖死；整數倍放大；8px 網格；對話框說話、▶ 選單選擇；方向鍵與 A/B 可完整操作；動作逐格；換頁用 BGP 三階；把外來圖像量化回四階。

**Don't**：第五色／白／黑；漸層、模糊陰影、圓角、opacity 淡入；非整數縮放造成像素大小不一；平滑字體或粗體；紫藍漸層 hero、置中三卡片、emoji icon、Lorem ipsum、「EST. 19xx」徽章；畫出特定主機外觀或遊戲角色。

## 頁面骨架範例

```html
<body>
<nav class="start win" aria-label="開始選單">
  <a class="logo" href="index.html"><!-- 像素 SVG logo --></a>
  <ul><li><a href="index.html" aria-current="page">店面</a></li><li><a href="fix.html">報修單</a></li><li><a href="map.html">怎麼來</a></li></ul>
</nav>
<main>
  <section class="hero">
    <div id="stage"><div class="lcd"><canvas id="lcd" width="160" height="144" role="img" aria-label="畫面描述"></canvas></div></div>
    <div class="win dlg" aria-live="polite"><p class="txt">歡迎光臨。</p><ul class="menu"></ul><span class="more" hidden></span></div>
  </section>
</main>
<script>
const P=HS.PPU(document.getElementById('lcd'),160,144);
HS.fit(P.cv,document.getElementById('stage'),160,144,6);
(function loop(){P.clear(0);P.bg(HS.T,rows,0,0);P.blit(HS.S.kidU,48,112);P.present();requestAnimationFrame(loop)})();
</script>
</body>
```

## 技術實作與相容性

| 技術 | 承載 | 支援現況與查證 | 不支援時 |
|---|---|---|---|
| **Canvas 2D ImageData 自寫 2bpp 瓦片 PPU**（A 渲染層） | 特徵 ①②④⑤、signature、全部插圖：Uint8Array 色號緩衝→BGP 對應→逐階殘影→`putImageData`；`imageSmoothing` 只在量化 motion-library 時用來縮圖 | CanvasRenderingContext2D／ImageData 為 MDN Baseline Widely available；`image-rendering: pixelated` 依 web-features 為 Baseline Widely available（MDN `image-rendering` 頁） | 無 canvas／無 JS：`<noscript>` 與 HTML 價目表、地址、店史全部照常可讀；`crisp-edges` 為舊 Firefox 後備 |
| **鍵盤導覽為主要操作**（D 輸入層；最近 6 站未出現） | 特徵 ③④與 func：方向鍵走格子、Z/Enter/Space＝A、X/Esc＝B；選單 ↑↓；表單 B 鍵回上一題 | `KeyboardEvent.key` 為 Baseline Widely available；焦點在輸入框／連結／按鈕時不攔截 | 觸控與滑鼠：點畫面 BFS 尋路走過去、點物件自動走到旁邊並面向它；選項可直接點 |
| **steps() 逐格動畫**（B 動效層） | ▼ 閃爍 `steps(1)`、報修單落入 `steps(6)`；JS 端的開機捲落、走路、BGP 三階也都以整格推進 | CSS `steps()` 為 Baseline Widely available | reduced-motion 時動畫移除、狀態直接到位 |

**為什麼不用 SVG filter 做量化**：原構想以 `filter:url(#bgp)`＋`feComponentTransfer type="discrete"` 在 CSS 層把元件壓成四階。查證：caniuse「SVG effects for HTML」把 Safari 列為部分支援、WebKit bug 104169（SVG filter 由 HTML 元素引用）2026 年仍未修，故改成 canvas 端逐像素量化，全瀏覽器行為一致。

**效能實測（node／jsdom 環境估算，真機請以 DevTools 複測）**：單頁 198–209KB（含 motion-library 子集 145KB terser 壓縮）；PPU 每格處理 160×144＝23,040 像素，主迴圈只在 >15ms 間隔時繪製；元件量化在邏輯解析度（48–240px 寬）做，每格 <10k 像素；同畫面同時運轉元件 ≤2。
