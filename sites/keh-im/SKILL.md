---
name: kumiko-zaiku-lattice
description: Japanese kumiko-zaiku woodwork as a web style — thin unpainted hinoki strips locked into a 60-degree three-way triangular jigumi grid, each cell holding one straight-strip leaf pattern (asanoha, goma, kazaguruma), back-lit through washi in a dim room so the lattice reads as a warm silhouette and casts its light pattern across the floor at the real hour's sun angle.
---

# 組子細工 Kumiko-zaiku Lattice — 風格規格書

> 範例站：格音練團室 KEH-IM 臺南信義街（`sites/keh-im/`）。本規格不綁產業：任何「光、聲音、空氣要穿過去，但人要隔開」的題材——練團室與錄音間、旅館與湯屋、診所候診區、圖書館閱覽室、日式料理、照明與窗簾行、聲學與室內裝修——都能用。

## 設計哲學

組子（くみこ kumiko）是不用釘、不用膠，把刨到 2–5 公釐的細木條以「相欠き」半搭接卡在一起，再把小木片「葉」嵌進格子裡組成圖樣的日本木工。一般溯源到飛鳥時代（約 538–710）的寺院格子，室町時代以後書院造建築普及，障子與欄間（ranma，門楣上方的透空格板）大量使用組子；今天常用的近兩百種圖樣，大多在江戶時代（1603–1868）就已存在。材料傳統上是檜木（hinoki）。福岡大川的「大川組子」約有三百年歷史，是今日最知名的產地之一。

組子的長相直接來自它的製作限制：

- **木條只能是直的，而且等寬**。所有圖樣都是直線段在三角或方格裡的組合，沒有曲線、沒有圓角。
- **格子先於圖樣**。先組「地組（jigumi）」——三向六十度相交的「三つ組手」三角格或方格——葉才裝得進去；圖樣永遠被一個重複的格子節奏管著。
- **木頭不上漆**。檜木本色、切口（木口）較深；美感來自精度，不是顏色。
- **它是用來透光的**。障子後面貼和紙、欄間則直接透空：組子幾乎永遠是被光從背後照著看——谷崎潤一郎《陰翳礼讃》（1933）寫的正是紙後的光與暗處的木。

所以這個風格的網頁不是「日式風格的漂亮格線背景」，而是一個暗的房間、一扇背光的格子門：內容寫在框上、光從格子裡漏出來、格子的影或光紋落在地上。

## 本風格的 5 個不可省略特徵

### ① 三つ組手地組：三向六十度、等寬直木條，交點看得出半搭接

所有格子都是同一套三角格：水平線＋兩族 ±60° 斜線，間距 s，木條寬約 s × 0.065–0.075。每條木條畫兩次：先畫一條偏右下、略寬的暗色（搭接處的陰影），再畫本色——這一道錯位就是半搭接的深度。拿掉它，畫面會變成一般的幾何格線。

```js
// 地組長線：水平＋兩族 60°（W×H 面板、格邊 s）
function gridLines(W,H,s){const h=s*Math.sqrt(3)/2,t=H/Math.sqrt(3);let o='';
 for(let y=0;y<=H+.01;y+=h)o+=`<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
 for(let c=s/2-Math.ceil(t/s+1)*s;c<=W+t+s;c+=s)
  o+=`<line x1="${c}" y1="0" x2="${c-t}" y2="${H}"/><line x1="${c}" y1="0" x2="${c+t}" y2="${H}"/>`;
 return o;}
