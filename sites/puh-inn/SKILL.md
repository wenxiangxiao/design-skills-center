---
name: af-klint-ten-largest-spiritual-abstraction
description: Hilma af Klint's "The Ten Largest" (1907) look — huge pastel tempera grounds hung edge to edge as a numbered life-cycle series, symmetrical organic geometry (spirals, rosettes, vesica leaves, golden-angle seed heads) grown from one vertical axis, a fixed colour symbolism where blue and yellow meet as green, and cursive letters floating in empty space.
---

# 希爾瑪・阿夫・克林特〈十大幅〉靈性抽象 Hilma af Klint — The Ten Largest

> 範例站：`sites/puh-inn`（發穎種子行・臺北萬華的種子行）。本規格書不綁產業：任何「有階段、有成長、有配對」的品牌都能套用。

## 設計哲學

1907 年 10 月到 12 月，瑞典畫家 **Hilma af Klint（1862–1944）** 在斯德哥爾摩用不到兩個月畫完〈De tio största〉（The Ten Largest，十大幅）：十張約 3.2×2.4 公尺、蛋彩畫在紙上再裱上畫布的巨幅，分成〈幼年〉2 張、〈青年〉2 張、〈成年〉4 張、〈老年〉2 張，屬於她為一座想像中的螺旋神殿畫的〈Paintings for the Temple〉系列 Group IV。她受過皇家美術學院訓練、也替獸醫學院畫過解剖與植物圖；1896 年起與四位女性組成靈修團體「De Fem（五人）」作降靈筆記。所以這批畫同時有三種血統：**植物學圖譜的對稱與生長**、**神祕主義的色彩符號**（筆記裡藍＝女性、黃＝男性、綠＝兩者的結合、粉與紅＝愛）、**掛在一起看的系列性**。

它長成這樣，有幾個具體原因：

- **尺寸逼出平塗**。3 公尺高的紙鋪在地上畫，蛋彩乾得快、不能疊色暈染，只能一塊一塊平塗粉彩色底，再在上面放形。所以畫面是「一大片粉彩地＋浮在上面的有機幾何」，幾乎沒有空間深度、沒有光影。
- **生長的邏輯**。每一幅都像從一條看不見的中軸長出來：螺旋（蝸牛殼）、玫瑰形花冠、成對的葉、同心圓、種子盤。左右大致對稱但不完全對稱。
- **系列先於單幅**。十幅是一組，按人生四階段編號，顏色依階段換底：〈幼年〉偏藍、〈青年〉偏橘、〈成年〉紫丁香與淡紫、〈老年〉淡粉／赭。看一幅不夠，要並排看。
- **字是形的一部分**。她在畫面空白處寫草寫字母與詞（u、w、eros…），不框起來，像漂在水裡。

本規格書把它轉成網頁語言：**四幅一組、粉彩平塗地、從中軸長出的有機幾何、藍黃交會成綠、漂浮的草寫字**。不是「放幾個圓圈的粉彩風」——拿掉系列編號與色彩符號，它就只剩一般的 pastel illustration。

## 本風格的 5 個不可省略特徵

### ① 巨幅粉彩蛋彩地，按階段換底、並排成組

每一張「圖版」固定比例 **240:328**（≈〈十大幅〉的 2.4×3.28 m），整面平塗一個階段色，邊對邊並排、間距很窄，下方一條細線說明牌（No.／階段／名稱）。底色要有蛋彩的紙紋顆粒，**零漸層、零陰影、零光澤**。

```css
:root{--sky:#A7C7D7;--salmon:#EC9B74;--lilac:#C6A9CF;--ochre:#D9B77A}
.hang{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.kl-wrap{aspect-ratio:240/328;overflow:hidden}
.cap{display:flex;justify-content:space-between;border-top:1px solid #3A2B2C;font-size:13px;padding-top:6px}
```
```html
<!-- 顆粒：feTurbulence 轉成墨色低透明度，multiply 疊在色地上 -->
<filter id="grain" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency=".9 .22" numOctaves="3" seed="3"/>
  <feColorMatrix values="0 0 0 0 .23  0 0 0 0 .17  0 0 0 0 .16  0 0 0 -1.4 .78"/>
</filter>
<rect width="240" height="328" fill="#A7C7D7"/>
<rect width="240" height="328" filter="url(#grain)" opacity=".55" style="mix-blend-mode:multiply"/>
```

### ② 從一條中軸長出的有機幾何：螺旋・花冠・成對葉・黃金角種子盤

