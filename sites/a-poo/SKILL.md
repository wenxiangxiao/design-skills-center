---
name: sunday-comic-supplement
description: Early American Sunday color comic supplement style (1894–1930s) — a full newspaper page of unequal black-bordered panels under a hand-lettered title banner, three process inks plus black mixed only as Ben-Day dot tints with slight misregistration, oval speech balloons with balanced hand lettering, pen-line figures with emanata, and captions set under the panels ending in a signed "THE END" line.
---

# 週日彩色漫畫副刊 Sunday Comic Supplement

> 示範站：`sites/a-poo/`（阿步童鞋・臺中繼光街的囡仔鞋店）。本文件只定義風格，不綁定產業。

## 設計哲學

1894 年 11 月 18 日，Pulitzer 的《New York World》推出彩色週日副刊；新的高速四色輪轉凸版讓報紙第一次能在禮拜日印整版彩色。之後二十年是美國報紙漫畫的黃金期：R. F. Outcault〈Hogan's Alley〉（1895）、Winsor McCay〈Little Nemo in Slumberland〉（《New York Herald》1905–1911）、Lyonel Feininger〈The Kin-der-Kids〉（《Chicago Sunday Tribune》1906–07）、George Herriman〈Krazy Kat〉週日版（1916 起）、Frank King〈Gasoline Alley〉。Peter Maresca 的 Sunday Press Books 以原尺寸復刻，連印刷瑕疵一起保留。

它長成這樣，是因為三個製作限制：

1. **一張報紙一整版**。副刊是一整張大開本（約 40×56 cm），一個故事佔滿一版。版面必須從上讀到下、從左讀到右，所以是「大標題橫幅＋不等大的格子網格＋結尾簽名」。
2. **四色凸版只有三色＋黑**。製版師在鋅版上用 gamboge（藤黃）塗掉不要的區域，色調靠 Ben-Day 網屏：紅、黃、藍各只有 25／50／100% 幾種網點濃度，疊起來大約十二種顏色——沒有漸層，只有網點。輪轉機高速印刷，色版常常對不準 1–2 px。
3. **字是手寫的**。對白氣球與說明文字由畫家自己寫，全大寫、行長上下平衡；早期更常把說明寫在「格子下面」而不是格子裡。

在網頁上它的價值：**一種天生就會講故事、又天生熱鬧的版面語言**。它適合任何「有人物、有日常、有每週更新」的品牌。

## 本風格的 5 個不可省略特徵

### ① 一整版：手寫大標題橫幅＋不等大的黑框格子＋白格溝

首屏就是一整版：最上面一條報頭小字（報名・版次・日期・售價），下面一條橫貫版面的大標題橫幅（品牌名＝連載名），再下面是 6 格左右、大小不一的格子。格框 3px 純黑、格溝 14px 紙色。最後一格常是最寬的一格。

```css
.folio{border-top:3px double #1C1A17;border-bottom:1px solid #1C1A17;font:600 12px/1.4 "Shantell Sans";text-transform:uppercase}
.strip{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px}
.panel{position:relative;border:3px solid #1C1A17;background:#F1E6C8;overflow:hidden;aspect-ratio:var(--ar)}
/* 第一排 4+2、第二排 2+2+2、第三排 6：用 grid-column:span N 排，不用等大卡片 */
```

### ② 三色＋黑的網點平色，而且對不準

只有紅 #D8362B、黃 #F2C230、藍 #2F6DB5、墨 #1C1A17，加泛黃新聞紙 #F1E6C8。所有「淡色」都是網點：藍 25% = 天空、紅 25% = 粉、紅＋黃錯半格 = 膚色與橘、藍＋黃 = 綠、紅＋藍 = 紫。**零漸層、零陰影、零半透明**。色層整體相對墨線偏移 (1.5px, −1px)——這個錯位就是凸版輪轉的指紋。