```
```html
<g class="sh" stroke-width="7.8" transform="translate(2.9 3.6)">…同一份線…</g>
<g class="g"  stroke-width="5.2">…同一份線…</g>
```
```css
.km .g {stroke:var(--wood);  fill:none;stroke-linecap:butt}
.km .sh{stroke:var(--wood-sh);fill:none}
```

### ② 一格一葉：每個三角格只裝一種「葉」，全部是直線段

葉是從三角格的頂點出發的三片直木條。本規格用三種（皆為真實組子圖樣名稱）：

| 葉 | 幾何（A、B、C 為三頂點，G 為重心） | 視覺 |
|---|---|---|
| 麻の葉 asanoha | A→G、B→G、C→G | 六格拼起來是一朵麻葉星 |
| 胡麻 goma | A→BC 中點、B→CA 中點、C→AB 中點（三條中線貫穿） | 最密 |
| 風車 kazaguruma | A→BC 上 0.36 處、B→CA 上 0.36、C→AB 上 0.36 | 偏心、像在轉 |

```js
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function leaf([A,B,C],kind){const G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
 if(kind==='asa') return [[A,G],[B,G],[C,G]];
 if(kind==='goma')return [[A,lerp(B,C,.5)],[B,lerp(C,A,.5)],[C,lerp(A,B,.5)]];
 if(kind==='kaza')return [[A,lerp(B,C,.36)],[B,lerp(C,A,.36)],[C,lerp(A,B,.36)]];
 return [];}
```
葉的線寬是地組的 0.78 倍。一面板可以混用多種葉，但要沿列或對稱軸有規律地排（例：D 錄音間 `(列 + round(cx/40)) % 3`）。**禁止**：曲線葉、圓、彩色葉、葉片超出所屬的格。

### ③ 只有兩種材料色：檜木與和紙；零漆、零圓角、零光澤

| token | hex | 用途 |
|---|---|---|
| `--hinoki` | #E4CFA6 | 前光下的木條本色 |
| `--hinoki-d` | #B08F62 | 木條側面、次要木色 |
| `--wood-end` | #8C6A44 | 木口（切口） |
| `--washi` | #F3EBDA | 和紙、主要文字色 |
| `--kaki` | #6E4529 | 柿渋染的框、柱 |
| `--kaki-d` | #4A2E1B | 框的暗面、鴨居 |

背光時（紙在後、燈亮著）木條改成剪影色 `#5E4430`、陰影 `#2E2117`；不是另一種顏色，而是同一塊木頭換了受光方向。

```css
.hero{--wood:#5E4430;--wood-sh:#2E2117}            /* 背光：剪影 */
html[data-light=closed] .hero{--wood:#B9A27C}       /* 熄燈：月光從前面打 */
.btn{background:var(--hinoki);border:0;border-left:6px solid var(--kaki);border-radius:0}
```

### ④ 陰翳：暗室為底，光從格子裡漏出來，影／光紋斜落在地上

底色是 `--sumi #1D1A17`。光源只在紙後（`radialGradient` 燈）或欄間（透空格），內容區永遠比光暗。欄間的光紋用**同一份組子幾何**做成 `mask-image`，以 `rotateX` 放倒在地板上，斜度與長度由臺南當下的太陽方位與高度決定。

```css
.floor{perspective:620px;perspective-origin:50% -40%}
.cast{aspect-ratio:560/138.56;transform-origin:50% 0;
 transform:translateX(-50%) rotateX(68deg) skewX(var(--skew)) scaleY(var(--len));
 background:rgba(255,208,138,.55);-webkit-mask-size:100% 100%;mask-size:100% 100%}
```
```js
const m=maskURI({s:80,cols:7,rows:2,hole:true,pat:()=>'asa'}); // 格內不透明、木條透明
cast.style.webkitMaskImage=cast.style.maskImage=m;
```

### ⑤ 框與桟＋墨付け番付：粗框分割、直排明朝、木工的合印記號

內容不放在卡片裡，而是放在框（kamachi）、鴨居與柱上：粗 22–28px 的柿渋框把面板分成欄間、紙、腰三段；標題直排明朝。編號用木工在構件上寫的合印——い一、ろ二、は三、に四（伊呂波＋數字），規則條目用壱弐参肆。

```html
<span class="bango-tag">い一・後牆</span>
<h1 class="tate">格音<small>練團室・錄音間</small></h1>
```
```css
.tate{writing-mode:vertical-rl;text-orientation:mixed}
.bango-tag{font-size:12px;letter-spacing:.2em;color:var(--hinoki);border:1px solid rgba(228,207,166,.45);padding:0 .5em}
```

