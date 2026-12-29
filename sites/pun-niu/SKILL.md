---
name: corita-supermarket-pop-serigraph
description: Corita Kent's 1960s Immaculate Heart pop serigraphs as a web style — supermarket lettering cropped with a cardboard finder, blown up until it bleeds off the sheet, bent like a warped photostat, and screen-printed in transparent day-glo inks that overprint into third colours, with a small handwritten sentence running across a flat colour band.
---

# Corita 超市普普絹印 Corita Kent Supermarket Pop Serigraph — 風格規格書

> 範例站：分糧所 PUN-NIÛ-SÓO 臺中南區食物銀行（`sites/pun-niu/`）。本規格不綁產業：任何「把日常現成的字與包裝重新說成一句話」的題材——社區組織、合作社、雜貨店、獨立書店、教會與廟宇的活動、學校美術社、募款與志工招募——都能用。

## 設計哲學

Corita Kent（1918–1986，修女名 Sister Mary Corita）1947–1968 年在洛杉磯 Immaculate Heart College 教書、1964 年起主持美術系。1960 年代她把學校對面 Market Basket 超市丟出來的招牌、傳單、包裝上的字撿回來，放大、裁切、扭彎，再加上一句聖經、e. e. cummings、Camus 或民權運動的話，絹印成海報。到 1967 年前，她每年八月用三週在學校絹印教室跟學生與其他修女一起印完一整年的作品；1964 年 Mary's Day 遊行，學生舉的牌子也是用超市海報做的。

她的方法來自兩件小東西：

1. **finder 取景框**——一張挖了長方形洞的紙板或空的 35mm 幻燈片框（見 Corita Kent & Jan Steward《Learning by Heart》1992）。拿它對著世界看，把一個東西從脈絡裡切出來，只剩形、色與字的局部。
2. **絹印的透明墨**——一版一色、平塗、會疊。兩版重疊處是第三種顏色，不是陰影也不是漸層。

所以這個風格的情緒不是「復古」也不是「普普的冷嘲」，而是**快樂的挪用**：商業字被裁到認不出來的時候，反而開始說別的話。網頁實作的三個判準：

- 字比圖重要，而且字是**被裁過**的，永遠不完整。
- 所有顏色都是墨，墨與墨之間只會相乘（multiply），不會互相遮蓋。
- 一定有一句手寫的、小小的、很長的話，像在大字旁邊低聲補一句。

## 本風格的 5 個不可省略特徵

### ① 用取景框裁下的商品字，放大到出血

字來源必須是「現成的商業字」：包裝、招牌、傳單、價卡的口氣（品牌名、ENRICHED、SALE、加量不加價…）。用一個 4:5 的框裁下一小塊，放大到填滿版面，**框邊切過字的中間**——海報上永遠不出現一個完整、置中的單字。

```html
<!-- 同一張字牆，用 viewBox 當取景框；preserveAspectRatio slice 讓裁切出血 -->
<svg class="lay ink" viewBox="560 300 300 375" preserveAspectRatio="xMidYMid slice" style="color:#FF3D8B">
  <g fill="currentColor"><!-- 與框相交的那幾行包裝字 --></g>
</svg>
```
```css
.poster{position:relative;aspect-ratio:4/5;overflow:hidden;container-type:inline-size}
.poster .lay{position:absolute;inset:0;width:100%;height:100%}
/* HTML 版：巨字故意溢出列高 */
.need .w{font:900 clamp(120px,19vw,300px)/1 "Noto Sans TC";white-space:nowrap;margin:0 0 -.18em -.06em}
```

### ② 透明螢光墨疊印：四墨＋紙，只會相乘

色票鎖死四墨一紙一深字：螢光粉 `#FF3D8B`、檸檬黃 `#FFE01A`、鈷藍 `#2F5BEA`、橘 `#FF7A1A`，紙 `#FFFDF5`，深字 `#1E1A3A`（只給小字與線）。每一版墨都 `mix-blend-mode:multiply`；重疊處自然變成紅（粉×黃）、墨綠（藍×黃）、紫（粉×藍）。**零漸層、零陰影、零半透明淡色**——要淡就是換墨，不是調 opacity。

