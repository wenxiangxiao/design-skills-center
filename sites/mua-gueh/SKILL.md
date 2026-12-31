---
name: suzani-strip-sewn-moon-field
description: Uzbek suzani embroidery as a web style — rows of madder-red moon medallions (oy/palak) in couched basma fill with chain-stitch outlines on ivory cotton, the field cut into vertical strips embroidered by different hands and sewn back together with visible seams where motifs never quite line up.
---

# 蘇扎尼・分片月輪 Suzani — Strip-Sewn Moon Field

> 示範站：`sites/mua-gueh/`（滿月嫁妝行 MUÁ-GUE̍H・臺中嫁妝行）。型錄「在地與文化視覺」2026-12-31 新增條目，全館第 1 站。

## 設計哲學

Suzani（烏茲別克語／塔吉克語，源自波斯語 *sūzan*「針」）是中亞定居民族的大幅刺繡掛毯與床罩，十九世紀在布哈拉（Bukhara）、撒馬爾罕、沙赫里薩布茲（Shahrisabz）、努拉塔（Nurata）、塔什干（Tashkent）各成一系，傳統上是女孩的嫁妝：母親、祖母與親族女性從她出生起就開始繡，婚禮那天掛在新房、蓋在新床上。

它長成這個樣子，有三個製作上的原因，本風格的每一條規則都從這裡來：

1. **一張圖、好幾條布、好幾雙手。** 一位會畫底稿的長輩（文獻常稱 *kalamkash*，「執筆者」）先把整張圖畫在幾條窄布拼成的底上；布條拆開，分給家中兩三位以上的女性各自帶回去繡；繡完再縫回去。大都會藝術博物館對其館藏 suzani（21.114.3）的說明直接指出：接縫處常見的錯位、相鄰條帶的色差，正是這種做法的結果。**錯位不是瑕疵，是製程的指紋。**
2. **線比布貴，針法要省線又要蓋滿。** 大面積色塊用 *basma*——一種平鋪釘線（couched laid work）：絲線先在布面上來回平鋪成一大片，再用小針一排排橫向釘住，線幾乎不進布背，省線又有絲光；輪廓與細線用鏈繡（*yurma*，或以鉤針做的 tambour 鏈繡）。所以 suzani 的色塊有「一排排線＋一點點釘痕」的紋理，邊緣有一環扣一環的鏈紋。
3. **天然染料一缸一色。** 茜草（madder）紅、靛藍、石榴皮與飛燕草黃、胭脂蟲紅，每一缸都不一樣；不同的人用不同批的線，同一張圖的紅月亮會有深有淺。

塔什干的 *palak*（「天空」）把整片地鋪滿一排排紅色大圓——月亮、太陽、星辰；布哈拉與努拉塔則在象牙白棉布上留白，散佈花枝、石榴、鬱金香與「刀葉」，外框一條寬藤。本規格以 **palak 的月輪排陣＋努拉塔的象牙留白與寬邊藤** 為主體，並把「分片繡、縫合錯位」提升為版面語言。

**與相近條目的分界**：
- 朝鮮조각보（bok-bo）：碎布即興拼接、苧麻透光、只有矩形——這裡是**一張完整的圖被切開**，圖案連續、只是接不準。
- 拼布 Quilt：重複區塊、印花布、鋪棉縫線——這裡是刺繡、單一大構圖。
- 中亞 ikat（pak-hun）：經紗紮染、邊緣暈開——這裡是繡在布面上的線，邊緣是鏈繡。
- 墨西哥 68（tang-sim）、維秋爾毛線畫（phoo-suann）的回聲線：這裡沒有同心回聲帶，月輪是**實心大圓＋環＋花心**。
- 波斯細密畫、伊斯蘭幾何：這裡沒有金、沒有星芒鑲嵌格，構圖是手繪的有機圓。

## 本風格的 5 個不可省略特徵

### ① 月輪（oy／palak）：一排排實心紅大圓，環＋點圈＋八瓣花心

形狀語彙就是「大圓」：外緣 12 個淺淺的波瓣，往內一圈深紫環、一圈較深的紅、十顆小黃點、中間八瓣花（藍綠交替）與黃心。月輪必須大——直徑約為條寬的 1.1 倍，所以**每一顆都跨過接縫**。拿掉月輪，剩下的是普通花布。

