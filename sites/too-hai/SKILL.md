---
name: bayeux-laid-couched-frieze
description: Bayeux Tapestry style — unbleached linen ground, eight vegetable-dyed wool colours in laid-and-couched fills with stem-stitch outlines, a three-register frieze read left to right with beast-filled borders and stitched Latin HIC tituli.
---

# 貝葉掛毯・鋪線釘線毛線橫幅 Bayeux Tapestry — Laid-and-Couched Wool Frieze

## 設計哲學

貝葉掛毯（Bayeux Tapestry）其實不是織的，是**繡**的：十一世紀（一般認為 1070 年代、英格蘭製，多數學者推定由巴約主教 Odo 委託），在九片未漂白亞麻布接成的長條上，用植物染的毛線繡出 1066 年諾曼征服前後的故事。現存約 68.38 公尺長、約 50 公分高，結尾已經佚失。毛線只有七到十種顏色（文獻說法不一），技法只有兩種：**輪廓與字用莖繡（stem／outline stitch）**，**大面積用鋪線釘線（laid and couched work，後世也叫 Bayeux stitch）**——先把長長的線平行鋪滿一塊形，再橫著拉線、用小針把它們釘在布上。

它長成這樣，是因為材料與工時：
- 毛線貴、亞麻便宜，所以**地不繡**，天空、遠景、陰影一律不存在，留著布。
- 鋪線釘線讓長線浮在布面、只在邊緣與釘線處穿布，最省線，所以**每一塊顏色都是平的**、只能看見線的方向與釘線的格子。
- 一條布要讓一群人站著從左走到右看完，所以是**連續的橫向敘事**，場景用樹隔開，上方繡拉丁文 *HIC …*（「這裡，……」）告訴你現在發生什麼。
- 顏色不照現實，只照「哪一支線還有」：馬腿可以一藍一綠。

本規格書把這套限制翻成網頁：**布是底、線是像素、針序是動畫。** 讀者能直接重現的不是「中世紀感」，而是一條能被一針一針繡出來的橫幅。

## 本風格的 5 個不可省略特徵

### ① 未漂白亞麻地，大面積不繡
整頁的底就是亞麻平紋：米褐、經緯粗細不勻、**零漸層、零陰影、零透視、零天空**。圖只佔布面的一部分，其餘就是布。拿掉亞麻、換成白底或漸層天空，它就變成一般扁平插畫。

```css
:root{--linen:#E7DCC2;
 --weave:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='6' height='6'%3E%3Crect width='6' height='6' fill='%23E7DCC2'/%3E%3Crect width='3' height='3' fill='%23DFD3B6'/%3E%3Crect x='3' y='3' width='3' height='3' fill='%23E2D7BC'/%3E%3C/svg%3E");}
body{background:var(--linen) var(--weave)}
```
Canvas 版（48px 平紋磚，經緯各自 ±4% 粗細）：
```js
for(y..)for(x..){const over=((x>>1)+(y>>1))&1, v=over?row[y]:col[x]; px=linen*v;}  // 見 TH.linen()
```

### ② 植物染毛線八色，顏色不照現實
茜草紅褐、木犀草黃、菘藍深藍與藍綠、橄欖綠、灰綠，加一支藍黑做輪廓。同一色的深淺**只能是「另一支線」**（亮 1.05／暗 0.93、釘線 0.74），不是漸層。人的兩條腿可以不同色，羊可以是綠的。

```css
--red:#A4472D;   /* 茜草 madder */      --ochre:#C99B3B; /* 木犀草 weld */
--blue:#2F3C5E;  /* 菘藍深 woad */      --teal:#3D6B67;  /* 菘藍＋木犀草 */
--olive:#5E6B3C; --sage:#8E9762;        --ink:#262A38;   /* 輪廓藍黑 */
```

### ③ 鋪線釘線＋莖繡，臉不填色
面：平行長線鋪滿（線寬 ≈ 間距 ×1.12，彼此相貼）→ 垂直方向每 7–9 單位一條釘線，釘線上有小針（虛線）。輪廓、字、細物：莖繡——每針長 ≈ 線寬 ×1.9、前進半針、兩端往法線兩側偏，形成繩紋。**臉與手只有輪廓，不填色**（布色就是皮膚）。

```js
// 鋪線：多邊形在 ang 方向做掃描線，成對交點就是一條線
hatch(poly, ang, 2.3).forEach(s=>stitch(s, threadColor, 2.6));
// 釘線：同一塊形在 ang+90° 再掃一次，間距 7.5，深 0.74 色、虛線 [0.9, 2.1]
hatch(poly, ang+Math.PI/2, 7.5).forEach(s=>stitch(s, shade(col,.74), .85, dash));
// 莖繡：沿折線每半針取點，第 i 點到第 i+2 點是一針，兩端各往法線偏 0.34w
```
CSS 版（只用硬邊條紋表示線，不准平滑漸層）：
```css
.laid{background:repeating-linear-gradient(90deg,var(--ochre) 0 2px,#B88D35 2px 3px)}
.laid::after{background:repeating-linear-gradient(0deg,transparent 0 9px,rgba(38,42,56,.55) 9px 10px)}
```