```css
:root{--paper:#FFFDF5;--pink:#FF3D8B;--yel:#FFE01A;--blue:#2F5BEA;--org:#FF7A1A;--ink:#1E1A3A}
.ink{mix-blend-mode:multiply}
.poster{isolation:isolate} /* 疊印只在這張紙裡發生 */
```

### ③ 手寫的小字長句

大字旁邊永遠有一句手寫的話：小（16–25px）、長（一整句）、略歪（−1.5° 到 −4°），深字色，常壓在一條色帶上。拉丁字用 Caveat，中文用霞鶩文楷 TC（LXGW WenKai TC）。署名一律小寫＋年份。

```css
.hand{font:500 clamp(19px,1.9vw,25px)/1.25 "Caveat","LXGW WenKai TC",cursive}
.poster .pline{position:absolute;left:7%;right:10%;bottom:12%;font-size:7.4cqi;transform:rotate(-2deg)}
.sig{font:700 22px/1 "Caveat",cursive;transform:rotate(-4deg)} /* pun-niu 2026 */
```

### ④ 字形是彎的：像被折過的相紙

Corita 把字拍成相片再彎、再折、再印，所以字的基線會波動、筆畫會被拉長。網頁上用 SVG `feTurbulence`＋`feDisplacementMap`，**頻率很低、振幅中等**（不是故障藝術的碎裂）：

```html
<filter id="warp" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="536" y="276" width="348" height="423">
  <feTurbulence type="fractalNoise" baseFrequency="0.0042 0.0125" numOctaves="1" seed="4" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="24" xChannelSelector="R" yChannelSelector="G">
    <animate attributeName="scale" values="16;34;16" dur="9s" repeatCount="indefinite"/>
  </feDisplacementMap>
</filter>
```
規則：`baseFrequency` 的 y 約為 x 的 3 倍（字被橫向拉、縱向起伏）；`scale` 18–34 個使用者單位；`numOctaves` 固定 1。濾鏡範圍**一定要設成取景框大小**，否則放大時會把整面字牆送進濾鏡。

### ⑤ 斜色帶分區＋角落署名

畫面以一到兩條**寬的、斜的、平塗的色帶**分區（−9° 到 +6°，佔高 20–35%），色帶也是一版墨、也 multiply。手寫句通常壓在色帶上或緊鄰色帶；右下角小寫署名＋年份。

```css
.band{position:relative;isolation:isolate}
.band>.bar{position:absolute;left:-10%;right:-10%;top:var(--t,30%);height:var(--h,38%);transform:rotate(var(--r,-4deg));z-index:-1;mix-blend-mode:multiply}
```
```html
<section class="band"><i class="bar" style="background:#FFE01A;--r:-3deg" aria-hidden="true"></i>…</section>
```

## 色彩系統

| 色 | hex | 用途 | 面積 |
|---|---|---|---|
| 紙 | `#FFFDF5` | 所有底 | 40–50% |
| 螢光粉 | `#FF3D8B` | 主墨：裁切字、現用狀態、主按鈕 | 15–20% |
| 檸檬黃 | `#FFE01A` | 色帶、hover、選取 | 15% |
| 鈷藍 | `#2F5BEA` | 第二墨：大數字、標題 | 12–15% |
| 橘 | `#FF7A1A` | 第四墨：點綴、按下 | 5–8% |
| 深字 | `#1E1A3A` | 小字、框線 3px、手寫句 | 8% |

疊印產生的第三色（紅、墨綠、紫）不另設 token，讓瀏覽器相乘出來。兩種墨在同一個元素時，**一定是兩個疊放元素**，不是一個 CSS 混色值。

## 字體系統

| 角色 | 字體 | 字重／字級 |
|---|---|---|
| 包裝字（中） | Noto Sans TC | 900；裁切字 120–300px、標題 40–86px |
| 包裝字（拉丁） | Bowlby One | 400；38–112px、全大寫 |
| 廣告花體 | Shrikhand | 400；70–250px，「Sale」「Sweet」「Good」 |
| 手寫句（拉丁） | Caveat | 500/700；19–25px |
| 手寫句（中） | LXGW WenKai TC | 400/700；16–44px |
| 內文 | Noto Sans TC | 500；15–16px／1.75 |