所有形都由一條貫穿上下的細墨線（1.1px）出發，左右交替、上下堆疊。四種母題各對應一個階段：**螺旋**（發芽・幼年）、**成對的魚鰾形葉 vesica**（長葉・青年）、**玫瑰形花冠**（開花・成年）、**黃金角葉序種子盤**（結籽・老年）。形的邊緣要微微抖動（蛋彩筆觸），用位移濾鏡做，不要手繪亂抖。

```html
<filter id="tempera" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="7" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G"/>
</filter>
<line x1="120" y1="14" x2="120" y2="314" stroke="#3A2B2C" stroke-width="1.1"/>
```
```js
// 黃金角種子盤：第 i 粒在半徑 R√(i/N)、角度 i×137.508°
const GA=Math.PI*(3-Math.sqrt(5));
for(let i=0;i<N;i++){const r=R*Math.sqrt((i+.5)/N),a=i*GA; dot(cx+Math.cos(a)*r, cy+Math.sin(a)*r);}
// 阿基米德螺旋（蝸牛）：半徑隨角度線性增加，線寬 4–5px、圓頭
for(let i=0;i<=N;i++){const t=i/N,a=dir*t*turns*2*Math.PI; lineTo(cx+Math.cos(a)*r*t, cy+Math.sin(a)*r*t);}
// 魚鰾形葉：兩段二次曲線
const leaf=`M0 ${-h} Q${w} 0 0 ${h} Q${-w} 0 0 ${-h}Z`;
```

### ③ 色彩是符號，不是配色：藍黃交會處必須是綠

顏色有固定意思（本站把它翻成種子袋的說明：藍＝要多水、黃＝要大日、綠＝兩者都一點、粉＝會開花、褐＝要等很久）。**藍與黃相疊的地方一律塗綠，不准用透明度混出髒色**。作法是用 clipPath 取交集，填上獨立的綠：

```html
<clipPath id="u"><circle cx="106" cy="58" r="24"/></clipPath>
<circle cx="106" cy="58" r="24" fill="#2D4C9C"/>   <!-- 藍 -->
<circle cx="134" cy="58" r="24" fill="#EFC03A"/>   <!-- 黃 -->
<circle cx="134" cy="58" r="24" fill="#5A9550" clip-path="url(#u)"/>  <!-- 交集＝綠 -->
```
四瓣輪（〈青年〉No.3 的圓盤）：藍黃交替四瓣、白芯、綠點。

### ④ 漂浮的草寫字，寫在空處、不框

字母與短詞以 Cormorant Garamond Italic 寫在形與形之間，**沒有底框、沒有底色、沒有對齊網格**，沿著看不見的螺旋慢慢漂。本站用臺語白話字（puh、gê、hio̍h、hue、tsí＝發、芽、葉、花、籽）取代她的瑞典文與字母，作用相同：字是形的一部分。

```css
.letters{position:absolute;left:0;top:0;width:240px;height:328px;transform-origin:0 0;transform:scale(var(--s));pointer-events:none}
.letters span{position:absolute;font:italic 500 15px "Cormorant Garamond",serif;
  offset-path:path("M150 120 L156 131 …");offset-rotate:auto;animation:drift 48s linear infinite}
@keyframes drift{from{offset-distance:0%}to{offset-distance:100%}}
```

### ⑤ 編號系列：No.1–No.4、羅馬數字、階段名

每一幅都有編號與階段名（No.1 發芽・幼年），條列用羅馬數字 I–IV（`counter(r,upper-roman)`），系列看起來像展場說明牌，而不是行銷卡片。

```css
.rules{counter-reset:r;list-style:none}
.rules li{counter-increment:r;display:grid;grid-template-columns:30px 1fr}
.rules li::before{content:counter(r,upper-roman);font:italic 500 19px "Cormorant Garamond",serif;color:#2D4C9C}
```

## 色彩系統

| 色 | hex | 用途 | 比例 |
|---|---|---|---|
| 紙 | `#F2E8D5` | 頁面底、空圖版 | 約 34% |
| 天青（幼年） | `#A7C7D7` | No.1 底 | 約 12% |
| 鮭橘（青年） | `#EC9B74` | No.2 底、色鍵大圓章 | 約 12% |
| 紫丁香（成年） | `#C6A9CF` | No.3 底、原子盒 | 約 12% |
| 赭（老年） | `#D9B77A` | No.4 底 | 約 10% |
| 群青藍 | `#2D4C9C` | 符號：水／女性半邊、標題羅馬字 | 約 5% |
| 蛋黃 | `#EFC03A` | 符號：日／男性半邊 | 約 4% |
| 綠 | `#5A9550` | 只出現在「藍黃交會」與葉 | 約 4% |
| 粉 | `#E6A5A6` | 花、愛 | 約 3% |
| 白 | `#FAF5EA` | 花芯、卡片、說明牌 | 約 2% |
| 褐墨 | `#3A2B2C` | 中軸線、字、細框 | 約 2% |