### ④ 三段式橫幅：上下邊框＋中央連續敘事，由左往右讀
高 300 的布單位：上邊框 0–46、敘事 46–254、下邊框 254–300。邊框被斜線切成小格、格裡是成對的鳥、魚、葉；**敘事可以侵入邊框**（海上的段落，下邊框整段變成浪與魚）。場景之間用交纏枝葉的樹隔開，不用格線、不用卡片。網頁上就是一條橫向捲動的布，不切成三張卡。

```html
<div class="frieze" tabindex="0" role="region" aria-roledescription="橫幅刺繡">
  <div class="track"><canvas data-i="0"></canvas><canvas data-i="1"></canvas>…</div>
</div>
<style>.frieze{overflow-x:auto;border-block:3px solid var(--ink)}.track{display:flex;width:max-content;height:100%}</style>
```

### ⑤ 拉丁大寫題詞 HIC … ET …
敘事頂端以莖繡繡一行不規則羅馬大寫：**V 代 U**、詞間用 `·`、羅馬數字紀年（MCMLXXII）。它和圖混排，可以被船桅擋住一半，但**不能變成 HTML 標題列**。中文說明放在布外（gloss）。

```js
TH.capOps('HIC SVI·BOK FECIT NAVEM · MCMLXXII', 18, 78, 19, P.ink, w-40)
// 字型光柵成遮罩 → 沿 72° 斜行取樣 → 落在字內的每段就是一針
```

## 色彩系統

| 色 | hex | 用途 | 比例 |
|---|---|---|---|
| 亞麻 linen | `#E7DCC2` | 布底、頁面底、表單底 | ≈ 62% |
| 亞麻深 linen2 | `#D7C8A4` | 捲軸槽、平紋暗格 | 3% |
| 茜草紅褐 | `#A4472D` | 衣、船帶、按鈕 hover、強調字 | 9% |
| 木犀草黃 | `#C99B3B` | 衣、帆、現用頁鋪線 | 8% |
| 菘藍深藍 | `#2F3C5E` | 船首尾柱、按鈕、海 | 6% |
| 藍綠 | `#3D6B67` | 海、樹、小標 | 5% |
| 橄欖綠／灰綠 | `#5E6B3C`／`#8E9762` | 地面、樹葉、島 | 4% |
| 藍黑 ink | `#262A38` | 輪廓、字、邊框線 | 3% |

規則：零漸層、零陰影、零透明疊色（畫稿線除外：38% ink）；同色深淺只能是另一支線（0.93／1.05／0.74）。

## 字體系統

- **Cinzel 700**（Google Fonts）：只給 canvas 光柵成繡字與小標，羅馬大寫。12–19 單位，letter-spacing .06–.22em。
- **Noto Serif TC 500／900**：中文正文與標題。正文 17px／1.75；H1 clamp(40px,6vw,74px)／900；H2 28–42px。
- **Alegreya**：拉丁長句、斜體註（人文主義手抄本骨架，配 Cinzel）。
- 數字一律 tabular-nums；不使用 mono 字體。

## 版面與網格

- 整頁是「布」：上方 64px 導覽即**上邊框**，頁尾即**下邊框**；中間的內容區最大 1180px、左右 28px（≤560px 16px）。
- 首屏就是橫幅：高 clamp(250px,56vh,430px)、滿版寬、上下 3px 藍黑框線；橫幅下方一列 gloss（拉丁＋中文＋格號 I/VI＋上下格按鈕）。
- 非對稱兩欄（1.25fr／1fr、1fr／1.3fr），區塊之間用「三色線帶」`border-image:repeating-linear-gradient(90deg,紅 0 8px,黃 8px 16px,藍綠 16px 24px) 6` 分開——那是繡線的色序，不是裝飾漸層。
- 不旋轉、不傾斜（唯一的斜是邊框斜線 −28°～64°）；不使用圓角。

## 元件配方

