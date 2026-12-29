---
name: de-stijl-counter-composition-elementarism
description: A De Stijl Elementarist web style after Theo van Doesburg's 1924–25 Counter-Compositions and the 1926–28 Café Aubette interiors — primary-colour planes and unequal black bars turned 45° and cropped by the frame, an unfolded-room elevation as the hero, a 5×5 square-module display alphabet, and a scroll-driven 0°→45° "counter-turn" signature.
---

# 風格派・杜斯伯格反構成（De Stijl — Van Doesburg Counter-Composition / Elementarism）

> 示範站：斜廳舞場 TSHIÂ-THIANN（高雄鹽埕社交舞教室，`sites/tshia-thiann/`）。
> 本 SKILL 是全館第二個風格派站。第一站 `compositie-optiek` 是**蒙德里安正交半身**（0°、展廳灰、Three.js 展示台）；本站是**杜斯伯格反構成半身**：同一套三原色與黑帶，整張轉 45°，而且不掛在牆上——它就是牆、天花板和地板。

## 一、設計哲學

1. **斜線是時間。** 1924 年前後蒙德里安與杜斯伯格為了一條斜線分手：前者堅持只有水平與垂直（平衡、靜止），後者把構成轉 45°（Counter-Composition 系列 1924–25），1926 年在《De Stijl》發表〈元素主義〉宣言，主張斜線把時間與運動帶進畫面。本風格站在杜斯伯格這邊：**所有色面都斜，資訊欄才直。**
2. **構成是房間，不是畫框。** 1926–28 年杜斯伯格與 Hans Arp、Sophie Taeuber-Arp 改造史特拉斯堡 Café Aubette，舞廳「Ciné-dancing」的牆與天花板被畫成一張連續的斜構成；他的色彩設計圖是把房間攤平的展開圖。本風格的首屏就是一張展開圖。
3. **直的留給要讀的東西。** 課表、價目、表單、正文保持正交（蒙德里安的規矩），被斜構成框住、切過。斜與直的對比就是本風格的張力。
4. **零修飾。** 沒有漸層、陰影、圓角、半透明、照片。只有矩形、平塗、黑帶。
5. **文案直白像說明書。** 「紅是斜牆，藍是斜中心，黃是舞程線。」不抒情。

## 二、本風格的 5 個不可省略特徵

拿掉任何一項，就退化成「一般的蒙德里安色塊站」或「隨便的幾何站」。

### ① 45° 反構成：只有矩形，整張轉 45°，被頁框裁成三角與五邊形

色面本身永遠是矩形；斜是整組一起轉出來的，邊框把它們切成三角形、梯形、五邊形。不准畫三角形——三角形只能是「被裁出來的」。

```html
<svg viewBox="0 0 1200 760">
  <defs><clipPath id="room"><rect x="300" y="220" width="600" height="320"/></clipPath></defs>
  <g clip-path="url(#room)">
    <g style="transform-box:view-box;transform-origin:600px 380px;transform:rotate(45deg)">
      <rect x="-500" y="-500" width="2200" height="1760" fill="#111"/>   <!-- 黑底＝黑帶 -->
      <rect x="177" y="127" width="156" height="116" fill="#1C3F94"/>    <!-- 色面之間留 14px 黑帶 -->
      <rect x="347" y="127" width="206" height="116" fill="#F4F1EA"/>
    </g>
  </g>
</svg>
```

### ② 三原色＋三非色，平塗零漸層零陰影零圓角零透明

| 角色 | Hex | 用途 | 比例 |
|---|---|---|---|
| 粉白 white | `#F4F1EA` | 頁面底、多數色面 | 約 46% |
| 墨黑 black | `#111111` | 黑帶、正文、按鈕 | 約 22% |
| 紅 red | `#D8261C` | 斜牆 DW、主強調 | 約 10% |
| 黃 yellow | `#F2C318` | 舞程線 LOD、提示 | 約 9% |
| 藍 blue | `#1C3F94` | 斜中心 DC、次強調 | 約 8% |
| 灰 grey | `#B9B8B2` | 第三非色、停用、填空 | 約 5% |

