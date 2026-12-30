---
name: purism-objets-types-still-life
description: Purism (Ozenfant & Jeanneret, Paris 1918–1925) — standardized mass-produced vessels drawn as flat matte silhouettes in elevation and plan at once, sharing contours ("marriage of contours") and overlapping into a third flat tone, set on golden-section regulating lines in an earthy grande-gamme palette with geometric sans and stencil lettering.
---

# 純粹主義・器物型靜物 Purisme — Objets-types & Mariage des contours

> 範例站：`sites/piau-tsun`（標準杯盤出租行・臺南的喜宴杯盤出租）。本規格書不綁產業：任何「賣的是一套標準品」的品牌——器皿、文具、五金、模組家具、軟體元件庫——都能套用。

## 設計哲學

1918 年 11 月，畫家 **Amédée Ozenfant（1886–1966）** 與當時還叫 **Charles-Édouard Jeanneret**、後來改名 Le Corbusier 的建築師，在巴黎 Galerie Thomas 辦了第一次聯展，同時出版宣言《**Après le cubisme**》（立體派之後）。他們嫌立體派「仍然是浪漫的裝飾藝術」，要的是像機器一樣精確、像希臘神殿一樣永恆的畫。1920–25 年兩人編雜誌《**L'Esprit Nouveau**》，1925 年在巴黎裝飾藝術博覽會蓋了 Pavillon de l'Esprit Nouveau。代表作：Jeanneret〈Nature morte à la pile d'assiettes et au livre〉1920（MoMA）、〈Nature morte〉1920（Centre Pompidou）；Ozenfant〈Accords〉1922、〈Nature morte〉（NGV、Centre Pompidou 皆藏）。

它長成這樣的原因：

- **objets-types（器物型）**。他們只畫工業量產、經過幾百年「天擇」已經定型的日常器物：瓶、水瓶、高腳杯、直身杯、盤疊、煙斗、吉他、書。畫的不是某一支杯，是那個「型」——刻花、商標、反光、手工痕全部拿掉。
- **雙視同畫**。杯身從側面看（立面），杯口從上面看（平面），同一支杯同時畫兩個方向——這是建築製圖的眼睛，Jeanneret 本來就是建築師。
- **mariage des contours（輪廓聯姻）**。兩件器物相靠時共用同一條輪廓：瓶的側邊同時是杯的側邊。重疊處不畫透明，而是平塗一個第三色。畫面因此是一張咬合的平面拼圖，沒有一件單獨站著。
- **tracés régulateurs（規線）**。先畫對角線、黃金分割線與「直角點」，物件的中心、桌緣、口緣都放在線上。這是 Le Corbusier 後來寫進《Vers une architecture》1923 的方法。
- **大色階 grande gamme**。土黃、焦赭、灰、白、象牙黑、淡群青、英國綠——霧面、平塗、沒有筆觸、沒有高光。Le Corbusier 1931 年替 Salubra 壁紙做的色彩鍵盤（claviers de couleurs）就是這套色的延伸。

本規格書把它轉成網頁語言：**一張灰牆前的白桌、一組平塗器物型、口緣同時是頂視、相靠就共用一條粗墨線、重疊自動得到第三色、全部落在規線上**。不是「放幾個瓶子剪影的大地色風」——拿掉下面任一個特徵，它就只是扁平插畫。

## 本風格的 5 個不可省略特徵

### ① 器物型＋雙視同畫：側面輪廓，口緣是頂視的橢圓

每件器物由一串「高度→半寬」的輪廓點定義，左右鏡射成剖面式剪影；口緣畫成扁率約 0.26 的橢圓（敞口器物內壁填陰色、閉口瓶填黑），底部是同扁率的半橢圓。不畫刻花、不畫反光、不畫商標。

```js
// 輪廓 profile：[高, 半寬]，由桌面往上；Catmull-Rom 轉三次貝茲讓肩線順
const verre=[[0,34],[4,34],[9,5],[94,4],[104,12],[120,30],[150,38],[174,36],[190,33]];
const E=.26; // 口緣扁率：同一條口緣也是頂視圖
function shape(p,s){const P=p.map(q=>[q[1]*s,-q[0]*s]),L=P.map(q=>[-q[0],q[1]]),R=P.slice().reverse(),t=P.at(-1),w0=P[0][0];
  return `M${-w0} 0${side(L)}A${t[0]} ${t[0]*E} 0 0 1 ${t[0]} ${t[1]}${side(R)}A${w0} ${w0*E} 0 0 1 ${-w0} 0Z`;}
```
```html
<g class="ob"><path class="bd" d="…" fill="#ECE6D8"/><ellipse class="rim" cx="0" cy="-190" rx="33" ry="8.6" fill="#CFC7B6"/><path class="ln" d="…" fill="none" stroke="#24221F" stroke-width="1.7"/></g>
```

