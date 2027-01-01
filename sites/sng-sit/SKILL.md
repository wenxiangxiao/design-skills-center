---
name: charley-harper-minimal-realism
description: Mid-century "minimal realism" wildlife graphics after Charley Harper — animals reduced to circles, half-circles, triangles and parallelograms in flat serigraph colours, no outlines, figure–ground inversion, one-dot eyes and pun captions.
---

# Charley Harper 極簡寫實 Minimal Realism

> 示範站：`sites/sng-sit/`（算翼木拼圖所・臺中豐原的木製動物拼圖）。本文件只定義風格，不綁定產業。

## 設計哲學

Charley Harper（1922–2007，美國辛辛那提）從 1950 年代起替《Ford Times》、Golden Book《The Animal Kingdom》（1968）、美國國家公園管理局海報與辛辛那提動物園作畫，1974 年的 serigraph 系列與 1972 年的詩畫集《Birds & Words》讓這套語言定型。他自稱 **minimal realism**：「I don't count the feathers; I count the wings.」——不畫羽毛，只數翅膀。

這種長相來自三個限制：
1. **絹印一色一版**：自己印 serigraph，每多一色就多一塊網版、多一次套準，所以色數少、每塊色面是平的、沒有漸層。
2. **雜誌小版面**：插圖常被縮到很小，只有「一眼認得」的輪廓能活下來——圓身、三角喙、一條直尾。
3. **幽默的自然觀察**：他先是博物觀察者，再是設計師。減法不是為了抽象，而是把一隻鳥最真實的結構留下來；旁邊配一句雙關短文，讓人笑著記住。

在網頁上它的價值是：**一切圖像都可以用五種基本形組出來**（SVG 幾十個位元組），極簡卻溫暖、不冷；和瑞士、包浩斯的幾何差別在於——這裡的幾何永遠在描述一隻真實存在的生物。

## 本風格的 5 個不可省略特徵

### ① 幾何減法：動物只由五種形組成，數翅膀不數羽毛

一隻動物 5–12 個形，只准用：圓、半圓、四分圓、三角（以尖端朝向表示方向）、平行四邊形。同一隻動物裡同一種形會重複出現（兩隻耳朵、兩條腿），彼此尺寸相同。拿掉這一條，它就變成一般的扁平插畫。

```js
// 五種形的 SVG 產生器（原點＝旋轉中心）
const SH={
 circle:d=>`<circle r="${d.r}"/>`,
 half:d=>`<path d="M${-d.r} 0A${d.r} ${d.r} 0 0 0 ${d.r} 0Z"/>`,          // 下半圓；rotate(180) 變上半圓
 quarter:d=>`<path d="M0 0L${d.r} 0A${d.r} ${d.r} 0 0 1 0 ${d.r}Z"/>`,  // 右下四分圓，原點在直角
 tri:d=>{const a=d.a/2;return `<path d="M${-a} ${-a}L${a} 0L${-a} ${a}Z"/>`}, // 尖端朝 +x
 para:d=>{const w=d.w/2,h=d.h/2,s=d.s||0;return `<path d="M${-w+s} ${-h}L${w+s} ${-h}L${w-s} ${h}L${-w-s} ${h}Z"/>`}
};
const shape=d=>`<g fill="${d.c}" transform="translate(${d.x} ${d.y}) rotate(${d.rot||0})">${SH[d.t](d)}</g>`;
// 一隻藍鵲：上半圓背＋下半圓腹＋四分圓翼＋圓頭＋三角喙＋兩條平行四邊形尾
```

### ② 零輪廓線，色面直接相接；負空間補完形體（圖地反轉）

沒有任何描邊。兩塊顏色相鄰就直接相接；動物的白肚子往往就是背景紙色——形體靠「缺的那塊」完成。所有 SVG 形只用 `fill`，`stroke` 一律不出現。

```css
svg *{stroke:none}            /* 全站規則：插圖零描邊 */
.belly{fill:var(--cream)}     /* 腹部＝紙色，讓它和背景融成一片 */
```