```css
:root{--w:#F4F1EA;--k:#111111;--r:#D8261C;--y:#F2C318;--b:#1C3F94;--g:#B9B8B2}
*{border-radius:0!important}          /* 零圓角寫死 */
/* 禁：linear-gradient 色漸層、box-shadow 模糊、opacity 疊色、filter:drop-shadow */
```

狀態變化只能**整格換色**，用 `steps()`，不准漸變：`transition:background-color .1s steps(1,end)`。

### ③ 方格字母：5×5 模組的展示字＋粗黑體正文

杜斯伯格 1919 年設計過一套全由正方模組組成的字母（無曲線、無斜線、字寬一致）。本站以 5×5 格重建拉丁大寫與數字，用在店名、角度、單號、拍數；中文正文用 Noto Sans TC 900／400，拉丁小字用 Archivo 800 全大寫加寬字距。

```js
const F={D:'####.|#...#|#...#|#...#|####.',A:'#####|#...#|#####|#...#|#...#',N:'####.|#...#|#...#|#...#|#...#',S:'#####|#....|#####|....#|#####'};
function sq(t,h){let r='',x=0;for(const ch of t){const rows=F[ch].split('|');rows.forEach((row,y)=>{let s=-1;for(let c=0;c<=5;c++){const on=row[c]==='#';if(on&&s<0)s=c;if(!on&&s>=0){r+=`<rect x="${x+s}" y="${y}" width="${c-s}" height="1"/>`;s=-1;}}});x+=6;}
 return `<svg viewBox="0 0 ${x-1} 5" height="${h}" aria-hidden="true">${r}</svg>`;}   // 橫向連續格併成一個 rect
```

字級：展示字 22／26／44px（=模組 4.4／5.2／8.8px）；H1 clamp(28px,3.6vw,48px)；H2 clamp(26px,3.4vw,44px)；正文 16px／1.7；標籤 11px Archivo 800、字距 .22em。

### ④ 不等寬黑帶分割：色面頂到黑帶、不留白邊、不對稱

版面就是一張構成：容器背景黑、子格用 `gap` 露出黑帶，至少兩種黑帶寬（12px 與 6px），欄寬不等分（1.1fr / 1.9fr / .6fr），禁止等分三欄卡片。

```css
.grid{display:grid;background:#111;gap:12px;border:12px solid #111;grid-template-columns:1.1fr 1.9fr .6fr}
.grid>*{background:#F4F1EA;padding:22px 24px}
.grid>.r{background:#D8261C;color:#F4F1EA}
.cards{gap:6px}  /* 第二種黑帶寬 */
```

### ⑤ Aubette 展開圖：牆、地板攤平，構成跨過摺線連續

首屏不是一張畫，是一間被攤開的房間：中央地板、四邊各一面牆，面板之間留 8px 粉白縫當摺線，**同一張構成連續跨過所有摺線**（一個 `<g>` 被五個 clip 面板共用）。面板外側標「牆 A・樂台」這類短標籤，摺線端點加 26×3px 黑刻記。

```html
<clipPath id="room">
  <rect x="300" y="52"  width="600" height="160"/>  <!-- 牆 A -->
  <rect x="300" y="220" width="600" height="320"/>  <!-- 地板 -->
  <rect x="300" y="548" width="600" height="160"/>  <!-- 牆 C -->
  <rect x="132" y="220" width="160" height="320"/>  <!-- 牆 D -->
  <rect x="908" y="220" width="160" height="320"/>  <!-- 牆 B -->
</clipPath>
<g clip-path="url(#room)"><g id="turn">…一整張構成…</g></g>
```

## 三、色彩系統