- **導覽（border-compartment-nav）**：sticky 上邊框，3px 上下框線＋第二條外框線；每個連結是一格，左側一條 skewX(−28°) 的虛線斜條；現用頁那格以鋪線條紋填滿並加釘線。≤560px 三格等分、隱藏電話。
- **按鈕**：藍黑實底＋內縮 6px 的黃色虛線 outline（running stitch）；hover 換茜草紅；ghost 版透明底藍黑虛線。
- **表單**：亞麻底、只有 3px 底線；focus 是紅色虛線 outline。
- **表格**：表頭 3px 實線，列間 2px 虛線（針腳），hover 列鋪上半透明灰綠細條。
- **放大鏡**：150px 圓、3px 紅色虛線框、零陰影，內容是 canvas 2.4 倍取樣（看得到每一針）。
- **footer**：3px 上框線＋一條 motion-library 邊框圖樣帶＋三欄資訊。

## 動效規則

四種動效各自都有本站自製的實作：

| 類 | 實作 | 觸發 | 時間／曲線 | reduced-motion |
|---|---|---|---|---|
| signature 工序繡出 | 每一格依真實工序：畫稿（38% ink 細線）500ms → 鋪線 1100ms → 釘線 600ms → 莖繡＋字 1000ms，逐段追加、不清畫布；第六格後段只繡到畫稿 | 該格 30% 進入橫幅視窗（IntersectionObserver，root＝橫幅） | 線性（針數 ∝ 時間） | 一次畫完 |
| ambient 垂線晃動 | 未完成處那根針與紅線 rotate(−4°↔5°) | 持續 | 5.5s ease-in-out | 停止，針與線仍在 |
| ambient 船身起伏 | 裝船遊戲船身 ±0.6° 正弦 | 持續 | 週期 5.7s | 0 |
| input 放大鏡 | 游標下 2.4 倍取樣當格畫布 | pointermove | 即時（<16ms） | 照常（使用者驅動） |
| input 配重 | 每放一件，船身以彈簧（k=40、c=7）趨向 torque×0.9° | click／Enter | 約 600ms 阻尼 | 直接到位 |
| transition 捲布 | 換頁：一捲亞麻從右邊 clip-path inset 推進蓋住，下一頁再往右收走 | 站內連結 click | 420ms／520ms cubic-bezier(.6,0,.2,1) | 不播放，直接換頁 |

自我限制：不用淡入、不用視差、不用 hover 浮起陰影。

### motion-library 元件表（v1.96.0 @237a98fd2）

| ID | 名稱 | 頁 | 參數 | 類 | 承載什麼／為什麼適合 |
|---|---|---|---|---|---|
| BG-A-17 | Flow Lines | index〈今天的海〉 | primary `#3D6B67` secondary `#2F3C5E` bg `#E7DCC2`・duration 9・density 1.3・seed 1972・16:9 裁成 150px | ambient | 圓頭 2px 短線沿流場前進——就是一段段莖繡；平面無陰影 |
| BG-B-15 | Truchet Tiles | 三頁 footer 下邊框 | primary `#C99B3B` secondary `#A4472D`・duration 10・density 1.6・intensity .8・seed 66 | ambient | 粗平頭四分之一圓弧＝邊框的交纏紋帶；只有 stroke，零漸層 |
| BG-A-29 | Topo Lines | ban〈南海等深線〉 | primary `#3D6B67` secondary `#A4472D`・duration 12・density .75・seed 7・4:5 | ambient | 等深線＝島外的海用藍綠莖繡一圈圈繞；每五條一條紅，像換線 |
| TXT-B-31 | Roller Path | ban 標題「船班與價目」 | primary `#A4472D` secondary `#3D6B67`・duration 1.8・loop false・once・seed 4 | transition | 字沿起伏的浪滾進來停定——船班表的標題坐船進港；亮底得近黑字 |
| BG-B-13 | Isometric Grid | tsai 訂票單 | primary `#C99B3B` secondary `#5E6B3C`・duration 8・density 1.1・seed 12・4:5 | ambient | 菱格＝釘線拉出來的格子，亮起的格像剛釘上的那幾針 |

取得：`MotionLib.prompt(id)`；嵌入：`tools/ml-embed.js` 抽子集 → 清空 hint／revisedNote 等 metadata 字串 → terser 壓縮（146KB）→ `tools/ml-smoke.js` smoke ok；掛載走 `TH.ml`（等字型、離屏 destroy、once、reduced-motion 背景 seek(.35)／文字 seek(1)）。元件不擔任 signature。

## 插畫與圖像風格

全站零點陣圖。所有圖像由同一支刺繡光柵器即時繡出：
- **人**：側身、頭是莖繡圓圈＋鋪線頭髮帽、臉不填；梯形長衣（直向鋪線）、兩條腿各一色、手臂是 4 單位粗的莖繡。身高 ≈ 敘事區 55%，比房子大。
- **船**：三條橫帶（紅／黃／藍綠）的船身、高翹的首尾柱、首柱上一顆紅圈龍目、船舷一排圓（浮球，取代貝葉的盾）、條紋帆。
- **動物**：羊、魚、鳥都是幾塊多邊形＋莖繡腿；顏色不照現實。
- **樹**：兩根莖繡樹幹＋兩條交纏的 S 形枝＋菱形葉，當場景分隔。
- **未完成**：只有畫稿（38% ink 0.7 單位細線）。
禁止：漸層、陰影、透視、照片、寫實比例。