## 色彩系統

| 角色 | hex | 比例 |
|---|---|---|
| 墨（底） `--sumi` / `--sumi2` / `--sumi3` | #1D1A17 / #28231E / #352E27 | 55% |
| 檜木 `--hinoki` / `--hinoki-d` | #E4CFA6 / #B08F62 | 14% |
| 和紙 `--washi`（字與紙） | #F3EBDA | 12% |
| 柿渋 `--kaki` / `--kaki-d`（框、柱） | #6E4529 / #4A2E1B | 11% |
| 燈 `--lamp` / `--lamp-hi`（只出現在紙後與格內） | #F0A04B / #FFD08A | 7% |
| 藍鼠 `--ai`（熄燈後的月光） | #3E4A57 | 1% |

規則：燈色只能從格子「裡面」出來（紙後光暈、格內光紋、按鈕 hover），不得當作大面積底色或文字色；不用漸層按鈕，唯一的漸層是紙後那盞燈的 `radialGradient`。

## 字體系統

- 標題、內文：**Noto Serif TC**（Google Fonts，400／700／900）——明朝體的橫豎粗細差，對應木條的直與細。
- 拉丁字、葉名羅馬字、預約碼：**Zen Old Mincho**（400／700），字距 .12–.16em。
- 不用無襯線、不用等寬字（數字也用明朝，避免落入工程讀數的感覺）。

| 用途 | 字級 | 字重 | 行高／字距 |
|---|---|---|---|
| 直排店名 | clamp(76px,10vw,148px) | 900 | 1／.12em |
| H2 | clamp(28px,3.6vw,46px) | 900 | 1.3／.08em |
| 房名（直排） | clamp(40px,5vw,64px) | 900 | 1／.14em |
| 內文 | 16–17px | 400 | 1.85／.04em |
| 番付、說明 | 12–14px | 400–700 | 1.7／.2em |

## 版面與網格

- **左側柱**：固定 92px 的柿渋柱（直紋 `repeating-linear-gradient`），≤860px 變成底部橫條。
- **首屏**：左 0.62fr 直排文字欄（店名、一句說明、即時時刻句），右 1fr 是一扇 600×760 比例的障子（欄間 7×2 麻の葉／紙 4×6 桟／腰 7×1）＋地板光紋。不置中、不放 hero 標語按鈕組。
- **面板尺寸**：一律以三角格邊 s=80（SVG 單位）為模數，7 列寬；所有圖都是 s 的倍數，角度只有 0°／60°／120°。
- **內頁**：房間一列一間，面板 1.15fr／說明 0.85fr，左右交替；規則四格用 10px 框與 4px 桟分隔（像一扇四間的障子）。
- 留白：區塊間 110px；框與內容之間不留圓角、不留陰影卡片。

## 元件配方

- **導覽（柱上組子格 hashira-cell-nav）**：每個連結是一個 50×44 的三角格；hover／focus 時三片葉以 `stroke-dasharray:1;stroke-dashoffset:1→0`（`pathLength="1"`）依序 0／70／140ms 裝進去，現用頁的格子填燈色、葉轉深色。
- **按鈕**：檜木底、墨字、左側 6px 柿渋框條、零圓角；次要按鈕透明底＋1px 檜木框；hover 換燈色。
- **面板（代替卡片）**：`KG.panel()` 生成的 SVG——紙（暗）、格內光 polygon（預設 opacity 0）、陰影線、木條、葉、22px 框。
- **表單**：暗底輸入框、只有 2px 檜木底線、標籤小字距 .14em。
- **單據**：預約單是一張和紙色的卡，10px 柿渋框，內含一塊小面板與明朝預約碼。
- **footer**：上緣 6px 柿渋條（鴨居），三欄。

## 動效規則

本站四種動效（全部為自製）＋ motion-library 元件：