```css
.bd{--k:1;--p:6px;background-color:#F1E6C8;
 background-image:radial-gradient(circle,var(--c1) calc(var(--r1)*var(--k)),transparent calc((var(--r1) + .55px)*var(--k))),
                  radial-gradient(circle,var(--c2) calc(var(--r2)*var(--k)),transparent calc((var(--r2) + .55px)*var(--k)));
 background-size:calc(var(--p)*var(--k)) calc(var(--p)*var(--k));
 background-position:0 0,calc(var(--p)*var(--k)/2) calc(var(--p)*var(--k)/2)}
.tn-b25{--c1:#2F6DB5;--r1:1.25px}                          /* 天空 */
.tn-sk {--c1:#D8362B;--r1:1px;  --c2:#F2C230;--r2:1.6px}   /* 膚色＝紅淡＋黃 */
.tn-gr {--c1:#2F6DB5;--r1:1.8px;--c2:#F2C230;--r2:2.2px}   /* 綠＝藍＋黃 */
.panel .tint{position:absolute;inset:0;transform:translate(1.5px,-1px)} /* 套色錯位 */
```
```svg
<!-- 插畫裡的小色塊用同樣的網點 pattern，網角 紅15° 黃0° 藍75° 墨45° -->
<pattern id="t-b25" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(75)">
  <rect width="5" height="5" fill="#F1E6C8"/><circle cx="2.5" cy="2.5" r="1.3" fill="#2F6DB5"/></pattern>
```

### ③ 手寫字：橢圓對白氣球、平衡的行長、格下說明

對白是橢圓氣球＋尖尾，字居中、每一行差不多長（像畫家先量好再寫）；旁白是格子左上角的黃色方框；敘事文字寫在格子**下方**。標題橫幅用粗黑描邊的塊狀字，後面疊一份網點色的錯位影子。

```css
.bl{position:absolute;background:#F1E6C8;border:2.6px solid #1C1A17;border-radius:50%;padding:.75em 1.15em;
    font:700 15px/1.35 "Huninn",sans-serif;text-align:center;text-wrap:balance;max-width:48%}
.bl::before,.bl::after{content:"";position:absolute;left:var(--tx,30%);top:100%;width:20px;height:22px;clip-path:polygon(0 0,100% 0,15% 100%)}
.bl::before{background:#1C1A17;transform:translateX(-50%)}
.bl::after{background:#F1E6C8;margin-top:-3.5px;width:13px;height:17px;transform:translateX(-50%)}
.nar{position:absolute;left:-3px;top:-3px;background:#F2C230;border:3px solid #1C1A17;padding:3px 10px;font:700 13.5px/1.35 "Huninn"}
.blk{color:#D8362B;-webkit-text-stroke:3px #1C1A17;paint-order:stroke fill;position:relative}
.blk::before{content:attr(data-t);position:absolute;left:.055em;top:.06em;z-index:-1;color:transparent;-webkit-text-stroke:3px #1C1A17;
  background:radial-gradient(circle,#2F6DB5 2px,transparent 2.6px) 0 0/6px 6px,#F1E6C8;-webkit-background-clip:text;background-clip:text}
```

### ④ 鋼筆墨線人物＋漫畫符號（emanata）

人物是圓頭、點眼、粗細一致的 2.4–3px 圓頭墨線；四肢是「黑粗線上再疊一條細一點的色線」＝有輪廓的肢體。情緒與動作一律用符號畫出來：速度線、汗滴、驚嘆號、星星、水花、塵雲。格與格之間可以有「變化」——腳印一格比一格大、同一個角色每格換一個地方。

```js
// 有輪廓的肢體：先畫 w+3.2 的墨線，再疊 w 的網點色線
function limb(pts,w,fill){const d='M'+pts.map(p=>p.join(' ')).join(' L');
 return `<path d="${d}" fill="none" stroke="#1C1A17" stroke-width="${w+3.2}" stroke-linecap="round" stroke-linejoin="round"/>
         <path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;}