```js
// 月輪外緣：12 波瓣、振幅 6.5%，每點再加手抖（每一條布自己的 seed）
function ring(cx,cy,r,n,amp,lobes,lamp,R){var p=[];for(var i=0;i<n;i++){var a=i/n*Math.PI*2,
 rr=r*(1+lamp*Math.cos(lobes*a))+(R()-.5)*amp;p.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr]);}return p;}
// 層次：ring(r,48,2,12,.065) 紅 → ring(.80r) 深紫 → ring(.71r) 深一階紅 → 10 顆 .055r 黃點 @ .56r → 8 瓣花 .33r → 黃心 .13r
```

### ② 茜草紅為主、象牙棉布為地，每一條布一個染缸

色彩規則：象牙棉布 `#EFE6D3` 留白約 40%；茜草紅約 22%，但**每一條布用不同的紅**（本站四缸 `#B0262C`／`#A5222F`／`#BA3329`／`#9E2433`），月輪跨過接縫時左右兩半紅得不一樣；深紫 `#4A2035`、靛 `#263A63`、黃 `#D79B2E`、葉綠 `#587A45` 只做環、花心、葉；石榴用淡茜 `#D9868A`。零漸層、零投影、零發光——色差只來自「缸」。

```css
:root{--cot:#EFE6D3;--mad:#B0262C;--aub:#4A2035;--ind:#263A63;--saf:#D79B2E;--leaf:#587A45;--pink:#D9868A;--ink:#2A1C19}
/* 每條布一缸：JS 依條序把 dye 傳進生成器，CSS 只負責標示 */
.strip:nth-child(1){--dye:#B0262C}.strip:nth-child(2){--dye:#A5222F}.strip:nth-child(3){--dye:#BA3329}.strip:nth-child(4){--dye:#9E2433}
```

### ③ 鏈繡字：字形填平鋪釘線、外緣一環扣一環

字體選擇：標題用 Noto Serif TC 900（筆畫夠粗才填得進線），**字身填 basma 紋理、外緣再走一道鏈繡**；內文用 LXGW WenKai TC（楷意，像畫底稿的人用筆寫的註記）；拉丁拼音用 EB Garamond 斜體。標題不准是平塗色字。

```html
<svg class="stitch-t" viewBox="0 0 540 124" role="img" aria-label="滿月嫁妝行">
 <text class="tf" x="4" y="104" font-size="104" textLength="530">滿月嫁妝行</text>
 <text class="to" x="4" y="104" font-size="104" textLength="530">滿月嫁妝行</text>
 <text class="th" x="4" y="104" font-size="104" textLength="530">滿月嫁妝行</text></svg>
<style>
.stitch-t text{font-family:"Noto Serif TC",serif;font-weight:900}
.stitch-t .tf{fill:url(#tb-mad)}                                   /* 平鋪釘線 */
.stitch-t .to{fill:none;stroke:#2A1C19;stroke-width:2.2;stroke-dasharray:3.6 1}   /* 鏈環 */
.stitch-t .th{fill:none;stroke:#F3EADB;stroke-width:.7;stroke-dasharray:1.2 3.4;stroke-dashoffset:-1.2;opacity:.6} /* 鏈環中空 */
</style>
```

### ④ 分片縫合：直條、可見縫線、圖案在縫上錯位

版面手法：構圖切成 4（–6）條等寬直條，條與條之間一道斜針縫線；**每一條各自上下錯位**（本站 0／+11／−7／+15 設計單位，約 0–1.5%），所以月輪與邊藤在縫上接不起來。錯位是固定的、永久的，不是動畫結束前的暫態。條帶頂端標「第幾片・誰繡」，底端標染缸號。內頁的表格也照做：每一列輕微錯位 1–3px。

```css
.field{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:auto auto auto}
.strip{display:grid;grid-row:1/-1;grid-template-rows:subgrid}          /* 四條共用同一組列線＝同一張底稿 */
.strip .cloth{position:relative;aspect-ratio:1/5}
.strip .cloth>svg{position:absolute;inset:0;width:100%;height:100%;transform:translateY(calc(var(--slip,0) * 1%))}
.strip+.strip .cloth::before{content:"";position:absolute;left:-2px;top:calc(var(--slip,0) * 1%);height:100%;width:4px;
 background:repeating-linear-gradient(170deg,transparent 0 5px,#2A1C19 5px 6.2px,transparent 6.2px 11px)}
```
```html
<!-- 每條布是同一張設計的一扇窗：viewBox 只開自己那一段 -->
<svg viewBox="200 0 200 1000" preserveAspectRatio="none">…整張設計…</svg>
```