### ③ 世紀中平色色票：每一片只有一色，零漸層、零陰影、零透明

七色，全部霧面平塗；一片形一個顏色。陰影不存在，立體感只靠「兩半不同色」（上半圓水鴨綠、下半圓奶油白）。

```css
:root{--cream:#F0E4C6;--ink:#1D1B18;--teal:#23757A;--ochre:#E2A33B;--tomato:#D4462E;--sky:#9CC3C9;--olive:#6F7D36}
/* 禁止：linear-gradient、box-shadow、filter:drop-shadow、opacity<1 的色面 */
```

### ④ 圖樣重複的節奏，其中一個破格

背景或群體一定是同一個母題整齊重複（一整片平行四邊形葉子、一排同尺寸格子、一列雨絲），然後**只有一個**不一樣——換色、旋轉、掉下來。這是 Harper 式幽默的版面版本。

```js
// 葉子陣列：同形同色整齊排，只有一片番茄紅
for(let row=0;row<10;row++)for(let col=0;col<15;col++){
  const odd=row===1&&col===10;
  h+=shape({t:'para',w:15,h:3.4,s:2.6,x:-78+col*21+(row%2?10:0),y:-6+row*18,rot:(row+col)%2?28:-28,c:odd?'#D4462E':'#6F7D36'});
}
```
```css
.grid12 a:nth-child(8){transform:rotate(-6deg) translateY(-6px)} /* 十二格裡歪一格 */
```

### ⑤ 眼睛是一個點＋一句雙關的題簽

眼睛永遠是一個實心小圓點（有時外面再套一個圓），沒有眼白高光、沒有睫毛。每張圖底下有一句短短的雙關語題簽（英文用 italic serif，中文用諧音），像 serigraph 下方手寫的標題。

```svg
<circle cx="61" cy="49" r="3.2" fill="#F0E4C6"/>          <!-- 黑頭上的一點 -->
<g><circle cx="54" cy="62" r="4.6" fill="#F0E4C6"/><circle cx="53" cy="62" r="2" fill="#1D1B18"/></g> <!-- 圓套點 -->
```
```html
<p class="pun">藍得一見 <span lang="en">— Rarely Blue</span></p>
<style>.pun{font-family:"Fraunces",Georgia,serif;font-style:italic;font-weight:400}</style>
```

## 色彩系統

| 色名 | hex | 用途 | 建議比例 |
|---|---|---|---|
| 奶油白 cream | `#F0E4C6` | 頁面紙底、動物腹部（負空間）、畫板洞 | 34% |
| 天水藍 sky | `#9CC3C9` | 首屏天空、版畫底 | 16% |
| 水鴨綠 teal | `#23757A` | 鳥背、下單區塊底 | 12% |
| 芥末黃 ochre | `#E2A33B` | 石虎、太陽、標題強調 | 10% |
| 橄欖綠 olive | `#6F7D36` | 葉子、枝條、工坊區塊底、托盤 | 10% |
| 番茄紅 tomato | `#D4462E` | 喙、那個「破格」、重點按鈕 hover | 6% |
| 墨 ink | `#1D1B18` | 頭、翼、文字、導覽木盤、footer | 12% |

規則：整頁同時最多 5 個色面並列；同一隻動物最多 4 色；`#F6EEDA`（紙色淡一階）只給畫板上的洞與次要底，不給動物。

## 字體系統

- 中文：Noto Sans TC 900（標題）／400–700（內文）。
- 西文標籤：League Spartan 700–800，全大寫、字距 .18–.26em——世紀中幾何無襯線，對應 Harper 海報上的 Futura 系。
- 雙關題簽：Fraunces Italic 400–600（Google Fonts）。
- Scale：h1 `clamp(2.2rem,5vw,3.6rem)`、h2 `clamp(1.7rem,4.2vw,3rem)`、內文 17px／1.65、kicker .74rem。

