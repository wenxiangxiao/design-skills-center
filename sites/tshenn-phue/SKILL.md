---
name: penguin-marber-grid-paperback
description: Romek Marber's 1961 Penguin Crime cover grid — a series-colour band, a flush-left grotesk title band and a black photographic image field divided by full-width hairlines, with colour meaning series.
---

# 企鵝平裝 Marber 網格 Penguin Marber Grid（1961–1965）

> 範例站：青皮徵信社 TSHENN-PHUÊ（基隆的家族徵信社）。本規格書與產業無關：任何需要「一系列、同規格、靠顏色分類、每件有一張概念影像」的內容（出版、檔案、講座、產品線、Podcast）都能套用。

## 設計哲學

1961 年，Penguin Books 新任美術總監 Germano Facetti 邀三位設計師為疲態的 Penguin Crime 綠皮推理系列提案，Romek Marber（1925–2020，波蘭出生的倫敦設計師）勝出。他畫了一張網格：封面頂端一條系列帶（企鵝標、系列名、價格），往下一條題名帶，剩下約三分之二是影像區，彼此用全寬細線分開。字一律無襯線（當時英國稱 Standard 的 Akzidenz-Grotesk），靠左排。影像不是情節插畫，而是一個概念：一張高反差的照片、一張物影（photogram）、一組抽象幾何——黑白為主，最多加一個顏色。

這套網格之所以長成這樣，是因為它要服務「一年出幾十本、每本預算很少、要在書架上一眼認出系列」的平裝書生意：網格固定，換掉的只有題名與影像；顏色固定，綠就是推理。Facetti 之後把它原封不動用到藍色 Pelican 與橘色小說，1963 年再整理成 Penguin Modern Classics。Marber 自己能確認的推理封面約七十本，一直做到 1965 年。

與 1935 年 Edward Young／1947 年 Tschichold 的「三段式水平網格」（上下色帶夾白帶、Gill Sans 置中、沒有影像）的分界：**Marber 網格靠左、只有頂端一條色帶、影像佔三分之二**。全館的 Young／Tschichold 半身見 `sites/me-tshia`；兩半合計已達同流派 2 站上限。

一句話：**網格是不變的書，影像是那一本的線索，顏色是它屬於哪一排書架。**

## 本風格的 5 個不可省略特徵

拿掉任何一項，就不是 Marber 網格了。

### ① 固定比例的三帶網格＋兩道全寬細線

封面比例 111:181（Penguin A 格式 111×181mm）。系列帶 11%、題名帶 30%（以封面寬計），其餘是影像區；兩道全寬白細線（0.75% 寬）把三帶切開。所有尺寸都以容器寬度計，任何大小比例不變。

```css
.cv{container-type:inline-size;aspect-ratio:111/181;background:var(--c);position:relative;overflow:hidden}
.cvi{display:grid;grid-template-rows:11cqi 30cqi 1fr;height:100%;position:relative}
.cv .r{position:absolute;left:0;right:0;height:.75cqi;background:#fff}
.cv .r1{top:11cqi}.cv .r2{top:41cqi}
```

### ② 顏色＝系列，平塗、不混色

一個系列一個顏色，平塗整個系列帶與題名帶，絕不漸層、不加陰影。本站：綠＝尋人（推理綠）、橘＝尋物（小說橘）、藍＝查證（Pelican 藍）。頁面上任何「系列」都用同一個顏色指認。

```css
:root{--green:#1F7A47;--orange:#E35F1C;--blue:#245F9E}
.s-g{--c:var(--green)}.s-o{--c:var(--orange)}.s-b{--c:var(--blue)}
```

### ③ 無襯線、靠左、題名比作者大一級

Akzidenz 式 grotesk，題名 700、作者 400，兩行以內，一律靠左、不置中、不斜體、不全大寫。系列帶的字小而平。