| 種類 | 實作 | 觸發 | duration／easing |
|---|---|---|---|
| ambient 環境 | 紙後樂手剪影：鼓手左右手 `rotate(-13°)`／`rotate(16°)`（0.5s／1s alternate，ease-in＝120 BPM）、貝斯手 2s 左右擺；欄間光紋與燈光強度每 60 秒依臺南真實時刻更新（1.2–1.5s transition） | 時間 | 見左 |
| input 輸入 | 游標＝紙後的燈：`radialGradient` 的 cx/cy 跟著游標，近／遠兩層剪影各以 0.05／0.12 倍反向位移（rAF 合併）；房間頁游標附近 150 單位內的格子亮起 | pointermove | 同一個 rAF，<16ms |
| transition 轉場 | 換頁：兩扇麻の葉障子從左右拉上（380ms），下一頁再拉開（520ms），`cubic-bezier(.6,0,.2,1)`；面板進入視窗時葉片逐片裝入（每片延遲 9ms、0.38s） | 點連結／IntersectionObserver | 見左 |
| signature 簽名 | **拍手光紋**：按「拍一下」，WebAudio 以牆的葉片組成即時生成脈衝響應並播放拍手聲；同時每一格依距離排程亮光——空格每 220ms 再亮一次、亮度乘 0.8、共 9 次（平牆的顫動回音），有葉的格子只亮一次、亮度與長度依葉種（胡麻 0.45／520ms、麻の葉 0.7／680ms、風車再補一次 0.3） | click／空白鍵 | 總長 1.5–2.6s |

自我限制：不用淡入整頁、不用視差捲動；光只能從格子裡出來。

`prefers-reduced-motion: reduce`：剪影停在原位、換頁障子不出現、葉片直接裝好、光紋改為一次性靜態亮格 0.9 秒（空格 0.7、有葉 0.35，仍看得出差別）、拍手聲照常；時刻句與光紋角度照常更新（不是動畫）。資訊零損失。

### motion-library 元件（v1.95.0 @603d159dd）

| 頁 | ID | 名稱 | 參數 | 角色 | 承載什麼／為什麼適合 |
|---|---|---|---|---|---|
| index | TXT-A-36 | Long Shadow | text「牆一拍就嗡」、primary #F0A04B、secondary #E4CFA6、bg #1D1A17、duration 2.2、loop false、intensity 1.1、seed 2011 | transition | 故事段標題投出一道越拉越長的斜影——就是特徵④陰翳；元件只用平面落影，無發光無圓角；暗底得近白字 |
| index | BG-A-15 | Triangle Grid | primary #E4CFA6、secondary #F0A04B、bg #1D1A17、duration 9、density 1.3、intensity .8、seed 13 | ambient | 三角格低浮雕波——三つ組手地組被光掃過時每一格的立體感（特徵①）；直邊三角、無圓角無模糊；16:9 裁成 16:4.2 條帶 |
| rooms | TXT-A-30 | Reveal Outline | text「四間房」、primary #F0A04B、bg #1D1A17、duration 1.8、loop false、seed 4 | transition | 標題先以等寬細線描出外框再填實——像先組地組再裝葉；純描邊無特效 |
| rooms | BG-B-14 | Hex Grid | primary #6E4529、secondary #F0A04B、bg #1D1A17、duration 8、density 1.5、intensity .7、seed 44、aspectRatio 1:1 | ambient | D 錄音間面板後方的亀甲（六角）脈動，透過格子看得到——亀甲是組子另一個基本格；平面六角無圓角 |
| wall | TXT-B-32 | Shuffle Letters | text「組一面牆」、primary #F0A04B、secondary #E4CFA6、bg #1D1A17、duration 1.6、loop false、seed 7 | transition | 四個字從打亂的位置歸位——把散的葉片組回格子；無模糊無發光 |

開發說明見元件庫 `MotionLib.prompt(id)`。嵌入：`tools/ml-embed.js` 依頁產生子集，清空 hint／role 說明字串、將文字元件的 `FAM.sans／FAM.tc` 改為 `"Noto Serif TC"`（讓標題與本站明朝一致，未改繪製邏輯），以 terser 壓縮（約 141KB／頁），`tools/ml-smoke.js` 對壓縮後檔案 smoke ok。掛載照 `sites/ka-to` 的包裝：`document.fonts.ready` 後掛、離屏 `destroy()`、一次性元件只播一次、canvas `aria-hidden`、原 HTML 標題留在 `.ml-fb`、reduced-motion 背景 `seek(.35)`／文字 `seek(1)`。同一畫面同時運轉 ≤2 個。元件不擔任簽名。