### ② 輪廓聯姻：相切共用一條線、相嵌疊出第三色

同排相鄰兩件只有兩種合法關係：**相切**（最寬處對齊，畫一條 4px 墨色垂直共用線）或**相嵌**（小者吃進對方 0.6 倍半寬，重疊區由 multiply 自動得到第三平色，並把 B 的輪廓裁進 A 內描 3.4px 粗線）。所有器物放在同一個 `isolation:isolate` 群組，單件不會跟牆或桌面混色，只跟彼此疊。

```css
.objs{isolation:isolate}          /* 只讓器物彼此 multiply，背景不參與 */
.ob{mix-blend-mode:multiply}      /* 整件（本體＋陰面＋線）先合成，再與前一件相乘 */
.wed{stroke:#24221F;stroke-width:4;fill:none}   /* 共用輪廓 */
```
```js
// 判定：gap=(B.x-B.w)-(A.x+A.w)；|gap|≤1.5 相切；|gap+.6·min(wA,wB)|≤1.5 相嵌
```

### ③ 大色階：霧面土色＋淡群青＋英國綠，零漸層、零陰影、零圓角

色面一律平塗；陰面是同色相深一階的**另一個平色**（不是黑色透明疊）。介面也一樣：0 圓角、無 box-shadow、無漸層、2px 墨線分格。

```css
:root{--ground:#B8B1A2;--wall:#ABA494;--blanc:#ECE6D8;--gris:#8E8A80;--ocre:#C8963F;--sienne:#8F4E2F;--outremer:#8CA3B3;--vert:#4C6450;--noir:#24221F}
*{border-radius:0}
```

### ④ 規線：對角線＋黃金分割＋直角點，物件落在線上

畫面（viewBox 1000×620，接近 1:1.618）先畫兩條對角線、x=382／618 兩條黃金分割垂線、y=383 一條水平線，與從左上角到 (382,616) 的直角線；左 38.2% 的牆深一階。拖曳時中心靠近 382／618 會被吸住，那條線加粗成焦赭。桌面是一塊梯形的**平面**，桌緣是一條焦赭的**立面**——桌子本身也雙視。

```html
<g class="reg"><path d="M0 620L1000 0"/><path d="M0 0L1000 620"/><path class="v0" d="M382 0V620"/><path class="v1" d="M618 0V620"/><path d="M0 383H1000"/><path d="M0 0L382 616"/><rect x="376" y="377" width="12" height="12"/></g>
<path d="M40 380H960L1000 560H0Z" fill="#ECE6D8"/><rect y="560" width="1000" height="60" fill="#8F4E2F"/>
```
```css
.reg path,.reg rect{stroke:#6F6A60;stroke-width:.9;fill:none}
.reg .hot{stroke:#8F4E2F;stroke-width:2.4}
```

### ⑤ 字：幾何無襯線＋模板字編號＋法文型名

《L'Esprit Nouveau》封面與 Le Corbusier 的模板字（pochoir）：標題與編號用模板字（Allerta Stencil），內文與小標用幾何無襯線（Jost，對應 Futura 系），中文 Noto Sans TC。每件器物附法文型名（le verre à pied、la carafe…），每幅靜物編號「Nature morte No. n」。

```css
.st{font-family:'Allerta Stencil','Jost',sans-serif;letter-spacing:.08em;text-transform:uppercase}
.lab{font:500 11px/1.3 'Jost',sans-serif;letter-spacing:.14em;text-transform:uppercase}
.ttl{font:italic 400 18px/1.3 'Jost',sans-serif}  /* Nature morte à la carafe et au verre à pied */
```

## 色彩系統