### ⑤ 針法紋理與母題：平鋪釘線、寬邊藤、石榴／鬱金香／刀葉

裝飾母題：所有色塊都是 basma——平行的鋪線（亮一階）＋錯排的小釘針（暗一階），**每一塊依自己的角度鋪線**（0／45／90／135°），相鄰色塊因線向不同而有不同的絲光；輪廓一律鏈繡。外框一條寬邊：一條正弦藤沿四邊走，每個波腹一朵五瓣小花＋一片刀葉；地上散佈石榴（帶冠與籽）、三瓣鬱金香。

```svg
<pattern id="bm" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
 <rect width="5" height="5" fill="#B0262C"/>
 <path d="M0 1.2H5M0 3.7H5" stroke="#BE4A4F" stroke-width=".9"/>        <!-- 鋪線 -->
 <path d="M1.3 .5v1.4M3.8 3v1.4" stroke="#6D171B" stroke-width=".7"/>  <!-- 釘針 -->
</pattern>
<path class="ch" d="…"/><path class="chh" d="…"/>   <!-- 鏈繡：粗虛線＋細淺虛線錯位＝一環扣一環 -->
```
```css
.ch{fill:none;stroke:#2A1C19;stroke-width:2.7;stroke-dasharray:4.3 1.1;stroke-linecap:round}
.chh{fill:none;stroke:#F3EADB;stroke-width:.8;stroke-dasharray:1.5 3.9;stroke-dashoffset:-1.4;opacity:.55}
```

## 色彩系統

| 角色 | hex | 用途 | 比例 |
|---|---|---|---|
| 象牙棉布 | `#EFE6D3` | 地、留白、按鈕內框 | 40% |
| 棉布二 | `#E4D8BF` | 導覽欄、價目框底、條帶摺起時 | 10% |
| 茜草紅（四缸） | `#B0262C` `#A5222F` `#BA3329` `#9E2433`（＋`#B32A35` `#A82C27`） | 月輪、主按鈕、標題字身 | 22% |
| 深紫 | `#4A2035` | 月輪內環、石榴冠、hover | 8% |
| 靛 | `#263A63` | 花瓣、月相陰影、次標題 | 6% |
| 黃 | `#D79B2E` | 點圈、花心、focus | 5% |
| 葉綠 | `#587A45` | 藤、葉、鬱金香莖 | 5% |
| 淡茜 | `#D9868A` | 石榴 | 1% |
| 線黑 | `#2A1C19` | 鏈繡輪廓、正文 | 3% |

規則：紅永遠最大塊；不出現純白、純黑；藍綠只在花心與葉；任何漸層都只能是「圖樣」（重複的鋪線、縫線），不能是光影。

## 字體系統

- 標題：**Noto Serif TC 900**（Google Fonts）→ 鏈繡字（特徵③）。H1 104 設計單位（實際約 clamp 寬度 520px），H2 34–60px 直排，H3 22–28px。
- 內文：**LXGW WenKai TC 400／700**（Google Fonts），17px／1.75；導言 19px／1.85。
- 拉丁：**EB Garamond Italic 500**，只用在台羅與英文副名。
- 數字價格用 Noto Serif TC 900，不用等寬字。

## 版面與網格

- 首頁開場：左側整幅被面（4 條×1:5，寬 = min(100%, (100svh−96px)×0.8)），右側窄欄（≤520px）放鏈繡店名、導言、月相說明、兩顆按鈕、四格圖例。
- 一切大區塊用 3px 線黑實線分隔，內框 1.5px 虛線（像布邊的疏縫）。
- 非置中：故事段 5:7、直排 H2 靠右貼一道雙線；三欄說明各自上下錯 −8／0／+14px（縫合錯位的延伸）。
- 旋轉只允許 hover 的 −2°（被扯一下）；靜止版面不旋轉。
- 留白：區塊上下 30–40px；被面周邊不留外框，讓布直接頂到欄緣。

## 元件配方