## 插畫與圖像風格

- 全站零點陣圖。所有圖像都是直線段：組子面板、障子的桟、樂器與人的剪影（圓、橢圓、矩形與直線拼成，`feGaussianBlur` 2.6／6 表示離紙近／遠）。
- 和紙纖維：70 條決定性亂數短線做成 120×120 `<pattern>`，透明度 .55。
- 示意圖（聲音在平牆與組子牆）也只用直線與虛線，標註用明朝小字。
- 禁止：寫實木紋點陣圖、花鳥圖案、櫻花瓣飄落、富士山、和柄色塊拼貼。

## Logo 與 Favicon 設計指南

- Logo：柿渋粗框的正方形，燈色底上一朵六格麻の葉星（六個三角格、每格三片葉），線先以深色 3.6px 畫一次再以檜木色 2px 疊上——就是特徵①的半搭接。
- Favicon：同一套語彙縮成一格——正方形燈色底、一個三角格與三片麻の葉。直接以 inline SVG data URI 寫在 `<head>`。
- 店名「格音」直排、明朝 900；不做描金、不做印章紅。

## Do & Don't

**Do**
- 讓光只從格子裡出來；整頁暗、格子亮。
- 所有幾何從同一個模數 s 與三個角度推出來。
- 用合印（い一・ろ二）與直排當作版面的節奏。
- 讓圖樣有功能：本站的三種葉分別對應聲音的三種散法。

**Don't**
- 不要圓角、陰影卡片、玻璃擬態、漸層按鈕（去 AI 化禁令）。
- 不要紫藍漸層、置中三卡片、emoji icon、Lorem ipsum、EST. 徽章。
- 不要曲線葉、圓形圖樣、彩色木條——那是和柄印花，不是組子。
- 不要把格子當半透明背景紋理鋪在文字下面——組子是前景的結構，不是壁紙。
- 不要日式符號堆疊（鳥居、燈籠、櫻花、浪花）。

## 頁面骨架範例

```html
<body>
 <nav class="hashira"><a class="logo" href="index.html"><svg>…麻の葉…</svg><b>格音</b></a>
  <ul><li><a href="index.html" aria-current="page"><svg class="cellnav" viewBox="0 0 50 44">
   <polygon class="tri" points="3,40 47,40 25,2"/>
   <line class="lf" pathLength="1" x1="3" y1="40" x2="25" y2="27.3"/>
   <line class="lf" pathLength="1" x1="47" y1="40" x2="25" y2="27.3"/>
   <line class="lf" pathLength="1" x1="25" y1="2" x2="25" y2="27.3"/></svg><span>障子</span></a></li></ul></nav>
 <main>
  <section class="hero">
   <div class="say"><h1 class="tate">格音<small>練團室・錄音間</small></h1><p class="tate">…</p></div>
   <div class="stage"><svg class="shoji" viewBox="0 0 600 760">
     <rect class="frame" width="600" height="760"/>
     <rect class="glow" x="20" y="24" width="560" height="138.56" fill="url(#lampG)"/>
     <svg class="km rm" x="20" y="24" width="560" height="138.56">…欄間組子…</svg>
     <g class="paperwin">…燈、剪影、紙、桟…</g></svg>
    <div class="floor"><div class="cast"></div></div></div>
  </section>
 </main>
</body>
```

## 技術實作與相容性