## Logo 與 Favicon 設計指南

Logo：120×120 亞麻方塊，上下兩條虛線（莖繡）框與斜線格，中間一艘三色帶船身、四片紅黃相間條紋帆、首柱紅圈龍目；全部用 `stroke-dasharray` 表示針腳，零漸層。Favicon：32×32 簡化版（帆兩片、船身兩帶）、inline SVG data URI。字標「渡海社／TŌO-HÁI SIĀ」放在導覽第一格，不疊在 logo 上。

## Do & Don't

**Do**：讓布空著／一格一個事件／題詞放在圖上方／讓敘事侵入邊框／顏色不照現實／動畫照工序。
**Don't**：紫藍漸層、置中大標＋兩按鈕＋三卡片、emoji icon、圓角陰影卡、Lorem ipsum、EST. 徽章、天空漸層、立體陰影、把題詞做成 HTML 標題列、把橫幅切成三張卡、用 mono 字體、用量表。

## 頁面骨架範例

```html
<header class="bnav"><span class="logo">…</span><nav><a aria-current="page">渡海日誌</a>…</nav></header>
<section>
  <div class="frieze" id="frieze" tabindex="0"><div class="track" id="track"></div><div class="loupe"><canvas></canvas></div></div>
  <div class="glossrow"><button>‹</button><div><p class="lat">HIC …</p><p aria-live="polite">中文說明</p></div><button>›</button></div>
  <ol class="toc"><li><a data-i="0">I 1972 造船</a></li>…</ol>
</section>
<script>
const S=TH.scenes();                         // [{w, ops, lat, zh}]
S.forEach((sc,i)=>{ const C=TH.compile(sc.ops,101+i);       // 四段針序
  new IntersectionObserver(e=>{ if(e[0].isIntersecting) TH.render(canvas[i],C,scale,{speed:sc.w/520}); },{root:frieze,threshold:.3}).observe(canvas[i]); });
</script>
```
ops 格式：`{k:'fill',pts,col,ang,sp,cs,line,lw,nocouch}`（鋪線＋釘線＋輪廓）、`{k:'stem',pts,col,w,closed}`（莖繡）、`{k:'text',str,x,y,size,col,align,font}`（繡字）。

## 技術實作與相容性

| 技術 | 承載 | 支援現況與查證來源 | fallback |
|---|---|---|---|
| **Canvas 2D 自寫刺繡光柵器**（A 渲染層） | 特徵 ①②③⑤、signature、全部插圖：多邊形掃描線求交＝鋪線、旋轉 90° 再掃＝釘線、折線半針取樣＝莖繡、`getImageData` 字形遮罩斜行取樣＝繡字；`createPattern` 亞麻平紋 | `CanvasRenderingContext2D` 全部 API（`setLineDash`、`createPattern`、`getImageData`）MDN 標示 Baseline Widely available | 無 canvas／無 JS：`<noscript>` 隱藏橫幅，目次 `<ol class="toc">` 與 gloss 列出六格全部文字；表格、表單皆為 HTML |
| **題詞文法生成**（E 資料與生成層「Markov／文法生成文案」） | 特徵 ⑤ 與 func 結果：`HIC + 船長 + 動詞(PORTAT/VEHIT/DVCIT 由 FNV-1a 選) + 貨物受格清單 + 目的地 + 穩度子句 + 留港子句`，同步生成中文 gloss；同一船（#c=）永遠同一句 | 純 JS | — |
| **IntersectionObserver（root＝橫向捲動容器）**（D 輸入與感測層「IntersectionObserver 敘事觸發」） | 橫幅每一格捲進來 30% 才開始繡；motion-library 離屏 destroy | MDN：`root` 可為目標的祖先捲動容器；`IntersectionObserver.root` Baseline Widely available（2019-03 起） | 不支援時一次全部繡出、元件直接掛載 |

查證來源：MDN〈Intersection Observer API〉、〈IntersectionObserver: root property〉；MDN〈CanvasRenderingContext2D〉。

效能實測（node + @napi-rs/canvas，同一支引擎）：六格 52,000 針編譯＋一次畫完 186ms（建置機），單格約 30ms，動畫中每幀只追加新針、不重畫；裝船遊戲每幀只 drawImage 預繡好的精靈圖（船 1 張、貨 8 張），60fps 無壓力。頁面大小：index 約 200KB、ban 約 190KB、tsai 約 195KB（含 146KB motion-library 子集）≤350KB。同一畫面同時運轉的元件 ≤2。
