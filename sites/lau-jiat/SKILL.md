---
name: british-fairground-art
description: British fairground art — split-colour shaded block lettering, gilded C-scrolls, crimson/bottle-green/royal-blue/cream panels with gold, sunburst rays and barber chevrons on arched rounding boards, and chasing festoon bulbs on every edge.
---

# 英國遊樂場彩繪 British Fairground Art

## 設計哲學

英國巡迴遊樂場（travelling fair）的木馬、碰碰車、華爾滋轉杯與鬼屋列車，從 1890 年代蒸汽木馬時代到 1960 年代，都由專門的遊樂場畫師手繪：Savage's（King's Lynn）與 Orton & Spooner（Burton upon Trent）造車與雕馬，Hall & Fowle（倫敦 Balham，Edwin Hall 與 Fred Fowle 1914–1983，人稱 "Futuristic Fred"）等裝修行負責畫面板。Fowle 的設計稿現藏 University of Sheffield 國家遊樂場與馬戲檔案（National Fairground and Circus Archive）。延伸參照：Geoff Weedon & Richard Ward《Fairground Art》（White Mouse Editions, 1981）。

它長成這樣，是因為三個限制：
1. **要在晚上、一百公尺外、移動中被看見**——所以字一定描影、一定有外框，面板邊緣一定有燈泡。
2. **每一季要拆裝上路、每年重刷**——面板是可拆的木板（rounding boards 圓頂招牌板、shutters 擋板），色彩是現成的馬車漆：深紅、瓶綠、皇家藍、奶油，加上真金箔。
3. **畫師要快**——同一套 C 形捲葉、放射光芒、山形紋一再重複，字的五層畫法是流水線。

本風格不是「復古」、不是「馬戲團海報」：它是**被燈照亮的油漆木板**。網站上每個區塊都是一塊板，每塊板都要有邊框、描影字、燈。

## 本風格的 5 個不可省略特徵

### ① 分色描影字（split-colour shaded block letter）
字面上半一色、下半一色，中間一條亮線（49%–53%）；往右下 45° 實心拉出描影；最外一圈奶油色外框。少任何一層都會變成普通的復古字。英文用木活字感的 Rye，中文用 Noto Serif TC 900。

```css
.sh{font-family:"Rye","Noto Serif TC",serif;color:transparent;
 background:linear-gradient(180deg,#FFD84A 0 49%,#FFE7A1 49% 53%,#F08A1C 53% 100%);
 -webkit-background-clip:text;background-clip:text;
 filter:drop-shadow(1px 0 0 #1A1210) drop-shadow(-1px 0 0 #1A1210) drop-shadow(0 1px 0 #1A1210) drop-shadow(0 -1px 0 #1A1210)
  drop-shadow(1px 1px 0 #5C0F10) drop-shadow(1px 1px 0 #5C0F10) drop-shadow(1px 1px 0 #5C0F10) drop-shadow(1px 1px 0 #5C0F10)
  drop-shadow(2px 0 0 #F3E6C4) drop-shadow(-2px 0 0 #F3E6C4) drop-shadow(0 2px 0 #F3E6C4) drop-shadow(0 -2px 0 #F3E6C4)}
```
連續的 1px drop-shadow 會疊加成實心擠出（filter 依序套用），這是不用 SVG 的描影做法。冷色版：`#FFFFFF / #BFE3FF / #3D7FD6`。

### ② 金箔 C 形捲葉（gilded scrollwork）
每塊板的四角一組 C 形捲葉＋葉片，三道筆：暗金 `#8A5F16` 7px → 金 `#D9A43A` 4.2px → 亮金 `#FFE7A1` 1.3px 往左上偏 0.9px。鏡像四角放。

```html
<symbol id="scroll" viewBox="0 0 72 72"><g fill="none" stroke-linecap="round" stroke-linejoin="round" id="scp">
 <path d="M7 66C6 38 22 12 52 8C62 7 68 14 64 20C60 26 52 22 55 17"/><path d="M7 66C7 71 14 72 15 67C16 63 11 62 11 65"/>
 <path d="M15 46C22 36 32 36 34 44C29 40 22 41 15 46Z"/><path d="M26 26C34 20 44 22 44 30C39 25 32 25 26 26Z"/></g>
 <use href="#scp" stroke="#8A5F16" stroke-width="7"/><use href="#scp" stroke="#D9A43A" stroke-width="4.2"/>
 <use href="#scp" stroke="#FFE7A1" stroke-width="1.3" transform="translate(-.8 -.9)"/></symbol>
<!-- 四角：.tr{transform:scaleX(-1)} .bl{scaleY(-1)} .br{scale(-1,-1)} -->
```