| 名 | hex | 用途 | 比例 |
|---|---|---|---|
| ground 油灰 | `#B8B1A2` | 頁底、牆 | 34% |
| wall 深牆 | `#ABA494` | 左 38.2% 牆、次要分格 | 8% |
| blanc 白 | `#ECE6D8` | 桌面平面、卡片、玻璃器 | 24% |
| ocre 土黃 | `#C8963F` | 香檳杯、水壺、hover、強調 | 8% |
| sienne 焦赭 | `#8F4E2F` | 桌緣立面、湯碗、啤酒杯、編號 | 8% |
| outremer 淡群青 | `#8CA3B3` | 水瓶、醒酒器 | 6% |
| vert 英國綠 | `#4C6450` | 冷水瓶、油醋瓶、靜物牌 | 6% |
| gris 灰 | `#8E8A80` | 冰桶、規線、次要文字 | 3% |
| noir 象牙黑 | `#24221F` | 輪廓、共用線、文字、2px 分格 | 3% |

陰面色（同色相深一階）：blanc→`#CFC7B6`、ocre→`#A8782C`、sienne→`#6E3A22`、outremer→`#6E8697`、vert→`#38493B`、gris→`#6F6B62`。multiply 疊出的第三色舉例：群青×土黃＝`#6E602C` 橄欖、綠×土黃＝`#3C3B14` 深苔、白×焦赭＝`#844628`。

## 字體系統

- 來源：Google Fonts `Allerta Stencil`、`Jost`（300/400/500/700、italic 400）、`Noto Sans TC`（400/500/700/900）。
- 字級：H1 中文 900 `clamp(30px,3.4vw,46px)`／1.15；模板字標題 `clamp(24px,2.6vw,34px)`／1.1；內文 16px／1.75–1.9；標籤 11px 字距 .14em；法文型名 Jost italic 14–18px。
- 模板字只用在標題、編號、短詞（不超過 20 字）；長文一律 Noto Sans TC。

## 版面與網格

- 一切比例用黃金分割：主要兩欄 `61.8fr 38.2fr`；三欄 `38.2fr 23.6fr 38.2fr`；四欄 `38.2fr 23.6fr 23.6fr 14.6fr`。
- **零旋轉**：所有東西正交（純粹主義是正面、靜止的；任何傾斜都會滑向立體派或構成主義）。
- 分格用 2px 墨線，欄內細分用 1px；不留圓角、不浮卡片。
- 留白：區塊間 64–96px；同區塊 14–22px。
- 導覽固定左上 172px 寬，主內容左邊距 212px；≤860px 導覽改為底部橫條。

## 元件配方

- **規線導覽**：172px 白卡、2px 墨框，上半是 172×106 的黃金矩形小圖（兩條對角＋黃金分割線），三個 12px 方點落在四個交點中的三個；現用頁方點填土黃；hover 任一連結時一條橫、一條直的焦赭準線移到那個點。下半三列「模板字編號＋中文＋法文斜體」。
- **按鈕**：`border:2px solid #24221F;background:#24221F;color:#ECE6D8;padding:13px 18px`；hover 換土黃底黑字；次要按鈕透明底。
- **器物目錄格**：每格上半一張 230×190 的「側面＋頂面」圖（右側 80px 一條灰色分隔線，頂面畫外緣圓＋口緣圓），下半中文名、法文斜體、2×2 規格表（尺寸／容量／一場／破損）。
- **靜物牌**：英國綠底、白字；「Nature morte」標籤、模板字大編號、法文斜體畫名、中文畫名、聯姻數；條件達成時右上一個 3px 土黃框「成畫」印（不旋轉）。
- **表單**：radio 改成 14px 方格、選中填土黃。
- **footer**：三欄 `38.2/23.6/38.2`，第一欄放 logo 與地址。

## 動效規則

四種動效各有本站自製實作（motion-library 元件為額外加上）：

| 類型 | 實作 | 觸發 | duration／easing | reduced-motion |
|---|---|---|---|---|
| ambient | 陰面慢移：`@property --sun`（`<number>`，inherits）掛在 `:root` 以 46s `ease-in-out infinite alternate` 在 0↔1 間補間；每件器物的陰面矩形 `transform:scaleX(calc(.2 + var(--sun) * .34))`，從右緣算起——整站同一道光慢慢移動 | 自動 | 46s | 停在 `--sun:.5` |
| input | 器物 hover／focus／拖曳時口緣橢圓 `scaleY(1.9)`（頂面倒向觀者）；型錄畫上游標靠近哪條黃金分割線那條就加粗；導覽 hover 準線對齊；拖曳吸附 | pointer／鍵盤 | 160ms `cubic-bezier(.3,.7,.2,1)`；吸附即時 | 無過渡、直接到態 |
| transition | 換頁三塊平色版（土黃 38.2%／深牆 23.6%／綠 38.2%）沿黃金分割切開，以 `@property --cut`（`<percentage>`）補間 `clip-path:inset()`；離頁由下往上蓋、到頁往上收 | 點站內連結 | 420ms／500ms `cubic-bezier(.7,0,.25,1)`，錯開 70／120ms | 不出現、直接換頁 |
| signature | **輪廓聯姻**：一件器物被放到能與鄰件相切或相嵌的位置時吸附過去，共用輪廓線由桌面往上長出（`scaleY 0→1`，焦赭→墨），重疊區同時 multiply 成第三色；首頁型錄畫載入時十一件依序以彈簧（k=170、c=20）滑上桌，每就位一件長出一道共用線 | 拖曳／載入 | 520ms `cubic-bezier(.2,.8,.2,1)` | 直接終態，線與第三色都在 |