```css
.cv .b2{padding:4.2cqi 5cqi 0}
.cv .ti{font:700 7.4cqi/1.17 "Inter Tight","Noto Sans TC",sans-serif}
.cv .au{font:400 4.1cqi/1.35 "Inter Tight","Noto Sans TC",sans-serif;margin-top:2.2cqi}
```

### ④ 黑色影像區：一張概念性的照片／物影，最多一個點色

影像區是黑相紙：放大機的光池、2–3 件物件的白色剪影（帶曝光暈）、1–2 道光條、一顆點色（綠系列用橘，其他用自己的系列色）的「線索點」、顆粒。**只有影像區允許照片式的灰階與暈**；色帶與字永遠是平的。

```html
<svg viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice">
  <rect width="100" height="125" fill="#141414"/>
  <circle cx="40" cy="50" r="58" fill="url(#tsp-pool)"/>
  <g filter="url(#tsp-halo)"><!-- 物件白色剪影 --></g>
  <circle cx="72" cy="88" r="3.4" fill="#E35F1C"/>
  <rect width="100" height="125" filter="url(#tsp-grain)" opacity=".5"/>
</svg>
<!-- defs：feGaussianBlur stdDeviation 2.4 ×2 合成＝曝光暈；feTurbulence .85 + feColorMatrix＝顆粒 -->
```

### ⑤ 系列帶的三件事：系列名、橢圓標、編號

系列帶左邊是系列名（中文＋疏排的英文小字），右邊是橢圓 cartouche 標誌與編號（本站 C＋四位數案號）。同一套東西縮到書脊：上編號、中直排題名、下標誌。

```html
<div class="b1"><span class="ser">青皮 尋人</span><span class="sen">PERSONS</span>
  <svg class="lg" viewBox="0 0 32 40">…橢圓＋夜鷺…</svg><span class="no">C1184</span></div>
```
```css
.cv .b1{display:flex;align-items:center;gap:2.6cqi;padding:0 5cqi;font:500 3.7cqi/1 var(--f);white-space:nowrap}
.cv .b1 .sen{font-weight:400;letter-spacing:.14em;font-size:2.9cqi;opacity:.78}
.cv .b1 .lg{width:6.4cqi;height:8cqi;margin-left:auto}
```

## 色彩系統

| 名稱 | hex | 用途 | 全站比例 |
|---|---|---|---|
| 書架紙 paper | `#EFEBE1` | 頁面底（書店牆） | ~46% |
| 墨 ink | `#141414` | 影像區相紙、字、書架板、細線 | ~24% |
| 推理綠 green | `#1F7A47` | 尋人系列、主系列 | ~14% |
| 小說橘 orange | `#E35F1C` | 尋物系列、線索點、焦點框 | ~7% |
| Pelican 藍 blue | `#245F9E` | 查證系列 | ~5% |
| 白 white | `#FFFFFF` | 封面細線、封面字、封底 | ~3% |
| 灰 grey | `#8A877F` | 只出現在影像區（百葉窗外天色） | ~1% |

規則：色帶平塗；漸層與暈只准出現在黑色影像區；一本封面最多三色（系列色＋黑白）＋一個點色。

## 字體系統

- 拉丁：**Inter Tight**（Google Fonts；替代 Akzidenz-Grotesk／Standard，字寬緊、x 高適中）400／500／700。
- 中文：**Noto Sans TC** 400／500／700。
- 封面字級（以封面寬 cqi 計）：題名 7.4（首屏大本 8.4）、作者 4.1、系列帶 3.7／2.9。
- 頁面字級：H1 40px／700／1.1、H2 30px／700／1.15、導言 21px／500／1.55、內文 16px／400／1.7、註記 13px。
- 永遠靠左。不使用襯線、不使用斜體、不置中。

## 版面與網格