### ③ 馬車漆四色＋金，平塗分板
深紅 `#8E1B1B`、瓶綠 `#1F4A33`、皇家藍 `#1E3A7A`、奶油 `#F3E6C4`，每塊板一個底色；金 `#D9A43A` 只用在框線、捲葉與字的描影外。字以外**沒有漸層**，相鄰兩塊板不同色。板框固定為「墨線 4px＋金 6px＋墨線 2px」。

```css
.panel{background:#F3E6C4;border:4px solid #1A1210;box-shadow:inset 0 0 0 6px #D9A43A,inset 0 0 0 8px #1A1210}
```

### ④ 圓頂招牌板＋放射光芒＋山形紋
版面單位是 rounding board：上緣是一段弧（`border-radius:50% 50% 0 0/40px 40px 0 0`），板的下半有從底部中點射出的光芒；柱子與邊條用斜條紋（理髮廳紋）或扭銅柱紋。

```css
.rays{background:repeating-conic-gradient(from 0deg at 50% 100%,#F3E6C4 0 7.5deg,#E2CF9F 7.5deg 15deg)}
.chev{background:repeating-linear-gradient(135deg,#8E1B1B 0 14px,#F3E6C4 14px 28px)}
.twist{background:repeating-linear-gradient(160deg,#F7DA7E 0 5px,#B9862A 5px 9px,#FFF1C2 9px 11px)}
```

### ⑤ 燈泡邊框（festoon bulbs），會追光
每塊板的上緣、頂簷、地台邊都是一排圓燈泡；燈是「三顆一組輪流亮」的追光，不是全亮也不是隨機閃。

```css
.bulbs{display:flex;justify-content:space-between}
.bulbs i{width:11px;height:11px;border-radius:50%;opacity:.35;
 background:radial-gradient(circle at 38% 35%,#FFFDF0 0 18%,#FFE38A 40%,#E8A928 72%,#8A5F16 100%);
 box-shadow:0 0 6px 2px rgba(255,214,110,.75)}
```
```js
bulbs.forEach((b,i)=>b.animate([{opacity:.3},{opacity:1,offset:.12},{opacity:1,offset:.38},{opacity:.3,offset:.5},{opacity:.3}],
 {duration:900,iterations:Infinity,delay:-(i%3)/3*900}));
```

## 色彩系統

| 色 | hex | 用途 | 比例 |
|---|---|---|---|
| 深紅 | `#8E1B1B` | 頁面底、主板 | 35% |
| 瓶綠 | `#1F4A33` | 主招牌、按鈕 | 15% |
| 皇家藍 | `#1E3A7A` | 副板、冷色字 | 12% |
| 奶油 | `#F3E6C4` | 資訊板、外框 | 18% |
| 墨 | `#1A1210` | 框線、導覽底、footer | 12% |
| 金 | `#D9A43A`（暗 `#8A5F16`／亮 `#FFE7A1`） | 框、捲葉、燈 | 6% |
| 字面黃／橘 | `#FFD84A` / `#F08A1C` | 只用在描影字 | 2% |

## 字體系統

- 展示英文：**Rye**（Google Fonts，木活字西部感，最接近遊樂場畫師的 Clarendon 變體）。
- 中文與內文：**Noto Serif TC** 500／700／900。展示中文一律 900。
- 字級：H1 `clamp(48px,7vw,110px)`、H2 `clamp(36px,5vw,64px)`、板名 `clamp(24px,3vw,46px)`、內文 17px／1.75、說明 13–14px。
- 英文小標 `.kick`：Rye 13px、字距 .16em、金色。

## 版面與網格

- 最大寬 1180px、左右 28px（≤560px 時 16px）。
- 一切是板：區塊 = `.panel` 或 `.rb`（圓頂板），板與板之間 14–18px，板有 5–6px 的實心墨色落影（`6px 8px 0 #1A1210`），**不用模糊陰影**。
- 不對稱：首頁首屏是一整台木馬的正面（頂簷＋招牌板＋旋轉的馬），資訊塊靠左下、操作提示靠右下。
- 板牆用 4 欄 grid，第一塊跨 2 欄（主設施大板）。
- 角度：本風格不轉角度；動感來自光芒與燈，不來自歪斜。