規則：四個階段色只當「地」，不當字色；藍黃粉綠只當「形」；墨只用在線與字。**不准有第十二色、不准漸層、不准陰影、不准半透明混色**（顆粒濾鏡除外）。

## 字體系統

- **LXGW WenKai TC**（霞鶩文楷 TC，Google Fonts）：全部中文。手寫楷的溫度接近她的筆記本，比黑體更像「寫上去的字」。400 內文、700 標題。
- **Cormorant Garamond Italic 500**（Google Fonts）：漂浮字、羅馬數字、No. 編號、外文副題。
- 字級：H1 38–40px／H2 32px／內文 17px（行高 1.75）／說明牌 13px。手機 H1 30px、H2 26px、內文 16px。
- 副題一律是一行義大利體外文（本站用瑞典文小字：färgnyckel、fyra åldrar），顏色群青。

## 版面與網格

- **首屏＝並排的四幅**，邊對邊、gap 14px，寬度依視窗高推算：`max-width:calc((100vh - 176px)*0.7317*4 + 98px)`，保證四幅一次看完、比例不被裁。
- 圖版下方一條說明牌（左 No.＋名、右階段＋白話字），再下面才是店名 H1 與一句話——H1 是說明牌，不是 hero 標語。
- 內頁：左側讓出 260px 給固定的色鍵導覽（桌機），內容欄 ≤1180px。
- 零旋轉；所有不對稱來自「左右交替」而不是傾斜。留白規則：形與形之間至少留出一個漂浮字的空間。
- ≤860px 四幅改 2×2，導覽改底部橫條；≤560px 卡片兩欄。

## 元件配方

- **導覽 notebook-key nav（筆記色鍵）**：固定左下 214px 白卡、1.5px 墨框；表頭一行義大利體「鍵 · Nyckel」；三列「符號＋頁名」，符號為藍黃對合圓、螺旋、四瓣花，現用頁的符號中心填綠（`.f{fill:#5A9550}`）；hover 符號 −30° 轉並放大 1.1（`cubic-bezier(.3,1.5,.5,1)`）；底下一行營業時間與即時開店狀態。≤860px 落成底部橫條。
- **按鈕**：墨底白字、零圓角、左側一個藍黃對合小圖示；hover 變群青。次要按鈕＝1.5px 墨框透明底。
- **卡片**：沒有卡片框；一張圖版＋一條說明牌就是卡片。
- **表單**：選種按鈕＝白底墨框、左邊是色碼圓餅圖示（按色碼切扇形）＋白色小螺旋；按下＝反白並轉 90°。
- **footer**：1.5px 墨線上方三欄（店、營業、說明），不放社群圖示。

## 動效規則

| 類型 | 本站自製實作 | 觸發 | duration／easing | reduced-motion |
|---|---|---|---|---|
| ambient 環境 | 漂浮字沿螺旋 `offset-path` 慢漂 | 載入即開始 | 38–68s、linear、infinite、負 delay 錯開 | 停在各自的 `--od` 位置 |
| input 輸入 | 游標靠近：花冠／種子盤／四瓣輪朝游標轉頭並放大 9% | pointermove（rAF，<16ms 反應，lerp .35） | 連續 | 不轉，改為靠近的形加虛線框 |
| transition 轉場 | 四色畫布垂幕：天青、鮭橘、紫丁香、赭四條 `clip-path` 由上垂下蓋頁，下一頁再收上去 | 站內連結 | 420ms 落、500ms 收、每條錯開 60ms、`cubic-bezier(.6,0,.4,1)` | 直接換頁、不出現垂幕 |
| signature 簽名 | **藍黃對合**：No.1 頂端的藍圓與黃圓從分開滑到重疊，交集即時被 clipPath 填成綠，綠裡再按黃金角一粒一粒長出 34 粒種子 | 首頁載入；配盆時組合第一次「合得攏」 | 1.5s 三次緩入緩出＋1.1s 長籽 | 直接停在最終狀態（已合、籽已滿） |