- 頁面左側 96px 固定書架欄（導覽），內容最大寬 1240px、左對齊、右邊留白不對稱。
- 每個區段用一條 1px 墨線開頭（`h2.sec` 底線），區段之間 44px。
- 封面永遠直立、零旋轉；書脊等高（250px）、寬度依案號決定 28–40px（像真實書的厚度）。
- 書架＝`display:flex;align-items:flex-end` 加 8–10px 墨色書架板（`border-bottom`）。
- 首屏：左邊一本整頁高的封面，右邊導言與三個系列（系列＝小封面＋一句說明＋價格）。

## 元件配方

- **導覽（spine-stack-nav）**：左側固定欄，底部三本書脊立在墨色書架板上；現在頁抽高 34px、hover 抽 12px。≤860px 改成底部橫向三條書脊。
- **按鈕**：墨底白字直角，`padding:14px 18px`；hover 換成所在系列色。次按鈕為 1.5px 內框。
- **卡片**：不用卡片。內容單位一律是「一本書」（封面）或「一列」（上下 1px 墨線分隔的列表）。
- **表單**：白底、只有 2px 底線、直角；聚焦底線變橘。系列選擇是三格相連的系列色塊。
- **封底（clue back）**：白底、1.5px 墨框，頂端系列色帶＋3px 墨線，內文靠左；關鍵字以系列色底白字標出。
- **Footer**：8px 墨線開頭，三欄：地址、本社不接、關於。

## 動效規則

全站四種動效各有本站自製實作，另加 motion-library 元件；全部都有 `prefers-reduced-motion` 降級且資訊不缺。

| 種類 | 實作 | 觸發 | duration／easing |
|---|---|---|---|
| ambient | 物影「曝光呼吸」：影像區物件剪影的不透明度 .74↔1 | 封面在視窗內（IntersectionObserver 加 `.live`） | 6.5s ease-in-out alternate infinite |
| input | 手電筒：影像區跟著游標亮一圈，同一座標驅動線索封面的鉛筆註記遮罩；書脊 hover 抽出 16px | pointermove／pointerdown（同步更新 CSS 變數） | 書脊 140ms cubic-bezier(.3,.7,.3,1) |
| transition | 換頁：cross-document View Transition——舊頁左移淡出、新頁由右以 clip-path 推進；線索封面翻到封底（scaleX 0→1 翻面） | 點內部連結／點線索 | 360–420ms cubic-bezier(.7,0,.2,1)；翻面 210+210ms |
| signature | **抽書展封**：點書脊，那一本書脊以 View Transition 長成整本封面、上一本縮回它的書架空位；落定後兩道全寬細線由左畫過、題名由左露出、作者浮上——每一本被拿出來都重新排一次版 | 點書脊、〈破一案〉破案 | 群組 560ms；細線 300ms（第二道延遲 130ms）；題名 420ms@260ms；作者 260ms@520ms |

自我限制：網格本身（色帶、字）不淡入、不視差、不旋轉；所有動態都發生在「拿書」與「影像區」。

減少動態：不做 View Transition（直接換內容）、不呼吸、書脊不位移動畫、motion-library 元件停格（背景 `seek(.35)`、文字 `seek(1)`）。手電筒保留（它是使用者自己的輸入）。

### motion-library 元件表

來源：`wenxiangxiao/motion-library` v1.97.0 @f1583cac5；以 `tools/ml-embed.js` 產生子集、清空非選用元件的 metadata 字串並以 terser 壓縮（每頁約 141–144KB），`tools/ml-smoke.js` smoke ok；每頁第一個 `<script>`。**規則：元件只准住在封面的黑色影像區**——那是本風格唯一允許照片式光影的地方。