## 版面與網格

- **首屏是一張版畫**：左邊整塊平塗場景（天空＋重複葉子＋主角動物），右下一塊奶油色題簽卡，H1 就是題簽。不置中、不大標 hero。
- 區塊底色大面積換色（奶油 → 紙色 → 橄欖 → 番茄 → 水鴨），像一疊不同色的絹印紙；區塊間零分隔線、零圓角。
- 重複格子用 `gap:0` 的等寬網格（6 欄，≤860px 3 欄），格與格色面直接相接，其中一格旋轉 −6°。
- 形的旋轉只用 45° 的倍數（和 45° 格的誤差 ≤20°，例如尾羽 20°／28°）。

## 元件配方

- **導覽（piece-tray-nav）**：左下固定一塊墨色木盤，三個挖空的形（圓、三角、半圓）各配一個頁名；現用頁的色片嵌在洞裡，其他色片浮在洞口上方偏 7px、轉 −18°，hover 時彈回洞裡（`cubic-bezier(.3,1.6,.5,1)` 220ms）。≤560px 變成貼底橫條。
- **按鈕**：墨底奶油字、零圓角、前綴一個 CSS 三角形；hover 換番茄紅、按下位移 2px。不用陰影。
- **卡片**：不用卡片。用「色面格」——一格一個底色、一隻動物、名字與雙關語壓在左下。
- **表單**：輸入框奶油底、零邊框零圓角，放在水鴨綠區塊上。
- **Footer**：墨底，三欄資訊＋一條出處註記。

## 動效規則

| 類型 | 本站實作 | 觸發 | 時間／曲線 | reduced-motion |
|---|---|---|---|---|
| ambient 環境 | 眼睛那一點每 5.2s 眨一次（scaleY .1）；尾羽 ±2.5° 擺 4.6s；葉陣裡唯一那片番茄紅每 9s 掉下來 | 自動 | `ease-in-out` alternate；掉落 `cubic-bezier(.5,0,.6,1)` | 全停，葉子留在原位 |
| input 輸入 | 首屏藍鵲的頭跟游標轉（±10°），眼點往游標偏 1.4 單位；拼圖的拖曳與 45° 旋轉；導覽色片入洞 | pointermove（rAF 合併）、pointer drag、點按、鍵盤 | <16ms；旋轉 140ms | 頭不轉；拖曳照常（使用者自己在動） |
| transition 轉場 | 三角片換頁：芥末、水鴨兩片三角從對角蓋上、番茄菱形旋轉放大，新頁反向推走；結果卡 clip-path 由左向右切開；木片卡進洞的回彈 | 點內部連結／完成 | 380–460ms `cubic-bezier(.7,0,.2,1)`；卡入 200ms `cubic-bezier(.3,1.5,.5,1)` | 直接換頁、直接顯示 |
| **signature 簽名** | **鋸成拼圖**：捲動時，首頁那隻藍鵲被「鋸」成 7 片往外分開（每片帶名字與刀號），再縮成 .4 倍排進下方的墨色木盒 | CSS scroll-driven `view-timeline` | 0–8% 完整、8–40% 分開、40–60% 停留、60–92% 入盒 | 改為靜態分解圖＋文字清單 |

自我限制：不淡入整段文字、不做滾動揭示、不用跑馬燈、不用任何發光或陰影。

### motion-library 元件表（v1.99.0 @73a2af77c）

元件一律透過站內包裝掛載（等 `document.fonts.ready`、離屏 `destroy()`、一次性文字 `loop:false` 播一次；reduced-motion 時背景 `seek(.35)`、文字 `seek(1)`）。`MotionLib.prompt(id)` 可取得各元件的開發 Prompt。挑選標準：讀過原始碼，**不含 `shadowBlur`、漸層、`rr()` 圓角**——元件庫近期把大多數元件改成有光影的 3D 版，與②③衝突，所以只留下仍是平塗幾何的五個。