自我限制：本站**不用淡入、不用捲動揭示、不用視差**，所有出場都是「長出來」或「垂下來」。

### motion-library 元件（1.97.0 @f1583cac5）

| 頁 | ID | 名稱 | 參數 | 角色 | 承載什麼／為什麼適合 |
|---|---|---|---|---|---|
| index | BG-B-29 | Kaleidoscope | colors 藍 #2D4C9C／黃 #EFC03A／鮭橘 #EC9B74、duration 16、density .8、intensity .6、seed 1907、1:1，裁成正圓章 | ambient | 色鍵旁的萬花筒圓章：十六扇鏡像對稱的平塗色片＝她的放射對稱花冠；元件零陰影零漸層、只有平塗，不破壞特徵① |
| index | TXT-B-33 | Text Spiral | text「發穎 Puh-ínn」、藍／黃／紙 #F2E8D5、duration 2.6、loop:false、16:9 | transition（一次性） | 字從螺旋外圈捲進中心落定＝蝸牛螺旋（特徵②）；紙底→字為近黑 |
| pao | BG-A-29 | Topo Lines | 赭 #D9B77A／綠 #5A9550／墨 #3A2B2C、duration 14、density .7、16:9，裁成長盆土條 | ambient | 長盆裡的土：兩組同心等高線慢慢起伏＝她〈原初混沌〉裡的同心波；純線條、無陰影 |
| pao | TXT-B-07 | Text Kaleido | text「包好了」、藍／黃／紙、duration 1.8、loop:false | transition（一次性） | 包起來時字以六重鏡像旋轉合一＝左右對稱的生長（特徵②）；純字形、無發光 |
| tiam | SHP-24 | Particle Orbit | 藍／黃／紫丁香 #C6A9CF、duration 9、intensity .7、seed 1917、1:1 | ambient | 「一包要怎麼讀」旁的原子盒：24 粒在橢圓軌道上轉＝她 1917 年〈原子系列〉的軌道圖；只有平塗圓點與淡格 |

掛載規則：等 `document.fonts.ready`、離屏 `destroy()`、一次性文字 `loop:false` 只播一次、canvas `aria-hidden`、原 HTML 標題留在 `.ml-fb`；reduced-motion 背景 `seek(.35)`、文字 `seek(1)`。開發 Prompt 出處：`MotionLib.prompt(id)`。同一畫面同時運轉 ≤2 個。

## 插畫與圖像風格

全站零點陣圖。所有圖像都是同一支生成器 `PI.panel(stage, seeds)` 輸出的 inline SVG：中軸線＋四種母題（螺旋、vesica、花冠、葉序）＋對合圓＋四瓣輪＋小圓點鏈＋角落小方塊，整組套 `#tempera` 位移濾鏡與 `#grain` 顆粒。建置期在 node 裡用同一支生成器預先畫好（無 JS 也看得到），瀏覽器端再加漂浮字與游標。花冠瓣數＝那種花的真實概略瓣數（波斯菊 8、百日草 12、向日葵 13），種子盤點數由天數決定。

## Logo 與 Favicon 設計指南

- Logo：左邊一塊紫丁香小圖版（240:328 縮小），中軸線上一組藍黃對合圓（交集綠）＋白色螺旋；右邊 LXGW WenKai TC 700「發穎種子行」，下排 Cormorant Italic「Puh-ínn · since 1964」群青。
- Favicon：32×32 紫丁香方底、藍黃兩圓、交集綠。inline SVG data URI。

## Do & Don't

**Do**：四幅一組並排；每一幅一個階段色地；從中軸長出；藍黃交會塗綠；字漂在空處；編號用 No. 與羅馬數字；文案講「長成什麼樣子」。

**Don't**：
- 不准紫藍漸層、不准任何漸層與柔和陰影（她是平塗的）。
- 不准把圖版做成圓角卡片、不准置中三卡片、不准 emoji icon。
- 不准用透明度疊出藍黃混色——交集必須是乾淨的綠。
- 不准讓字有底框或對齊網格；不准大寫無襯線宣傳字。
- 不准把系列拆散成單張 hero 大圖；也不准用 EST. 19xx 徽章、Lorem ipsum、「在快節奏的世界裡」這類句子。
- 不准用霓虹、發光、玻璃擬態或 3D 透視——她的空間是平的。

## 頁面骨架範例