| ID | 名稱 | 頁 | 參數 | 種類 | 承載什麼／為什麼適合 |
|---|---|---|---|---|---|
| BG-B-18 | Horizontal Lines（逆光百葉窗） | index 首屏封面 | colors {primary `#8A877F`, secondary `#E35F1C`, bg `#141414`}、aspectRatio 4:5、duration 9、density 1.1、intensity .8、seed 1974 | ambient | 徵信社窗口的逆光百葉＝黑色犯罪小說封面最經典的「一張照片」；只有灰與一點橘的天光，落在影像區裡 |
| TXT-A-27 | Typewriter（打字機） | index 結案報告封面 | text「C1184 黑輪回家了」、primary `#1F7A47`、secondary `#E35F1C`、bg `#141414`、4:5、duration 4.2、loop false、seed 1184 | transition（一次性進場） | 結案報告是打字的；打字機打在紙上的一行就是這一本的影像 |
| TXT-B-12 | Magnifier Lens（放大鏡） | cases 頁首封面 | text「破一案」、primary `#1F7A47`、secondary `#E35F1C`、bg `#EFEBE1`（亮底→近黑字）、4:5、duration 3.6、loop false、seed 7 | transition（一次性進場） | 推理封面的母題：放大鏡掃過書名，最後停在「案」上 |
| TXT-B-46 | Carbon Copy Type（複寫紙） | hire 頁首封面；送出委託後以你的書名重播 | text「委託書 一式三聯」→使用者輸入、primary `#245F9E`（藍色複寫紙）、secondary `#E35F1C`、bg `#141414`、4:5、duration 5、loop false、seed 3 | input（送出時重播）＋transition | 委託書一式三聯，複寫紙把你寫的那句話壓到第三聯——正好是「排好封面」那一刻 |

掛載包裝 `TS.ml`（照 `sites/ka-to` 的 `KT.ml`）：`document.fonts.ready` 後才掛；IntersectionObserver 離屏 `destroy()`、回到視窗重掛；一次性文字 `loop:false` 進視窗播一次、之後 `seek(1)`；canvas `aria-hidden`；容器內保留原本 HTML（`.ml-fb`：物影 SVG 或文字），掛載成功才 `opacity:0`。同一畫面同時運轉 ≤2 個。元件參數出處：`MotionLib.prompt('BG-B-18')` 等。

## 插畫與圖像風格

- **物影（photogram）**：所有影像都是「把物件直接放在相紙上曝光」的白色剪影——鑰匙、鈕扣、眼鏡、針線、相片角、狗牌、戒指、票根。實心白、內部挖洞、外圍有曝光暈，零輪廓線零透視。
- 構圖由案號決定（FNV-1a → xorshift32）：同一案號永遠同一張；2–3 件物件、隨機旋轉與 .85–1.6 倍、1–2 道 .18–.48 不透明度的光條、一顆點色、一層顆粒。
- 不畫人、不畫場景、不畫插畫式情節。影像是線索，不是故事。

## Logo 與 Favicon 設計指南

- 原創標誌：直立橢圓 cartouche（白底、1.4px 墨框），裡面一隻站著的夜鷺（基隆港邊常見的夜行鳥：黑頂、短頸、一根頭羽），眼睛是一點橘。它是 Penguin 橢圓企鵝標的「位置」致意，不是複製——鳥種、姿勢、細節全部不同。
- 使用：系列帶右側（6.4cqi 寬）、書脊底部、導覽頂端。
- Favicon：綠色長方「迷你封面」：一道白色系列線＋縮小的橢圓標，inline SVG data URI。

## Do & Don't

**Do**
- 先定網格與系列色，內容只換題名與影像。
- 讓顏色有意義：同一個顏色在全站只指同一個系列。
- 影像用概念（一件物、一道光），越少越好。

**Don't**
- 不置中題名、不用襯線、不用斜體、不全大寫。
- 色帶不加漸層、陰影、圓角、紋理。
- 不畫情節插畫、不放人像、不放 emoji。
- 不把封面當卡片排成「置中三卡片」；它們是書，立在書架上或一本一本拿出來。
- 去AI化：無紫藍漸層、無 Lorem ipsum、無圓角模糊陰影卡、無 EST. 徽章。

## 頁面骨架範例