| ID | 名稱 | 頁 | 參數 | 承載什麼／為什麼適合 | 角色 |
|---|---|---|---|---|---|
| TXT-A-02 | Letter Sequence | index | text「十二隻」、primary `#D4462E`、secondary `#23757A`、bg `#F6EEDA`、1.4s、loop:false | 「十二隻」逐字升起：純平塗字、零特效，像一張一張排上去的木片 | transition |
| BG-B-02 | Halftone Wave | index | primary `#6F7D36`、secondary `#E2A33B`、bg `#F0E4C6`、9s、density .5 | 相思樹林下的光點：實心圓點陣列整齊重複、大小隨波起伏＝特徵④的圖樣節奏 | ambient |
| SHP-24 | Particle Orbit | play | primary `#E2A33B`、secondary `#D4462E`、bg `#1D1B18`、6s、1:1、intensity .8 | 工作燈下繞圈的小蟲：實心小圓點沿橢圓軌道——Harper 常畫的昆蟲軌跡，點就是眼睛那一種點 | ambient |
| TXT-B-33 | Text Spiral | play | text＝該動物雙關語、primary `#D4462E`、bg `#F0E4C6`、1.6s、loop:false | 完成後雙關語像鳥盤旋落地般螺旋就位：平塗字、不發光 | transition |
| BG-A-17 | Flow Lines | shop | primary `#23757A`、secondary `#D4462E`、bg `#F0E4C6`、8s、density .9 | 穿過相思樹林的風：同一種線整片重複，兩成換番茄紅＝特徵④的「一個破格」 | ambient |

同一畫面同時運轉 ≤2 個；元件都不擔任 signature。

## 插畫與圖像風格

- 先寫形譜再畫圖：每隻動物是一個陣列 `[{n:'背',t:'half',r:30,x:100,y:70,rot:180,c:'teal'}, …]`，圖、拼圖、型錄小圖都由同一份資料產生。
- 先決定身體的大形（圓或半圓），再加頭（圓）、喙／耳（三角）、尾與腳（平行四邊形），最後一點眼睛。
- 背景：天空一色＋一種重複母題（葉、雨、點）＋一個大圓（太陽或月）。
- 禁止：羽毛紋理、毛髮線、眼白高光、寫實陰影、照片、描邊。

## Logo 與 Favicon 設計指南

Logo 是一隻由五個形組成的小藍鵲（上半圓背、下半圓腹、四分圓翼、圓頭、三角喙＋一點眼），放在天水藍方塊裡，右邊「算翼」Noto Sans TC 900 與 League Spartan 800 的 `SǸG-SI̍T`（字距 5）。Favicon 為同一隻鳥的 64×64 inline SVG data URI，不含字。

## Do & Don't

- Do：每張圖都能數出形的數量；同形同尺寸重複；一個破格；眼睛一點；雙關題簽。
- Do：大面積平塗色塊當區塊底，直接相接。
- Don't：描邊、漸層、投影、圓角卡片、玻璃擬態、模糊、發光。
- Don't：置中大標＋三張卡片、紫藍漸層、emoji 圖示、Lorem ipsum、「EST. 19xx」徽章。
- Don't：把 Harper 的作品或他畫過的特定構圖照抄——用這套文法畫你自己的動物。

## 頁面骨架範例