標題行高 .9–1，字距 −.02em。內文不要用花體與手寫。全部從 Google Fonts 載入，`display=swap`。

## 版面與網格

- 首屏：左 1.7fr 字牆＋取景框，右 1fr 海報（4:5）＋手寫說明。≤1000px 上下疊。
- 區塊以斜色帶分區，不用卡片與陰影；分隔只用 3px 深字實線。
- 巨字可以溢出它的列（`overflow:hidden` 在列上，字本身不縮）。
- 旋轉角：手寫 −1.5° 到 −4°、色帶 −9° 到 +6°、價卡 hover −6°。
- 留白：區塊上下 60–90px，側邊 `clamp(16px,3vw,44px)`。

## 元件配方

- **導覽（貨架價卡）**：右側固定 96px 欄，上方 logo，一條 10px 深色「貨架邊條」，下面吊著三張價卡（直排粗黑字＋小號拉丁英文、頂端打一個孔）。現用頁兩版墨（黃＋粉斜條）錯位疊印在卡上；hover 只上黃墨並以 `cubic-bezier(.3,1.6,.5,1)` 晃 −6°。≤860px 改為底部橫條。
- **按鈕**：3px 深框、零圓角、紙底；主按鈕粉墨；hover 旋 −2°，不放陰影。
- **選墨**：54px 方塊、底色就是墨本身；選中旋 −8° 並加外框。
- **表單**：2.5px 深框、零圓角、紙底；勾選的品項底變黃並歪 −2°。
- **頁尾**：3px 上框，一條 44px 黃色帶斜 −1.6° 壓在標題列下。

## 動效規則

| 種類 | 本站實作 | 觸發 | 時長／曲線 | reduced-motion |
|---|---|---|---|---|
| ambient | 海報上的字以 SMIL 在 `feDisplacementMap scale` 16↔34 間呼吸；首頁取景框閒置 4.2 秒後自己在字牆上慢慢逛（Lissajous） | 無 | 9s 線性往返；逛 0.13／0.17 Hz | SMIL 全部 `pauseAnimations()`，框停在原位 |
| input | 取景框跟著游標（首頁）／點擊與拖曳（印海報頁），海報上的「下一版」同一幀換 viewBox；價卡 hover 上墨晃動；需求列 hover 巨字換墨位移 | pointer／鍵盤 | 每 rAF 一次（<16ms）；晃動 .18s `cubic-bezier(.3,1.6,.5,1)` | 照常（使用者自己在動），晃動改瞬間 |
| transition | 每一版墨以 `@starting-style` 從錯位處落下（新插入元素即觸發，不寫 JS 動畫）；結果與大圖 `<dialog>` 以 `transition-behavior:allow-discrete` 進出；換頁時粉、黃兩條斜色帶壓過畫面 | 載入／印這版／開 dialog／點連結 | 落版 .62s `cubic-bezier(.2,1.4,.4,1)`、每版延遲 130ms；色帶 .34s | 落版無轉場直接出現；色帶不出現、直接換頁 |
| signature | **取景成版 finder-to-poster**：同一張字牆，取景框裁到哪裡、右邊海報就同步把那塊放大到出血、彎曲、以墨色疊在已印的版上 | pointer／鍵盤 | 即時 | 框不自己逛，但輸入照常 |

自我限制：不用淡入當主轉場、不用捲動揭示、不用跑馬燈；淡出只在 dialog 的 discrete 轉場中當配角。

### motion-library 元件表（PLAYBOOK §2.8，版本 1.95.0 @603d159dd）