```html
<nav class="nav"><a class="nlogo" href="index.html">…標誌…青皮徵信社</a>
  <div class="nshelf">
    <a class="ns s-g" href="index.html" style="--h:236px" aria-current="page"><b>01</b><span>書架</span></a>
    <a class="ns s-o" href="cases.html" style="--h:214px"><b>02</b><span>破一案</span></a>
    <a class="ns s-b" href="hire.html" style="--h:226px"><b>03</b><span>委託</span></a>
  </div></nav>
<main class="wrap">
  <section class="hero">
    <article class="cv s-g"><div class="cvi">
      <div class="b1"><span class="ser">青皮 尋人</span><span class="sen">PERSONS</span><svg class="lg">…</svg><span class="no">C0001</span></div>
      <div class="b2"><h1 class="ti">我們找回來的，都裝訂成一本書</h1><p class="au">吳淑芬・林佩珊</p></div>
      <div class="img"><svg class="pg">…物影…</svg></div>
      <i class="r r1"></i><i class="r r2"></i></div></article>
    <div class="herotx">…導言、三個系列…</div>
  </section>
  <div class="shelfwrap"><div id="shelf"><button class="sp s-o" style="--w:34px"><span class="n">112</span><span class="t">西定路當鋪的懷錶</span><span class="l">…</span></button>…</div></div>
</main>
```

## 技術實作與相容性

本站三項核心技術（ledger `tech`）：

1. **container queries＋container query units（C 版面層）**——承載特徵①③⑤。`.cv{container-type:inline-size}`，網格列高、細線位置、字級全部用 `cqi`；`@container (max-width:150px)` 在目錄卡／縮圖尺寸自動收起系列字與作者。同一段 HTML 在首屏（≈430px）、書架展示（270px）、系列小封面（64px）、委託頁三尺寸預覽中比例一致。注意：容器單位在容器元素「自己」身上會參照外層容器，所以網格要放在內層 `.cvi`。
   - 查證：caniuse〈CSS Container Query Units〉Chrome／Edge 105+、Safari 16+、Firefox 110+。不支援時 `cqi` 失效，字級回落、比例走樣但內容完整可讀。
2. **View Transitions API（B 動效層）**——承載 signature 與 transition。同文件 `document.startViewTransition()`：書脊與展示封面互換 `view-transition-name:book／ret`，讓一本書脊長成封面、上一本縮回空位；線索封面翻封底用 `clue-0..2` 三組自訂 keyframes。跨文件 `@view-transition{navigation:auto}` 做換頁。
   - 查證：web.dev〈Same-document view transitions are now Baseline Newly available〉（2025-10，Firefox 144 加入）；caniuse〈View Transitions API (single-document)〉Firefox 144+；caniuse〈View Transitions (cross-document)〉Firefox 144 起僅 partial。不支援時 `TS.vt()` 直接執行更新函式：書照樣換、只是沒有形變；細線畫入（WAAPI）照常。
3. **決定性偽隨機（E 資料生成層）**——承載特徵④。FNV-1a 雜湊案號＋題名 → xorshift32，生成每本的物影構圖；同一支 `gen.js` 在建置期（node）預先輸出全部靜態封面，在瀏覽器裡生成〈破一案〉結案本與委託頁的即時封面——無 JS 時看到的封面與有 JS 時相同。
   - node 實測：30 本封面字串生成 3.8ms。

其他：SVG `feGaussianBlur`／`feTurbulence`（物影暈與顆粒，靜態）、CSS `mask-image`（鉛筆註記只在手電筒圈內出現；不支援時註記不顯示，線索全文仍在封底）、sessionStorage（〈破一案〉破的案放回首頁書架，只存在這個分頁）。

效能：單頁 172–209KB（含 motion-library 子集 141–144KB；Google Fonts 外連不計）；首屏自製 JS 只做書架事件綁定與 IntersectionObserver 註冊（所有封面已在 HTML 內預先生成）；曝光呼吸只動 `opacity`，只給視窗內封面；元件離屏即 `destroy()`。建置環境沒有瀏覽器，60fps 與首屏 JS 毫秒數未在真機量測，請以 DevTools Performance 面板驗收。