```html
<div class="wipe" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<nav class="key" aria-label="主要導覽">
  <div class="kt"><span>鍵 · Nyckel</span><span>No.1–4</span></div>
  <a href="index.html" aria-current="page"><svg viewBox="0 0 28 28"><circle cx="10" cy="14" r="8" fill="#2D4C9C"/><circle cx="18" cy="14" r="8" fill="#EFC03A"/><path class="f" d="M14 7.4a8 8 0 0 1 0 13.2a8 8 0 0 1 0-13.2Z" stroke="#3A2B2C"/></svg>首頁</a>
</nav>
<section class="hang" aria-label="四幅">
  <figure><div class="kl-wrap"><!-- PI.panel(0, ids) --></div><figcaption class="cap"><b>No.1 發芽</b><span>幼年 · puh-gê</span></figcaption></figure>
  <figure><div class="kl-wrap"><!-- PI.panel(1, ids) --></div><figcaption class="cap"><b>No.2 長葉</b><span>青年</span></figcaption></figure>
  <figure><div class="kl-wrap"><!-- PI.panel(2, ids) --></div><figcaption class="cap"><b>No.3 開花</b><span>成年</span></figcaption></figure>
  <figure><div class="kl-wrap"><!-- PI.panel(3, ids) --></div><figcaption class="cap"><b>No.4 結籽</b><span>老年</span></figcaption></figure>
</section>
<div class="label"><h1>品牌名<span class="rom">Latin</span></h1><p>一句說明。</p></div>
```

## 技術實作與相容性

### 1. SVG 濾鏡 feTurbulence＋feDisplacementMap（A 渲染層）
- **承載**：特徵①的蛋彩紙紋顆粒、特徵②的筆觸抖邊。
- **支援**：caniuse／MDN 資料顯示 feDisplacementMap 在 Chrome、Edge、Firefox 3+、Safari 6+ 皆支援；Mozilla bug 1883933 指出 Firefox 的 feDisplacementMap 未 GPU 加速。查證：caniuse.com/mdn-svg_elements_fedisplacementmap、developer.mozilla.org SVGFEDisplacementMapElement。
- **Fallback**：濾鏡定義寫在 HTML（不靠 JS 插入），避免 `url(#id)` 找不到時元素不顯示；不支援時只是邊緣不抖、沒有顆粒，形與色完整。
- **效能**：每幅只有一個濾鏡群組；游標只更新被指到的那一幅（Firefox 上旋轉時重算位移，實測可接受，但不要對超過 4 幅同時做輸入動效）。

### 2. CSS Motion Path：offset-path: path()＋offset-distance（B 動效層）
- **承載**：特徵④漂浮字沿螺旋漂。
- **支援**：MDN 標示 offset-path 為 Baseline「Widely available」，自 2022 年 3 月起各主要瀏覽器皆可用；`ray()` 與 `<basic-shape>` 的 Firefox 支援自 122 起（caniuse mdn-css_properties_offset-path_basic_shape、Bugzilla 1598151）。本站只用 `path()`。
- **Fallback**：不支援 offset-path 時字停在左上角原點附近——因此字層 `pointer-events:none`、`aria-hidden`，資訊零損失；reduced-motion 停在各自的 `--od`。
- **座標**：path() 的座標是 CSS px，所以字層固定 240×328、以 `transform:scale(--s)` 跟圖版等比縮放（ResizeObserver 更新 `--s`）。

### 3. 程序化圖樣生成：黃金角葉序＋阿基米德螺旋＋決定性亂數（E 資料與生成層）
- **承載**：特徵②四種母題、簽名動效的長籽、〈配一包〉四幅的即時生成。
- **作法**：Vogel 模型 `r=R√(i/N)、θ=i×137.508°`；xorshift32＋FNV-1a 讓同一組種子永遠畫出同一幅（可分享 `#m=`）。同一支生成器在建置期（node）與瀏覽器共用。
- **效能**：一幅最多 320 粒＋約 40 個形，字串生成 <2ms；三頁單檔 77–131KB（含 motion-library 子集約 40KB／頁），皆 <350KB。

### motion-library 子集的瘦身
元件庫 1.97.0 的核心經 `tools/ml-embed.js` 抽出後仍約 676KB（新的 UI／INT／角色／metadata 表都在核心裡）。本站用 `tools/ml-prune.js`（本站新增）以括號配對剪掉未用元件、ADDED／REVISED metadata 與 UI／IN／CH 區塊，再包一層函式交給 terser 移除未引用的輔助函式：每頁子集約 40KB，`tools/ml-smoke.js` 三頁皆 `smoke ok`。