## 元件配方

- **導覽 rb-nav**：墨底 sticky 列，每個連結是一塊小圓頂板（`border-radius:46% 46% 0 0/26px 26px 0 0`），板頂一排 7 顆小燈泡在追光；hover 變皇家藍、現用頁變瓶綠並與下方金線接成一體。
- **按鈕 .btn**：瓶綠底、奶油字、`border:3px solid` 墨、外圈 3px 金、5px 6px 實心墨影；按下位移 3px。
- **資訊板 .panel**：奶油底，四角 `.scr` 捲葉。
- **票根**：`clip-path` 做兩側缺口；時間用 Rye、虛線分隔。
- **表格**：奶油底，表頭墨底亮金 Rye。
- **footer**：墨底、上緣 6px 金線、三欄。

## 動效規則

四種動效（各附 `prefers-reduced-motion` 降級，資訊零損失）：

| 類型 | 實作 | 觸發 | 時間 | 降級 |
|---|---|---|---|---|
| ambient | 燈泡追光：每顆燈一個 WAAPI 動畫、三顆一組相位錯開 | 載入即跑 | 900–1400ms 一循環 | 燈全亮、不動 |
| input | 拖曳／橫向捲輪／← → 改變木馬角速度，燈的追光速度同步（`updatePlaybackRate`）；招牌板 hover 燈快閃；實驗台逐層開關 | 指標、鍵盤 | 每幀、<16ms | 拖曳改為直接轉動角度（不慣性） |
| transition | 換頁：六片紅綠攤位擋板由上落下（440ms ease-in 帶一次 3% 回彈）→ 下一頁拉起（420ms `cubic-bezier(.6,0,.3,1)`，亂序 55ms 錯開） | 點內部連結 | 1s 內 | 直接換頁 |
| signature | **曲軸驅動的三排順時針木馬**：每排 8 匹、半徑 1／.78／.58；角速度阻尼回到 −0.345 rad/s（英國木馬順時針）；每匹馬高度 `sin(3φ + i·2.356 + r·2.1)`＝轉一圈起伏三次；銅柱固定、馬沿柱滑動；前排經過正前方的那匹報名字 | 自動＋輸入 | 連續 | 停在固定角度，八匹名字以靜態名簿完整列出 |

### motion-library 元件表（v1.96.0 @237a98fd2）

| ID | 名稱 | 頁 | 參數 | 承載什麼／為什麼適合 | 類型 |
|---|---|---|---|---|---|
| BG-B-19 | Line Burst | index〈今晚在哪〉 | primary `#D9A43A`、secondary `#F3E6C4`、bg `#1A1210`、duration 9、density 1.3、intensity .8、seed 1979 | 黑夜裡的金色放射線＝遊樂場夜空與光芒板的延伸 | ambient |
| TXT-B-45 | Gold Leaf Gilding | index〈四十八箱木頭馬〉 | text「一年重畫一次」、primary `#D9A43A`、secondary `#8E1B1B`、bg `#1F4A33`、duration 6、loop false、seed 1981 | 招牌師傅在漆面板上貼金箔——正是特徵②的工序 | transition（進場一次） |
| BG-B-32 | Pinwheels | rides〈週六兒童場〉 | primary `#8E1B1B`、secondary `#F3E6C4`、bg `#1E3A7A`、duration 8、density 1.1、seed 7 | 兒童場發紙風車；紅奶油雙色葉片＝遊樂場配色 | ambient |
| TXT-A-28 | Slot | night 結果 | text＝預購碼、primary `#D9A43A`、secondary `#8E1B1B`、bg `#1A1210`、duration 2.4、loop false | 遊樂場投幣拉霸揭曉預購碼；暗底→字自動近白 | transition |
| SHP-20 | Confetti Burst | night 結果 | primary `#8E1B1B`、secondary `#D9A43A`、bg `#F3E6C4`、duration 3.2、loop false | 排好一晚的拉炮 | transition |

取得各元件的開發 Prompt：`MotionLib.prompt(id)`。嵌入：`tools/ml-embed.js` 抽子集 → 清空 hint／role／revisedNote 等 metadata 字串 → terser 壓縮（157KB）→ `tools/ml-smoke.js` smoke ok。掛載走 `LJ.ml`：等 `document.fonts.ready`、進視窗才掛、離屏 `destroy()`、一次性文字 `once`、reduced-motion 背景 `seek(.35)`／文字 `seek(1)`、canvas `aria-hidden`、`.ml-fb` 保留 HTML 標題。`cover:true` 時依父層算出 16:9 的覆蓋尺寸。同一畫面運轉元件 ≤2。元件不擔任 signature。