| 頁 | ID | 名稱 | 參數 | 角色 | 承載什麼／為什麼適合 |
|---|---|---|---|---|---|
| index | TXT-B-19 | Text Flag | text「分糧所」、colors {primary #FF3D8B, secondary #2F5BEA, bg #FFFDF5}、duration 2.6、loop false、intensity 1.2、seed 1999、16:9 | transition（一次性） | 店名像被風吹動的布條逐字起伏、最後停平——呼應特徵④「彎的字」，而且是平塗、無陰影的字 |
| index | SHP-07 | Wobble | colors {primary #FF3D8B, secondary #FFE01A, bg #FFFDF5}、duration 6、loop true、intensity 1.1、seed 310、1:1 | ambient | 「一週，一袋」旁一顆會晃的粉紅平塗圓——像手刮絹印的大圓點，邊緣不完美；零漸層零陰影 |
| poster | TXT-B-07 | Text Kaleido | text「剪一句」、colors {primary #FF3D8B, secondary #2F5BEA, bg #FFFDF5}、duration 2.2、loop false、seed 7、16:9 | transition（一次性） | 標題以粉、藍兩色旋轉副本收攏成一個字——像好幾版沒對準的墨收成一版，是特徵②的預告 |
| poster | BG-B-19 | Line Burst | colors {primary #FF7A1A, secondary #FF3D8B, bg #FFFDF5}、duration 5、loop true、density .8、seed 2026、1:1 | ambient | 結果視窗裡海報背後的放射短線——超市「特價」爆炸框的語彙，平色、無模糊 |
| need | TXT-A-09 | Giant Scroll | text「這週缺米」、colors {primary #2F5BEA, secondary #FF3D8B, bg #FFFDF5}、duration 2.4、loop false、seed 52、16:9 | transition（一次性） | 巨大空心字列左右滑過出血、中央落定標題——就是特徵①「放大到出血的商品字」 |

元件的開發說明見元件庫 `MotionLib.prompt(id)`。嵌入：`tools/ml-embed.js` 產生各頁子集後，清空 hint／role 說明字串並以 terser 壓縮（約 138KB／頁），`tools/ml-smoke.js` 通過。掛載照 `sites/ka-to` 的包裝：`document.fonts.ready` 後掛、離屏 `destroy()`、一次性元件只播一次、canvas `aria-hidden`、原 HTML 標題留在 `.ml-fb`、reduced-motion 背景 `seek(.35)`／文字 `seek(1)`。同一畫面同時運轉 ≤2 個。

## 插畫與圖像風格

**沒有插畫，只有字與平塗形。** 字牆由 15 件虛構包裝組成：每件是一塊平塗的形（長方、罐、吐司、圓、特價爆炸框）＋2–3 行包裝字，形與字各是一版墨。三條貨架邊條是色帶。所有東西都在 SVG 裡、全部 multiply。海報只取字（形不進海報），所以海報純粹是「被裁過的字疊在一起」。

歷年海報以年份為 seed（xorshift＋FNV-1a），在同一面字牆上隨機裁 2–3 版、隨機斜帶角度，28 張全部即時生成，同一年永遠同一張。

## Logo 與 Favicon 設計指南

Logo：一張 35mm 幻燈片框（白框、圓角窗）裡，一顆黃圓與一片粉紅形疊印，中間一個藍色「分」字——取景框＋疊印＋裁切字三件事全在 64px 裡。Favicon：同一個框，只留黃、粉兩顆圓的疊印。零漸層、零陰影。

## Do & Don't

**Do**
- 用真的（或可信的虛構）包裝口氣當字源，裁過再用。
- 每個色塊都 multiply，讓疊印自己產生第三色。
- 每一屏都有一句手寫長句。
- 濾鏡範圍限制在裁切框，彎字的頻率保持很低。

**Don't**
- 不要完整、置中、乾淨的大標（那是瑞士或普普藝術，不是 Corita）。
- 不要 Lichtenstein 網點、Warhol 重複格——那是另一條普普支線。
- 不要漸層、陰影、玻璃、霓虹發光。
- 不要把手寫句做成大標，手寫永遠是小聲的那一句。
- 不要直接用真實品牌的商標字——範例站全部是虛構品牌。
- 去AI化：禁紫藍漸層 hero、禁置中三卡片、禁 emoji icon、禁 Lorem ipsum、禁「EST. 19xx」徽章。

## 頁面骨架範例

```html
<nav class="rail"><a class="logo" href="index.html">…</a><span class="strip"></span>
  <a class="tag" href="index.html" aria-current="page"><i class="a"></i><i class="b"></i><b>分糧所</b><small>HOME</small></a>
  <a class="tag" href="poster.html"><i class="a"></i><i class="b"></i><b>剪一句</b><small>PRINT</small></a>
</nav>
<main>
 <section class="hero">
  <div class="wall" id="wall"><svg viewBox="0 0 1600 1000"><!-- 字牆 --></svg>
   <div class="finder" id="finder" tabindex="0" role="slider" aria-label="取景框"></div></div>
  <div class="poster" id="hp">
   <i class="pband ink bg-yel" style="--r:-9deg"></i>
   <svg class="lay ink drop" viewBox="400 20 300 375" style="color:#2F5BEA">…</svg>
   <svg class="lay ink" viewBox="560 300 300 375" style="color:#FF3D8B">…</svg>
   <p class="pline hand">好的東西要分出去，才會變多。</p><span class="psig sig">pun-niu 2026</span>
  </div>
 </section>
 <section class="band"><i class="bar" style="background:var(--yel)"></i><h2>今天開著嗎</h2>…</section>
</main>
```

## 技術實作與相容性

### 1. `mix-blend-mode: multiply` 疊印（A 渲染層「mix-blend-mode / backdrop-filter 疊印」）

承載特徵②：字牆每件包裝的形與字、海報每一版、色帶、價卡現用態，全部以 multiply 相乘；`isolation:isolate` 把疊印關在各自的紙裡。查證：caniuse〈Blending of HTML/SVG elements〉Chrome／Edge 79+、Firefox 32+ 完整支援，Safari 列為 partial（7.1 起；部分混合模式在特定元素上有差異，multiply 在 HTML 與 SVG 元素上可用）。**fallback**：不支援時各版墨照常不透明疊放，上層蓋下層——畫面仍可讀，只是少了第三色。

### 2. SVG `feTurbulence`＋`feDisplacementMap`＋SMIL `<animate>`（A 渲染層「SVG filter」）

承載特徵④與 ambient：每一版的扭字濾鏡範圍設為該版的裁切框（`filterUnits=userSpaceOnUse`），所以放大四倍也只處理一塊；`<animate>` 讓 scale 呼吸。查證：MDN〈feDisplacementMap〉Baseline Widely available（2015-07 起）；Firefox 有一個 displacement map 來自 SourceGraphic 時失敗的已知 bug（Bugzilla 1883933），本站的 map 來自 feTurbulence，不受影響。**fallback**：不支援濾鏡時字是直的（仍是裁切與疊印）；reduced-motion 或海報離開視窗時 `pauseAnimations()`。

### 3. `@starting-style`＋`transition-behavior: allow-discrete`（B 動效與時間軸層）

承載 transition：每一版墨是「新插入的元素」，用 `@starting-style{.drop{translate:var(--fx) var(--fy);opacity:0}}` 從錯位處落下，不寫任何 JS 動畫；`<dialog>` 以 `overlay`／`display` 的 discrete 轉場進出。查證：web.dev〈Now in Baseline: animating entry effects〉2024-08：Chrome／Edge 117、Firefox 129、Safari 17.4 起 Baseline Newly available；MDN〈transition-behavior〉Baseline 2024。**fallback**：不支援時版與視窗直接出現，資訊零損失。

### 其他

- 取景框：Pointer Events＋`setPointerCapture`、鍵盤方向鍵／＋－／Enter，全部有替代。
- 狀態：`#p=x.y.w.墨_…~句~署名` 可分享；`sessionStorage` 把上次那張帶回首頁；認捐碼 FNV-1a。
- 效能（建置實測）：index 181KB、poster 184KB、need 284KB（皆含約 138KB motion-library 子集，≤350KB）；首屏 JS 只做字牆插入後的事件綁定與一次 viewBox 計算；同畫面運轉的 motion-library 元件 ≤2。
- 無 JS：字牆、海報（建置期即已產生 SVG）、需求表、歷年海報全部可見；取景框隱藏。