// 速度線：n 條水平短線，長短交錯
function speed(x,y,n,len){let g='';for(let i=0;i<n;i++)g+=`<path d="M${x} ${y+i*7} h${-(len-i%2*8)}" stroke="#1C1A17" stroke-width="2.2" stroke-linecap="round"/>`;return g;}
```

### ⑤ 結尾簽名與版權行

一版故事最後要「收」：最後一格之下一條細線，左邊是連載名＋期數＋©年份，右邊是紅色的「完」與畫家手寫簽名。報頭的期數、日期、售價和結尾簽名一起，讓它讀起來像一張真的報紙。

```html
<div class="fin"><span>〈阿步〉第 1,457 期 ©1966–2027 阿步童鞋</span><b>完</b><i>再來</i></div>
<style>.fin{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid #1C1A17;font:600 12px "Shantell Sans"}
.fin b{font:900 24px "Noto Serif TC";color:#D8362B;-webkit-text-stroke:1px #1C1A17}</style>
```

## 色彩系統

| 角色 | hex | 用途 | 約略比例 |
|---|---|---|---|
| 泛黃新聞紙 | `#F1E6C8` | 格子底、氣球、說明框內底 | 40% |
| 報紙頁邊 | `#E4D3A8` ＋墨 7% 細網點 | 格子以外的頁面 | 20% |
| 墨 | `#1C1A17` | 格框、墨線、字 | 12% |
| 紅 | `#D8362B` | 主角的鞋、標題字、重點 | 8% |
| 黃 | `#F2C230` | 旁白框、按鈕、黃 50% 網點地 | 8% |
| 藍 | `#2F6DB5` | 天空 25%、水 50%、條紋衫 | 8% |
| 疊色（網點） | 紅＋黃／藍＋黃／紅＋藍 | 膚色、橘、綠、紫 | 4% |

規則：任何新顏色都必須能用「三色 × 25／50／100%」疊出來；要更深就加墨網點，不准調色。

## 字體系統

- 標題塊狀字：Noto Serif TC 900（中文）＋ Rye（拉丁副標，木刻字味）。字級 clamp(76px,13vw,168px)，3px 墨描邊。
- 對白與內文：Huninn（粉圓，手寫圓體，繁中）；fallback LXGW WenKai TC。對白 15px/1.35 粗 700；說明 14.5px/1.65。
- 報頭、版權行、英文手寫：Shantell Sans 600，12px，全大寫、字距 .06em。
- 說明文字第一個字放大 1.5em、紅字墨描邊（副刊的首字裝飾）。

## 版面與網格

- 版面最大寬 1120px，外面是報紙頁邊色。6 欄 grid、格溝 14px；格子比例用 `aspect-ratio` 指定，橫幅格 800/250，一般格 200/230。
- 一排的格子高度要相等（用比例算：4 欄寬 400/230 ＝ 2 欄寬 200/230）。
- 不旋轉格子；旋轉只給狀聲字（−12°）與被選中的按鈕（−3°）。
- ≤860px：兩欄；≤560px：單欄，氣球縮字。

## 元件配方

- **導覽（對白氣球導覽）**：主角固定在左下角，頭上一顆橢圓氣球「欲去佗位？」，選項是氣球裡的手寫字，現用頁黃底墨框、轉 −3°。點選後主角先走出畫面再換頁。
- **按鈕**：黃底 3px 墨框＋4px 實心墨影，按下位移 3px（凸版的壓印感）。
- **卡片＝格子**：商品一格一雙，旁白框寫「第 N 號」，格下說明寫名稱、年紀、號數、價格。
- **表格**：格線 1.6px 墨、表頭黃、偶數列藍 25% 網點。
- **優惠券**：3px 虛線框＝「剪下來」。
- **footer**：雙線上框，寫地址電話與「版式做法來源」。

## 動效規則

| 類型 | 做法 | 觸發 | 時間／easing | reduced-motion |
|---|---|---|---|---|
| ambient 環境 | 雲左右飄、招牌晃、太陽慢轉、雨絲 steps(3)、導覽主角眨眼 | 持續 | 雲 7s ease-in-out alternate；晃 3.6s；太陽 30s linear；雨 .6s steps(3) | 全部停在第一格 |
| input 輸入 | **放大鏡看網點**：游標在格子上，一個 116px 圓形鏡片把該格的 CSS 網屏放大 3 倍（offset＝游標×(1−k)） | pointermove（rAF 節流，<16ms） | 即時 | 保留（使用者自己在動），資訊不變 |
| transition 轉場 | 跨文件 View Transitions：新的一版由右邊 clip-path 蓋進來，舊的一版往左退 6%、變暗；報頭 `view-transition-name:mast` 不動。同頁篩選與換格用 `document.startViewTransition` | 點導覽／篩選／挑事件 | .5s cubic-bezier(.7,0,.2,1) | 直接換頁 |
| signature 簽名 | **出格**：首頁最後一格裡的主角抬腿跨過黑框、走出格子，沿格溝 FLIP 到左下角變成導覽（走路兩格 140ms 交替） | 第六格 70% 進入視窗（IntersectionObserver，只一次） | 跨框 700ms ease-in-out＋走位 1500ms cubic-bezier(.45,0,.3,1) | 主角直接站在導覽位 |

自我限制：不用淡入、不用滾動揭示——副刊是一整版同時印好的，東西不會「浮現」，只會「被畫出來」或「走出來」。

### motion-library 元件表（v1.99.0 @73a2af77c，`MotionLib.prompt(id)` 可取開發 Prompt）

| ID | 名稱 | 頁 | 參數 | 種類 | 承載什麼／為什麼適合 |
|---|---|---|---|---|---|
| BG-B-19 | Line Burst | index 報頭 | colors {primary #D8362B, secondary #2F6DB5, bg #F1E6C8}, duration 5, density .9, seed 1966 | ambient | 從標題中心往外射的短墨線＝漫畫的「集中線」；原始碼零漸層零發光，只有實心線段，合特徵②④ |
| BG-A-34 | Halftone Boom | xie「新到貨！」 | colors {#D8362B, #F2C230, #F1E6C8}, duration 4, density .9, seed 3 | ambient | 爆炸框裡的網點脈動＝副刊的「POW」格；網點合特徵②（框內有一層淡亮斑，屬元件自帶，面積小可接受） |
| TXT-A-03 | Stamp In | xie 量腳券 | text 量腳免費, colors {#D8362B, #1C1A17, #F1E6C8}, duration 1.6, loop false, seed 83 | transition（一次性） | 橡皮章蓋上優惠券＝報紙剪角券的「已核」章；只播一次 |
| SHP-17 | Shape Explosion | tsoh 出刊 | colors {#D8362B, #F2C230, #F1E6C8}, duration 1.4, loop false, seed＝這一版的雜湊 | transition | 按「出刊！」時彩紙片炸開 1.6 秒再讓出第五格；原始碼零漸層，純平塗小形 |
| TXT-A-01 | Word Burst | tsoh 出刊 | text 出刊啦！, colors {#D8362B, #2F6DB5, #F2C230}, duration 1.5, loop false, seed 1457 | transition（一次性） | 擠出厚度的字從中心炸出＝漫畫狀聲字；黃底讓字色自動為近黑 |

掛載規則：等 `document.fonts.ready`；離開視窗 `destroy()`、回來重掛；一次性元件第一次播、之後 `seek(1)`；canvas `aria-hidden`，容器保留 HTML 標題 `.ml-fb`；reduced-motion 背景 `seek(.35)`、文字 `seek(1)`；同畫面同時運轉 ≤2 個。元件不是簽名。

## 插畫與圖像風格

- 全站零點陣圖。人物、店面、鞋、雲、水花全是 SVG 字串生成器（同一支在建置期與瀏覽器共用）。
- 人物比例 3.5 頭身；頭是正圓、點眼、臉頰紅 25% 網點；主角永遠穿同一雙紅鞋（品牌的視覺錨點）。
- 背景只畫到能講清楚「在哪裡」：一排窗、一棵樹、一張圓桌、一條水平線。天空與地面交給 CSS 網屏。
- 陰影只能是腳下一塊墨 25% 網點橢圓。

## Logo 與 Favicon 設計指南

- Logo：黃 50% 網點方框裡放主角半身＋右邊塊狀字品牌名（紅字墨描邊）＋Rye 英文副標，外框 5px 墨。
- Favicon：黃底、上緣一排紅網點、一隻紅鞋（墨描邊）——縮到 16px 仍看得出是「一隻鞋」。

## Do & Don't

- Do：讓每一格都有一個人在做一件事；讓說明寫在格子下面；讓色層對不準一點點。
- Do：狀聲字用黃字＋墨描邊＋紅色硬影，轉 −12°。
- Don't：漸層、模糊陰影、玻璃擬態、圓角卡片陣列——副刊印不出來。
- Don't：Lichtenstein 式的單格巨大網點（那是普普藝術）；本風格的網點小（5–6px）、格子多。
- Don't：借用任何既有漫畫人物（Little Nemo、Yellow Kid、Krazy Kat…）；角色一律原創。
- 去AI化：不要紫藍漸層 hero、不要置中三卡片、不要 emoji icon、不要「EST. 19xx」徽章、不要 Lorem ipsum。

## 頁面骨架範例

```html
<div class="sheet">
  <div class="folio"><span><b>某某報</b>・禮拜日兒童版</span><span>第 一 版・日期</span><span>每份 五角</span></div>
  <header class="mast"><h1><span class="blk" data-t="品牌">品牌</span><span class="sub">Latin Sub</span></h1><p class="tag">一句話介紹</p></header>
  <section class="strip">
    <figure class="cell" style="grid-column:span 4">
      <div class="panel" style="--ar:400/230">
        <div class="tint"><i class="sky bd tn-b25" style="height:66%"></i><i class="floor bd tn-y50" style="height:34%"></i></div>
        <svg class="ink" viewBox="0 0 400 230" preserveAspectRatio="xMidYMax slice"><!-- 人物與場景 --></svg>
        <p class="nar">一九六六年・某街</p>
        <p class="bl" style="right:2%;top:14%;--tx:62%">對白寫在這裡</p>
      </div>
      <figcaption class="cap">說明文字寫在格子下面。</figcaption>
    </figure>
    <!-- 其餘格子 span 2 … 最後一格 span 6 -->
  </section>
  <div class="fin"><span>〈連載名〉第 N 期 ©年份</span><b>完</b><i>簽名</i></div>
</div>
```

## 技術實作與相容性

| 技術 | 用途 | 支援現況（查證來源） | 不支援時 |
|---|---|---|---|
| CSS `radial-gradient` 程序化網屏（A 渲染層） | 特徵②：所有網點地色、標題網點影、表格網點列、放大鏡（同一組變數 `--k` 放大 3 倍） | Baseline Widely available（MDN `radial-gradient()`）；`background-clip:text` 需 `-webkit-` 前綴並列 | 網點變成紙色平塗，圖仍可讀 |
| View Transitions API（B 動效層） | 跨文件 `@view-transition{navigation:auto}` 翻版、同頁 `document.startViewTransition` 篩選與換格 | 跨文件：Chrome／Edge 126+、Safari 18.2+；Firefox 144 起部分支援、仍為 Limited availability（caniuse cross-document-view-transitions；web-features explorer）。同頁 VT 已 Baseline newly available（web.dev） | 以 `'onpagereveal' in window` 偵測；不支援時改用 WAAPI 把一張新聞紙由右蓋過來（380ms），到站再往左拉開 |
| `text-wrap: balance`／`pretty`（C 版面層） | 特徵③：對白氣球裡的手寫字上下行等長；說明文字避免孤字 | Chrome／Edge 114+、Firefox 121+、Safari 17.5+（Chrome for Developers〈CSS text-wrap: balance〉；caniuse text-wrap-balance） | 一般折行，氣球仍置中 |

其他：SVG `<pattern>` 網點（插畫內小色塊）、IntersectionObserver（出格觸發、元件掛載）、sessionStorage（畫一格 → 首頁「你上次畫的那一版」）、URL hash 序列化（`#s=名~腳長~事.事.事.事`）、FNV-1a（量腳券號）。

效能實測（建置期）：index 約 162KB、xie 約 102KB、tsoh 約 122KB（皆含 52KB motion-library 子集與全部 inline SVG），≤350KB。首屏 JS 只做放大鏡綁定與元件排程（無迴圈繪圖，估計遠低於 100ms；建置環境無真實瀏覽器，未做 DevTools 實測，僅以 jsdom 跑通全部腳本）；環境動效全為 CSS transform，合成層執行。motion-library 子集由 `tools/ml-prune.js`＋`motion-player.js`＋terser 5.36 產生，`tools/ml-smoke.js` smoke ok（26,709 draw calls）。