## 插畫與圖像風格

- **雕刻木馬**：奶油色馬身、墨線 2.4px、金色鬃毛、深紅鞍布＋皇家藍鞍座，四腿伸展的「奔馬」姿（前腿前伸、後腿後蹬），銅柱貫穿鞍座。
- 所有圖像都畫成「上過漆的木頭」：平塗、墨線、一條亮線，**不做寫實光影**。
- 光芒與條紋用 CSS gradient 程序生成；捲葉用 SVG `<use>` 三道筆疊出金箔。
- 禁：照片、寫實 3D、霓虹管（那是 Googie／港式霓虹，不是燈泡）。

## Logo 與 Favicon 設計指南

- Logo：一塊圓頂招牌板（深紅底、金內框、上緣七顆燈），中央「鬧熱馬場」分色描影字，下方 Rye 小字 LĀU-JIA̍T GALLOPERS。
- Favicon：深紅圓章＋金框，奶油馬頭剪影與一根金柱。

## Do & Don't

- Do：每塊板都有框＋燈；字一定描影；相鄰板換色；燈追光而不亂閃；字面分色要有中間亮線。
- Do：文案用畫師與老闆的口吻，具體到票數、分鐘、人名。
- Don't：模糊陰影、圓角卡片、霓虹發光文字、紫藍漸層、emoji icon、Lorem ipsum、「EST. 19xx」徽章、置中三卡片。
- Don't：把它做成馬戲團海報（那是平面印刷、大象與帳篷）；本風格是木板＋燈。
- Don't：字以外用漸層；金色大面積鋪底（金只在框、捲葉、燈）。

## 頁面骨架範例

```html
<nav class="rb-nav"><div class="row">
 <a class="logo" href="index.html"><!-- logo svg --></a>
 <a href="index.html" aria-current="page"><span class="bulbs" data-n="7"></span><b>木馬</b><small>GALLOPERS</small></a>
 <a href="rides.html"><span class="bulbs" data-n="7"></span><b>遊樂設施</b><small>RIDES</small></a>
</div></nav>
<article class="rb green" tabindex="0">
 <span class="bulbs" data-n="9"></span>
 <span class="en sh">DODGEMS</span><h2 class="sh zh cool">碰碰車</h2>
 <p>十二台，電從天花板的鐵網來。</p>
</article>
<div class="panel"><svg class="scr tl"><use href="#scroll"/></svg>…</div>
```

## 技術實作與相容性

| 技術 | 本站承載 | 支援現況（查證） | fallback |
|---|---|---|---|
| CSS conic/repeating gradient 程序化圖樣（A） | 首屏放射光芒、板下半光芒、扭銅柱、山形紋 | `repeating-conic-gradient` Chrome 69、Firefox 83、Safari 12.1 起；MDN 標 Baseline 2020-11（caniuse「CSS Conical Gradients」、MDN repeating-conic-gradient()） | 不支援時退成底色平塗，文字不受影響 |
| Web Animations API 群組時間軸（B） | 數百顆燈泡追光：每顆一個 `element.animate()`，負 delay 排相位，全部收進陣列以 `updatePlaybackRate()` 同步跟木馬轉速；換頁擋板 | `Animation.updatePlaybackRate()` Chrome 76、Firefox 60、Safari 13.1；`document.getAnimations()` MDN 標 Baseline Widely available（MDN Animation/updatePlaybackRate、caniuse mdn-api_animation_updateplaybackrate） | 偵測 `document.documentElement.animate`；不存在時燈全亮、換頁直接跳轉 |
| requestAnimationFrame 物理積分（B） | 木馬角速度：拖曳設定 ω、放手後以 `ω += (ω0−ω)(1−e^{−0.7dt})` 阻尼回到順時針巡航；曲軸高度＝`sin(3φ+…)` | rAF 全面支援 | reduced-motion 不啟動迴圈，拖曳／方向鍵直接轉角度 |

效能：單頁 187–194KB（含 157KB 元件子集）；首頁同時移動 24 個 `transform` 元素＋約 70 個 opacity 動畫（皆為合成層屬性，無 layout）；首屏 JS 只做 DOM 建立與一次 layout（jsdom 實測無錯誤，<20ms）。燈泡動畫只動 `opacity`，不動 box-shadow。