自我限制：不用淡入、不用視差、不用滾動揭示、不旋轉任何東西。

### motion-library 元件表（1.97.0 @f1583cac5）

| 頁 | ID | 名稱 | 參數 | 角色 | 承載什麼／為什麼適合 |
|---|---|---|---|---|---|
| index | TXT-A-02 | Letter Sequence | text「標準杯盤出租行」、colors {primary #24221F, secondary #8F4E2F, bg #B8B1A2}、duration 1.8、loop:false、seed 61、16:9 | transition（一次性） | 店名逐字從桌面高度升起停住：平面字、無陰影無發光，像一件一件放上桌；油灰底→元件自動給近黑字 |
| index | BG-B-13 | Isometric Grid | colors {primary #C8963F, secondary #24221F, bg #ECE6D8}、duration 9、intensity .9、density .7、seed 312、16:9（裁成 16:5） | ambient | 倉庫 312 只木箱的等角格：Le Corbusier／De Stijl 系的軸測圖眼睛，純描邊平塗菱格、零漸層零陰影 |
| objets | TXT-B-31 | Roller Path | text「十二種器物型」、colors {primary #8F4E2F, secondary #24221F, bg #B8B1A2}、duration 2.2、loop:false、seed 12 | transition（一次性） | 標題沿一條起伏的線滾進來、落定成直線＝把東西推到桌面上排好；平面字形 |
| objets | BG-B-15 | Truchet Tiles | colors {primary #8CA3B3, secondary #C8963F, bg #ECE6D8}、duration 12、intensity .7、density 1.6、seed 1918 | ambient | 四分之一圓弧拼成的帶＝器物口緣與肩線的弧；平頭線、平塗、無陰影 |
| bai | BG-A-17 | Flow Lines | colors {primary #C8963F, secondary #24221F, bg #8F4E2F}、duration 14、intensity .6、density .9、seed 1972 | ambient | 桌緣立面下的木紋：細線沿流場慢移，焦赭底上的土黃紋，是桌子的「立面」材質 |

挑選原則：元件庫 2026-10 之後多數元件被改成有厚度、受光、落影與景深的版本，**全部違反特徵③**；本站只選 REVISED 紀錄仍為平面、原始碼無 `shadowBlur`／漸層／`rr()` 圓角的元件。原始 prompt 可用 `MotionLib.prompt(id)` 取得。掛載：`PT.ml(el,opts)`——等 `document.fonts.ready`、離屏 `destroy()`、一次性文字 `seek(1)`、reduced-motion 時背景 `seek(.35)`；canvas `aria-hidden`，容器內原 HTML 標題 `.ml-fb` 掛載成功才視覺隱藏。同一畫面同時運轉 ≤2 個。

## 插畫與圖像風格

- 只畫器物型：瓶、水瓶、高腳杯、直身杯、香檳杯、水壺、盤疊、碗、醒酒器、啤酒杯、冰桶、油醋瓶。其他產業換成該產業的「型」（螺絲、鉛筆、椅子、碗盤），但都要是量產、定型、能用一條輪廓說完的東西。
- 每件：一個本體平色＋一塊陰面平色（右側）＋口緣橢圓＋一條 1.7px 墨線。盤疊加 4 條 1px 平行線。
- 不畫人、不畫手、不畫食物、不畫植物、不畫光暈。
- 背景永遠是「灰牆＋白桌平面＋焦赭桌緣立面」。

## Logo 與 Favicon 設計指南

- Logo（`assets/logo.svg`，324×200 黃金矩形）：左 38.2% 深牆、一條對角規線；一支方肩瓶與一支直身杯相嵌聯姻，重疊處 multiply；口緣橢圓；右側模板字「PIAU-TSÚN」＋「標準杯盤」；底部焦赭桌緣帶白字 VERRERIE STANDARD · TAINAN 1961。
- Favicon（inline SVG data URI，32×32）：同構圖縮成兩件、一條 2.2px 共用線。
- 不用圓形徽章、不用 EST. 年份章。

## Do & Don't

- Do：每件東西都是一個「型」；口緣同時是頂視；相靠就共用一條線；所有比例用 1.618；色面平塗。
- Do：讓重疊自己算出第三色（isolation＋multiply），而不是手挑一堆疊色。
- Don't：漸層、陰影、玻璃反光、圓角、傾斜、透視消失點、手繪抖線（那是立體派／表現主義）。
- Don't：把器物剪影隨便散放——不在規線上、不跟鄰件聯姻的器物，就不是純粹主義。
- Don't（去 AI 化）：紫藍漸層、置中大標＋兩顆按鈕＋三張圓角卡、emoji icon、Lorem ipsum、EST. 19xx 徽章。

## 頁面骨架範例

```html
<nav class="tnav"><div class="tm"><svg viewBox="0 0 172 106" preserveAspectRatio="none"><path d="M0 106L172 0M0 0L172 106M65.7 0V106M106.3 0V106M0 65.5H172M0 40.5H172"/></svg><i class="on" style="left:38.2%;top:61.8%"></i></div>
 <ul><li><a href="index.html" aria-current="page"><span class="st">01</span><span>店<small>L’atelier</small></span></a></li></ul></nav>
<main class="wrap">
 <section class="hero" style="display:grid;grid-template-columns:61.8fr 38.2fr">
  <figure class="still"><svg viewBox="0 0 1000 620"><!-- 牆、桌面平面、桌緣立面、規線、<g style="isolation:isolate"> 器物 --></svg>
   <figcaption><span class="st">Nature morte No. 1</span>…</figcaption></figure>
  <div class="side"><h1>店名</h1><p class="lead">…</p><a class="btn" href="bai.html">擺一桌</a></div>
 </section>
</main>
```

## 技術實作與相容性

| 技術 | 承載 | 支援現況與查證 | fallback |
|---|---|---|---|
| `mix-blend-mode:multiply`＋`isolation:isolate`（A 渲染層） | 特徵②：重疊自動成第三平色；isolate 讓器物只跟彼此疊 | MDN 標 Baseline Widely available；caniuse `mdn-css_properties_mix-blend-mode_multiply`：Firefox 32+、Edge 79+；web-features 列 2022-07-15 起 widely available | 不支援時前件蓋後件、無第三色；共用輪廓線照常，構圖資訊不變 |
| CSS `@property`（B 動效層：型別化自訂屬性補間） | ambient 陰面 `--sun` 與換頁 `--cut` 補間 | MDN 標 Baseline 2024（Newly available）；web.dev〈@property … universal browser support〉：2024-07-09 三大引擎皆支援；Firefox 128+ | 未註冊時自訂屬性無法補間：陰面停在 `initial`／換頁版直接跳終態（不卡住、不遮內容，560ms 後照常換頁） |
| URL 狀態序列化 `?nm=id.x.row-…`（E 資料層）＋FNV-1a | 〈擺一桌〉構圖可分享；畫號 No. = hash%180+2 | `URLSearchParams`、`history.replaceState` 皆 Baseline Widely available（MDN） | replaceState 失敗時 try/catch 略過，不影響擺桌 |

輔助：Pointer Events 拖曳（`setPointerCapture`、`touch-action:none`）；鍵盤 ←→ 移動（Shift 微調）、↑↓ 換排、Delete 拿走。

效能實測（建置環境 node／jsdom）：index.html 191KB、objets.html 98KB、bai.html 77KB（各含約 40KB motion-library 子集），全部 <350KB；首頁型錄畫 11 件 SVG 建置期預先輸出（無 JS 也完整），JS 只重建並播放彈簧進場；`tools/ml-smoke.js` 三頁皆 smoke ok。同一畫面運轉中的 motion-library 元件最多 2 個。

查證來源：MDN `@property`（developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property）、web.dev `at-property-baseline`、caniuse `mdn-css_at-rules_property`、MDN `mix-blend-mode`、caniuse `mdn-css_properties_mix-blend-mode_multiply`、web-features explorer `mix-blend-mode`。風格史：Centre Pompidou〈Nature morte〉典藏頁、NGV〈Amédée Ozenfant's Nature morte〉、Tate Art Terms〈Purism〉、The Art Story〈Purism〉。