- **導覽（vine-border-rail-nav）**：左側 92px 固定欄，底是重複的藤蔓 SVG（鏈繡莖＋葉＋小月輪）；三個連結為棉布小牌，各有一個鏈繡圖示＋直排頁名；現用頁反成線黑底、圖示月輪填紅。≤860px 落為底部 70px 橫條。
- **按鈕**：茜草紅平塗，內框 2px 棉布線、外 2px 虛線＝布邊包邊；`.alt` 為棉布底＋紅內框。無圓角、無陰影。
- **卡片／價目框**：3px 實線外框＋6px 內縮 1.5px 虛線；不用圓角卡片。
- **清單（嫁妝單）**：CSS Grid＋`subgrid`，每列共用欄線但輕微錯位；勾選鈕是一顆虛線圓，勾起時變成紅月輪＋黃心並轉 30°。
- **條帶標籤**：條頂「第幾片・誰繡」12px，條底「茜草缸・幾」11px。
- **Footer**：棉布二底、三欄；index 另有 BG-B-16 編織帶當布邊。

## 動效規則

| 種類 | 本站實作 | 觸發 | 時長／easing | reduced-motion |
|---|---|---|---|---|
| ambient | 每顆月輪的八瓣花心 150 秒自轉一圈；首頁中間那顆月輪覆上**今晚真實月相**（月齡由 2000-01-06 18:14 UTC 新月起算、朔望月 29.530588853 日），文字同步寫出月齡與名稱 | 時間 | linear 150s infinite | 花心不轉；月相照畫（資訊不變） |
| input | 游標停在哪一條布，那一條就被往反方向扯動（slip += (0.5−y)×3.2%），離開彈回；〈繡一片〉的鏈繡跟著指標即時下針（getCoalescedEvents 補點，筆壓變粗） | pointermove | 每幀追 25% | 扯動關閉；下針照常（使用者自己在動） |
| transition | 換頁：四條棉布錯時落下蓋住（420ms，延遲 0/90/30/140ms），下一頁四條錯位掀開（520ms，終點各差 3/9/1/6%） | 點內部連結 | cubic-bezier(.6,0,.25,1) | 直接換頁 |
| signature | **錯位縫合**：四條先各自散開（±7% 加交錯 ±6%），一根針沿每道縫由上往下走（每道 620ms），縫線隨針 `clip-path` 長出，條帶跟著落到它永遠對不齊的位置（ease-out cubic＋3 次衰減回彈 12%）；〈繡一片〉結束時同一段動畫把你那片縫進去 | 首屏進入視窗／繡完 | 4 道 × 620ms | 直接是縫好、錯位的終態 |

自我限制：不淡入、不滾動揭示、不發光、不用 stroke-dashoffset 描線動畫。

### motion-library 元件表（1.98.0 @969f12003）