### 1. CSS `mask-image`（A 渲染層）——承載特徵④
- 用途：欄間組子在走廊地板上的光紋。同一份三角格與葉的幾何，在 JS 裡輸出成 SVG data URI：內含 `<mask>`（白色矩形減去黑色木條），所以格內不透明、木條透明；再以 `-webkit-mask-image` 與 `mask-image` 同時指定。換頁障子的紙面圖樣也來自同一函式（`background-image`）。
- 支援：MDN 將 `mask-image` 列為 Baseline Widely available（2023 年 12 月起各瀏覽器皆可用）；caniuse 顯示 Chrome／Edge 120、Safari 15.4 起無前綴支援，較舊版本需 `-webkit-` 前綴（web.dev〈Apply effects to images with the CSS mask-image property〉建議兩者並寫）。查證來源：developer.mozilla.org/docs/Web/CSS/mask-image、caniuse.com/mask-image、web.dev/css-masking。
- Fallback：`@supports not ((mask-image:url(#x)) or (-webkit-mask-image:url(#x)))` 時 `.cast` 隱藏；首屏仍有障子、燈與時刻句，資訊不缺。

### 2. `matchMedia` ＋ 真實時刻（B 動效與時間軸層）——承載特徵④與 ambient
- 用途：以臺南時間（UTC+8，不受訪客時區影響；`?t=HH:MM` 可預覽）計算太陽高度與方位（赤緯 23.44·sin(360/365·(n−81))、均時差、時角，臺南 22.99°N 120.20°E）。高度 >2° 為日間：光紋 `skewX = −clamp((方位−180)·0.55, ±38°)`、`scaleY = clamp(1/tan(高度), .7, 2.6)`；日落後營業中改為室內燈：光紋直落、燈色；02:00–10:00（週二至 14:00）熄燈：紙轉藍鼠色、剪影消失。每 60 秒更新，時刻句同步改寫。`matchMedia('(prefers-reduced-motion: reduce)')` 以 `change` 事件即時切換。
- 驗算：node 實測 12/29 正午高度 43.8°、方位 179.5°，17:00 高度 4.0°、方位 242.7°，18:00 為 −8.5°（日落後），與臺南冬至前後實況相符。
- Fallback：無 JS 時障子以靜態 SVG 顯示（燈亮、剪影在），營業時間寫在柱上與 footer。

### 3. WebAudio `ConvolverNode`（D 輸入與感測層）——承載簽名與 func
- 用途：拍手聲＝45ms 白噪音（4ms 起音、三次方衰減）經 1.5kHz 帶通；殘響以 `createConvolver()`、`normalize=false`，脈衝響應在瀏覽器即時生成：T60 = max(.28, 1.35 − .6·擴散度 − .42·胡麻比例) 秒，空格比例決定每 26ms（4.5m 平行牆來回）一次的顫動脈衝強度，胡麻越多一階低通越重。葉片裝入時以三角波 820→260Hz 60ms 發出木頭卡榫聲。AudioContext 只在第一次點擊後建立。
- 支援：MDN 將 `ConvolverNode.normalize` 列為 Baseline Widely available（2015 年 7 月起）；`createConvolver()` 為通用工廠方法（`new ConvolverNode()` 建構子則需 Chrome 55／Firefox 53／Safari 14.1）。`normalize` 預設值各文件說法不一，因此本站明寫 `false` 並自行控制振幅。查證來源：developer.mozilla.org/docs/Web/API/ConvolverNode、/BaseAudioContext/createConvolver、/ConvolverNode/normalize。
- Fallback：無 Web Audio 時按鈕照常觸發光紋與判詞，只是沒有聲音。

### 效能（建置實測）
- 整頁：index 約 207KB、rooms 約 264KB、wall 約 188KB（皆含約 141KB motion-library 子集，≤350KB）。
- 面板：7×4 面板約 60 格、約 900 條線；首屏 JS 只做一次 mask data URI 生成與時刻計算（node 實測 IR 生成 1.7 秒長雙聲道 12ms）。
- 光紋每幀只改約 60 個 polygon 的 opacity；游標輸入以單一 rAF 合併；同一畫面運轉中的 motion-library 元件 ≤2。
- 建置環境無法啟動瀏覽器截圖，視覺驗收以 jsdom 執行全部腳本（零錯誤）、逐段 `node --check` 與幾何單元驗算代替。