見特徵②。補充規則：一個畫面中紅＋黃＋藍的總面積不超過 30%；每一種原色至少出現一次；兩塊同色色面不得共用一條黑帶。白字只放在紅、藍、黑上；黃與白、灰上一律黑字。

## 四、字體系統

- 來源：Google Fonts `Noto Sans TC`（400／700／900）、`Archivo`（500／700／800／900）；方格字母為站內 SVG 生成，不需字型檔。
- Scale：48 / 44 / 26 / 20 / 16 / 13 / 11px。中文標題 900、行高 1.15、字距 .02em；正文 400、行高 1.7。
- 數字（價格、格數）用 Archivo 900，`letter-spacing:-.01em`。

## 五、版面與網格

- 旋轉角度只有兩個：0°（資訊）與 ±45°（構成）。不得出現 15°、30° 等其他角度。
- 色面與黑帶永遠頂滿容器；留白只在色面「之內」（padding 22×24px），色面之間沒有白縫，只有黑帶。
- 首屏：展開圖佔左側約 75%，右側 260px 一個「轉身羅盤」說明 0° 與 45°。
- 固定導覽佔右上 150×150，內容區右側留 190px。
- ≤760px：多欄格改單欄，但仍保留 8px 黑帶；展開圖整體縮放不重排。

## 六、元件配方

- **導覽（對位羅盤 alignment-compass-nav）**：一個 150px 正方旋轉 45°、內以 6px 黑帶切成三格，分別是 DW 斜牆（紅）、DC 斜中心（藍）、LOD 舞程線（黃）；平時白底＋內側 8px 色條，現用頁整格填色，hover 換灰。文字反轉 −45° 保持水平可讀。≤860px 落成底部三格橫條。
- **按鈕**：墨黑底、白字、底部 6px 紅色內條；hover 整顆換藍、內條換黃（steps）。次按鈕白底 4px 黑框。
- **卡片（舞步卡）**：白底、左側一個 45° 小色方、名稱 900 字、入→出方向、格數；接不上的卡以 45° 灰白細斜紋（硬邊 repeating-linear-gradient，非漸變）提示。
- **表格（課表）**：黑底 12px gap 的 CSS Grid，一格一堂課整格填色；表頭白、時間欄白。
- **表單**：6px 黑框直角輸入框，focus 整格變黃，不用外光暈；錯誤訊息紅字。
- **Footer**：三格不等寬（2fr／1fr／1.3fr）白、藍、黑，以 12px 黑帶分開。

## 七、動效規則

本站四種動效各有一個自製實作；motion-library 元件為額外加上。所有切換用 `steps()` 或直接跳變——風格派沒有中間色。

| 種類 | 實作 | 觸發 | 時長／easing |
|---|---|---|---|
| 簽名 signature | **counter-turn 反構成轉身**：首屏展開圖整組由 0° 轉到 45°，右側羅盤的紅指針同步 | 捲動（scroll-driven，`animation-timeline:scroll(root)`、`animation-range:0 90vh`） | 線性、跟捲動 |
| 環境 ambient | 舞廳燈換色：三格色面每 2.4s 依序換紅→黃→藍 | 自動 | 7.2s `steps(1,end)` 循環 |
| 輸入 input | 游標經過哪一格，那一格立即換下一原色；排舞頁拖曳舞步卡、地板即時長出色面 | pointermove／Pointer Events | 0ms（直接改 fill） |
| 轉場 transition | 換頁紅黑黃三道色帶沿 45° 推過；排舞「放一遍」色面按拍逐段長出；報名單以 45° 斜切 clip-path 揭開 | 點內部連結／按鈕 | 320–480ms `steps(6,end)`；每拍 620ms |

降級（`prefers-reduced-motion: reduce`）：展開圖直接停在 45°，羅盤同時寫明 0° 與 45° 兩種狀態；燈不換色；換頁無色帶；「放一遍」直接畫出完整構成與結果；motion-library 背景 `seek(.35)`、文字 `seek(1)`。資訊零損失。