| 頁 | ID | 名稱 | 參數 | 類型 | 承載什麼／為什麼適合 |
|---|---|---|---|---|---|
| index | TXT-B-43 | Embroidery Stitch Title | text「四手被面」、colors {primary #B0262C, secondary #263A63, bg #E4D8BF}、duration 6、loop false、seed 1966、16:9 | transition（一次性） | 繃框裡用緞面繡把「四手被面」繡出來，下方一道平針——直接示範「繡」這個動作，和被面的鏈繡／平鋪釘線並列成三種針法；bg 為亮棉布色，字色自動近黑 |
| index | BG-B-16 | Weave Grid | colors {primary #B0262C, secondary #D79B2E, bg #4A2035}、duration 9、density 1.4、intensity .8、seed 7 | ambient | footer 上 64px 的布邊：紅黃兩色經緯上下交織緩慢平移——棉布底本身的織紋，色票取茜草與黃 |
| kit | TXT-A-03 | Stamp In | text「嫁妝單」／十二版點齊時另一格「點齊」、colors {primary #B0262C, secondary #4A2035, bg #E4D8BF}、duration 2.4、loop false、seed 12 | transition（一次性） | 嫁妝行開單蓋紅章：首屏蓋「嫁妝單」，十二版全點時在合計欄蓋「點齊」；章面的雙框與茜草紅油墨合本站色票 |
| siu | TXT-B-36 | Ink Bleed | text「底稿」、colors {primary #263A63, secondary #B0262C, bg #EFE6D3}、duration 3.2、loop false、seed 21 | transition（一次性） | 畫底稿的人（kalamkash）落墨：藍墨在紙上暈開寫出「底稿」，正是你等一下要描的那種藍墨線 |

掛載一律經 `MGX.ml`（照 `sites/ka-to` 的 `KT.ml`）：`document.fonts.ready` 後才掛、IntersectionObserver 離屏 `destroy()`／回視窗重掛、一次性元件只播一次之後 `seek(1)`、canvas `aria-hidden`、容器保留 `.ml-fb` HTML 標題。元件出處：`MotionLib.prompt('TXT-B-43')` 等。子集以 `tools/ml-prune.js`（另加「ADDED 同群保號」：保留同群新增元件的登錄列，讓 TXT-B-43 的編號不位移）＋terser 產生，每頁只 inline 該頁元件：index 53KB／kit 45KB／siu 45KB；三份 `ml-smoke` 皆 smoke ok。

## 插畫與圖像風格

全站零點陣圖。圖像全部來自同一支 SVG 生成器（`MG.strip`，建置期 node 與瀏覽器共用）：輸入設計尺寸、條數、條序、染缸色、seed，輸出「這一條布」的 SVG——viewBox 只開自己那一段，形狀由每條自己的 xorshift 種子加手抖（±2 單位），所以同一顆月輪在左右兩條裡的輪廓本來就不完全一樣。basma 以 SVG `<pattern>`＋`patternTransform` 依色塊角度鋪線；鏈繡以兩道錯位虛線。〈繡一片〉的玩家線則是 canvas 上一顆顆線黑橢圓環（中空、上緣一道絲光），沿指標路徑每 6.6 單位一環。

## Logo 與 Favicon 設計指南

`assets/logo.svg`：一顆月輪（basma 紅、深紫環、四黃點、藍十字花心）被一道直縫線從中切開，右半往下錯 7 單位；縫線上有九道斜針。Favicon 為同一構想的簡化：兩個半圓錯位、兩顆黃心、一道縫線。Logo 不加字；需要字時另起一行鏈繡字。

## Do & Don't

**Do**
- 讓每顆月輪都跨過一道接縫，錯位才看得見。
- 每條布換一缸紅；標出誰繡、哪一缸。
- 色塊一律帶鋪線紋理，輪廓一律鏈繡。
- 留象牙棉布的白，讓寬邊藤圍住整幅。

**Don't**
- 不要把錯位做成動畫中途的暫態——終態就是歪的。
- 不要平塗色塊、不要漸層光影、不要發光或投影卡片。
- 不要把月輪縮成小點陣（那是普普網點）；不要做同心回聲帶（那是墨西哥 68）。
- 不要金色、不要星芒幾何格（那是伊斯蘭鑲嵌）。
- 去 AI 化：禁紫藍漸層、禁置中三卡片、禁 emoji icon、禁 Lorem ipsum、禁 EST. 徽章；文案從嫁妝這一行長出來（誰備、幾版、幾個月交）。

## 頁面骨架範例

```html
<aside class="rail" aria-label="主要導覽">…藤蔓欄＋三個鏈繡圖示連結…</aside>
<main id="main">
 <section class="open-sec">
  <div class="field" id="field">
   <div class="strip"><p class="tag"><b>一</b>・阿嬤</p><div class="cloth"><div class="ph"></div></div><p class="lot">茜草缸・一</p></div>
   <!-- ×4；.ph 是無 JS 的 CSS 月輪備援，JS 以 MG.strip() 換成 SVG -->
  </div>
  <div class="side"><h1><svg class="stitch-t">…鏈繡店名…</svg></h1><p class="lede">…</p><a class="btn" href="siu.html">換你繡一片 →</a></div>
 </section>
</main>
<script>/* motion-library 子集（第一個 script）*/</script>
<script>/* MG 生成器 */</script>
<script>MGX.field(document.getElementById('field'),{W:800,H:1000,kind:'field',n:4,seed:'mua-gueh-1412',dyes:[…],slips:[0,11,-7,15],sew:true,tug:true,today:true}).sew();</script>
```

## 技術實作與相容性

### 1. CSS Grid `subgrid`（C 版面層）——承載特徵④
- 用途：被面的四條布是四個 grid item，各自 `grid-template-rows: subgrid` 繼承父網格的三列（標籤／布／缸號）——同一組列線就是「同一張底稿」，條帶內容高度不同也對齊；嫁妝單的每一列用 `grid-template-columns: subgrid` 共用欄線再各自錯位。
- 支援：Firefox 71（2019）、Chrome／Edge 117（2023-09）、Safari 16 起支援；web-features 標為 Baseline。查證：[caniuse css-subgrid](https://caniuse.com/css-subgrid)、[web.dev〈CSS subgrid〉](https://web.dev/articles/css-subgrid)、[web-features explorer: subgrid](https://web-platform-dx.github.io/web-features-explorer/features/subgrid)。
- Fallback：不支援時 `.strip` 變成一般 grid，標籤與缸號仍在條內上下，只是四條的標籤列不保證等高；版面不破。

### 2. SVG `<pattern>`＋`patternTransform` 平鋪（A 渲染層）——承載特徵⑤②
- 用途：basma 平鋪釘線＝5×5 的 pattern（底色＋兩道亮一階鋪線＋兩支暗一階釘針），每個色塊依自己的角度旋轉；每條布的 pattern id 帶條序與缸色，所以同一顆月輪在不同條裡是不同的紅。
- 支援：SVG 1.1 起，全瀏覽器。查證：[MDN `<pattern>`](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/pattern)、[MDN patternTransform](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/patternTransform)。
- Fallback：無 JS 時以 CSS radial-gradient 的月輪條帶（`.ph`）代替，仍保有四缸色差與錯位。

### 3. Pointer Events：壓感／傾斜＋`getCoalescedEvents()`（D 輸入層）——承載 func 與特徵③
- 用途：〈繡一片〉用指標在 canvas 上描藍墨線；每次 `pointermove` 取 `getCoalescedEvents()` 的全部中間點（高回報率滑鼠／觸控筆不漏針），依弧長每 6.6 單位下一環鏈繡；`pressure`（觸控筆／觸控）決定線環粗細 1.5→3.9，`tiltX` 微調線環角度；滑鼠固定 0.5。`setPointerCapture` 讓畫出布外也不斷線；canvas `touch-action:none`。
- 支援：PointerEvent 為 Baseline 廣泛可用（2020 起）；`getCoalescedEvents()` 在 Chrome／Edge 58+、Firefox 59+ 支援，MDN 標為非 Baseline（Safari 支援較晚、需安全環境）。查證：[MDN getCoalescedEvents](https://developer.mozilla.org/docs/Web/API/PointerEvent/getCoalescedEvents)、[caniuse](https://caniuse.com/mdn-api_pointerevent_getcoalescedevents)。
- Fallback：方法不存在或回傳空陣列時改用事件本身一點（`L=[e]`）；鍵盤／讀屏使用者按「請阿嬤代繡」，以同一支 `feed()` 沿底稿自動描一遍（帶 ±4 單位手抖、偶爾跳針）。

### 效能實測
- 單頁大小：index 94.6KB、kit 89.6KB、siu 88.6KB（含 motion-library 子集、生成器與全部 CSS），皆 ≤350KB。
- 首頁四條被面 SVG 於 node 端生成約 37 萬字元標記；瀏覽器端 `MG.strip` 純字串組合，未計 DOM 解析在 node v22 實測冷啟 20.6ms、熱 4–7ms（瀏覽器另加 SVG 解析，實機未量測，以 IntersectionObserver 延到被面進入視窗才縫）；同畫面至多兩個 motion-library 元件（index 的繃框與布邊不同時在視窗內）。
- 縫合動畫只寫 CSS 自訂屬性 `--slip`／`--seam`（transform＋clip-path，不觸發版面重排）。

### 參考
- The Met, *Suzani*（Uzbekistan, 19th c.）21.114.3 —— 接縫錯位與色差來自分條刺繡再縫合：https://www.metmuseum.org/art/collection/search/447384
- GW Textile Museum, *Suzani from Uzbekistan*：https://collectionstories.museum.gwu.edu/suzani-from-uzbekistan/
- TRC Leiden, *Suzani* 與 *Large embroidered suzani from Uzbekistan*：https://trc-leiden.nl/trc-needles/regional-traditions/central-and-inner-asia/suzani
- Steptoe Art Collection, *Tashkent Suzani*（paliak 月亮圖與 gulkurpa 花布）：https://www.steptoe.com/en/diversity-and-art-a-virtual-tour/tashkent-suzani.html