```html
<header class="scene">
  <div class="art" aria-hidden="true"><svg viewBox="-80 -14 300 176" preserveAspectRatio="xMidYMid slice">…天空、大圓、葉陣、主角…</svg></div>
  <div class="cap"><span class="kick">地點 · 類別</span><h1>店名<small>ENGLISH NAME</small></h1><p class="pun">一句雙關語</p><a class="btn" href="play.html"><i></i>主要動作</a></div>
</header>
<section class="xp"><div class="stage"><div class="tx">…三段說明…</div><svg>…<g class="pcx" style="--dx:…;--dy:…;--dr:…;--tx:…;--ty:…;--tr:0deg;--ts:.4">一片</g>…</svg></div></section>
<style>
.scene{display:grid;grid-template-columns:1fr minmax(280px,380px);background:var(--sky)}
.scene .cap{background:var(--cream);align-self:end;padding:34px 30px 40px}
.xp{height:320vh;view-timeline:--saw block}.xp .stage{position:sticky;top:0;height:100svh}
.xp .pcx{transform-box:fill-box;transform-origin:center;animation:saw linear both;animation-timeline:--saw;animation-range:contain 0% contain 100%}
@keyframes saw{0%,8%{transform:none}40%,60%{transform:translate(var(--dx),var(--dy)) rotate(var(--dr))}92%,100%{transform:translate(var(--tx),var(--ty)) scale(var(--ts))}}
</style>
```

## 技術實作與相容性

### 1. CSS scroll-driven animations（`view-timeline`＋`animation-timeline`）——承載 signature「鋸成拼圖」與特徵①
- 支援現況：Chrome／Edge 115+、Safari 26（2025-09）、Firefox 159（2026-10-27 預設開啟），web.dev 標為 Baseline newly available。查證：web.dev〈New to the web platform in October 2026〉、WebKit〈A guide to Scroll-driven Animations with just CSS〉、caniuse `mdn-css_properties_animation-timeline_view`。
- 做法：section 宣告 `view-timeline:--saw block`，每片 `<g>` 以 `animation-range: contain 0% contain 100%` 綁進同一條時間軸；位移量寫在每片自己的 CSS 變數，keyframes 共用一組。SVG `<g>` 用 `transform-box:fill-box` 以自身中心旋轉，CSS `px` 在 SVG 內即使用者單位。
- Fallback：`@supports not` 時由 JS 依 `getBoundingClientRect()` 算捲動進度，同一組變數手動插值寫入 `style.transform`（passive scroll listener）；reduced-motion 直接顯示分解後狀態＋文字清單，資訊零損失。

### 2. CSS anchor positioning（`anchor-name`／`position-anchor`／`anchor()`）——承載特徵⑤的「字跟著形走」
- 支援現況：Chrome／Edge 125+、Safari 26（26.x 部分支援、27 完整）、Firefox 147+（caniuse 記 147–150 部分、151 起 `position-anchor` 完整）。查證：caniuse `css-anchor-positioning`、`mdn-css_properties_position-anchor`、web.dev〈New to the web platform in January 2026〉、Chrome for Developers〈The CSS anchor positioning API〉。
- 做法：拼圖每片是 HTML 容器，JS 給 `style.anchorName='--p3'`；名字標籤 `position-anchor:--p3; top:anchor(bottom); left:anchor(center)`，拖曳時完全不用 JS 算標籤位置。
- Fallback：`CSS.supports('anchor-name','--a')` 為 false 時，每次移動由 JS 以同一套單位換算把標籤放在片的正下方。

### 3. 約束求解（放置驗證＋長度 1 的增廣路徑）——承載 func〈拼一隻〉與特徵①「同形同尺寸可以互換」
- 每個洞記錄形的簽名（形＋尺寸＋色），片落下時找距離 <14 單位、簽名相同、旋轉（取最近 45° 格）對上對稱的洞：圓任意角、平行四邊形 180°、其餘 360°。
- 瞄準的洞已被同簽名的片佔住、且還有同簽名空洞時，把原佔用者推到空洞（一次增廣），所以兩隻耳朵、兩條腿不分左右。
- 純 JS，無相容性問題；鍵盤（方向鍵／R／E）可走完全程。

### 效能（本輪量測）
- 頁面大小：index 201KB、play 178KB、shop 186KB（含 motion-library 子集 139KB，皆 ≤350KB）。
- motion-library 子集 parse＋init：Node 22 約 10ms；首屏其餘 JS 只有導覽與游標監聽。
- 本輪建置環境沒有真實瀏覽器可量 fps；動畫只改 `transform`／`opacity`，同時運轉的 canvas 元件 ≤2 個。