### motion-library 元件表（motion-library 1.96.0 @237a98fd2）

| ID | 名稱 | 頁 | 參數 | 承載什麼／為什麼適合 | 種類 |
|---|---|---|---|---|---|
| TXT-A-02 | Letter Sequence | index | text「地板上的三種顏色」、colors primary #D8261C／secondary #1C3F94／bg #F4F1EA、duration 1.6、loop:false、seed 1971、16:9 | 地板故事段標題逐字升起——像舞步一拍一字落地；純平面填字、無陰影發光，粉白底得近黑字 | transition |
| BG-B-23 | Line Tunnel | index | colors primary #F2C318／secondary #F4F1EA／bg #1C3F94、duration 9、intensity .7、seed 1926、1:1 | 茶舞面板裡一層層巢狀矩形邊框邊縮放邊微轉——矩形是本風格唯一形狀，轉動暗示反構成的斜；只有 strokeRect，無圓角無漸層 | ambient |
| TXT-B-33 | Text Spiral | figures | text「右轉・左轉」、colors primary #D8261C／secondary #1C3F94／bg #F2C318、duration 1.8、intensity .8、seed 1924、16:9 | 排舞頁標題字沿螺旋轉進來就位——就是華爾滋的右轉與左轉；平面填字，黃底得近黑字 | transition |
| TXT-A-40 | Blur Scatter | lessons | text「週六茶舞」、colors primary #F2C318／secondary #1C3F94／bg #D8261C、duration 1.6、intensity .8、seed 325、16:9 | 課表頁標題從四散的殘影聚攏——茶舞散場又聚場的人；殘影為硬邊多重副本，紅底得近白字 | transition |

選用前讀過原始碼：四個元件都不含 `rr()` 圓角、`shadowBlur` 或漸層；`colors` 三格只填本站色票。掛載照 `sites/ka-to` 的包裝（本站 `TT.ml`）：等 `document.fonts.ready`、離屏 `destroy()`、一次性文字 `loop:false` 進視窗播一次、canvas `aria-hidden`、原 HTML 標題 `.ml-fb` 掛載成功才視覺隱藏。開發 Prompt 出處：`MotionLib.prompt('TXT-A-02')` 等。

## 八、插畫與圖像風格

全站零點陣圖、零照片、零 `<img>`（logo 除外）、零曲線。所有圖像都是**矩形＋黑帶**：展開圖、地板平面、舞步卡色方、課表。舞步在地板上的表示法：每一步一塊 ±45° 色面（斜牆 +45°、斜中心 −45°），每一步結束處一條跨滿舞池的 14px 45° 黑帶——排完一面牆，地板自然長成一張反構成。

## 九、Logo 與 Favicon 設計指南

Logo：120×120 粉白底上，一個 80×80 黑方塊旋轉 45°，內以 6px 黑帶分成紅（大）、白、黃、藍、灰五格——就是一張最小的反構成。Favicon 同構 32×32，inline SVG data URI。禁止加圓角、陰影、字母描邊。

## 十、Do & Don't（含去 AI 化禁令）

- Do：整組轉 45°，讓邊框裁出三角形；黑帶至少兩種寬；每頁三原色都出現；資訊保持正交。
- Do：狀態切換整格換色、用 steps。
- Don't：畫三角形、圓、斜線條紋當裝飾（斜只能是整組轉出來的）；15°／30° 等其他角度；漸層、陰影、圓角、半透明；紫藍漸層、置中三卡片、emoji icon、EST. 19xx 徽章、Lorem ipsum。
- Don't：把蒙德里安格子當壁紙鋪滿整頁——那是 0° 半身，而且要有不對稱。

## 十一、頁面骨架範例

```html
<nav class="compass"><div class="dia">
  <a class="a1 on" href="index.html" aria-current="page"><span>首頁<i>DW 斜牆</i></span></a>
  <a class="a2" href="figures.html"><span>排舞<i>DC 斜中心</i></span></a>
  <a class="a3" href="lessons.html"><span>課表報名<i>LOD 舞程線</i></span></a><i class="gap"></i>
</div></nav>
<section class="scrub"><div class="stage" style="position:sticky;top:0;height:100vh">
  <svg class="hall" viewBox="0 0 1200 760">…展開圖（特徵⑤）…</svg>
</div></section>
<section class="grid" style="grid-template-columns:1.1fr 1.9fr .6fr">
  <div class="pl"><h2>一條線，兩個人吵翻了</h2></div><div class="pl">正文…</div><div class="pl r">直角讓人站好，斜角讓人走起來。</div>
</section>
<style>
.turn{transform-box:view-box;transform-origin:600px 380px}
@supports (animation-timeline:scroll()){.turn{animation:turn linear both;animation-timeline:scroll(root);animation-range:0 90vh}}
@keyframes turn{from{transform:rotate(0)}to{transform:rotate(45deg)}}
</style>
```

## 十二、技術實作與相容性

本站核心技術三項（ledger `tech`）：

1. **CSS scroll-driven animations（B 動效與時間軸層）**——承載簽名「反構成轉身」與特徵①。`animation-timeline:scroll(root)`＋`animation-range:0 90vh` 驅動 SVG `<g>` 的 `transform:rotate()`（`transform-box:view-box`、`transform-origin:600px 380px`）。查證：caniuse〈Scroll-driven animations〉列 Chrome／Edge 115+ 支援、Firefox 至 155 仍未支援；Chrome 開發者文件列 Safari 26；MDN `animation-timeline` 標為 Limited availability（非 Baseline）。Fallback：`@supports (animation-timeline:scroll())` 包住；不支援時 `CSS.supports` 偵測失敗，改以 `requestAnimationFrame` 節流的 scroll 監聽寫同一個 transform（效果相同、在主執行緒）。
2. **Pointer Events 拖曳排序（D 輸入與感測層「拖曳排序與物理拋擲」）**——承載 func 與特徵④：舞步卡從牌架拖進舞序，移動 6px 以上才算拖、否則視為點擊；`setPointerCapture`；`touch-action:pan-y` 讓手機仍能上下捲動；鍵盤以 button 的 Enter／Space 等效加入。Pointer Events Level 2 為 Baseline Widely available（MDN）。
3. **規則引擎／約束檢查（E 資料與生成層「約束求解／規則引擎」）**——承載 func：狀態（目前方向、已走格數、是否轉角）完全由舞序推得；每張卡即時檢查「入＝上一張出」「轉角需 ≥7 格」「非轉角步不得超過 9.5 格」，回傳可讀的理由；網址 `#r=NCRLWHK` 重放時逐張過規則，接不上即停。單號以 FNV-1a 32-bit 轉五位 base-32（`TT-XXXXX`）。

附帶（非核心）：SVG 方格字母生成（5×5 模組、橫向連續格合併 rect）；sessionStorage 帶舞序到首頁與報名頁（try/catch 包住，讀不到就不顯示）。

效能實測：三頁分別 121KB／123KB／117KB（含 motion-library 子集 89KB，皆 ≤350KB）；首頁展開圖 42 個 rect；排舞頁每拍重畫 ≤20 個 rect；同一畫面同時運轉的 motion-library 元件 ≤2（首頁 TXT-A-02 與 BG-B-23 分屬不同段落）。motion-library 子集：`tools/ml-embed.js` 產出後，建置期清空 `ADDED`／`REVISED` 兩張說明資料表（元件 metadata 與修訂紀錄，不影響繪製），以 terser 壓縮，`tools/ml-smoke.js` 對壓縮後檔案 `smoke ok`。

無 JS：支援 scroll-driven 的瀏覽器照樣轉身（純 CSS），不支援者停在 0°（構成仍完整）；方格字母退回同字的 Archivo 900 文字、所有正文、課表、價目可讀；排舞與報名需 JS（`<noscript>` 說明）。
