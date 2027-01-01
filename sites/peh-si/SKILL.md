---
name: pichwai-nathdwara-temple-hanging
description: Nathdwara Pichwai temple-hanging style — horror-vacui rows of identical lotuses and decorated white cows on deep opaque mineral grounds, gold used only as line and dot, a shrine frame with cloud valance, flower borders and an empty cusped niche, single-hair kalam outlines, and hangings that change with season and the eight daily darshans.
---

# Pichwai・Nathdwara 廟宇掛布 Pichwai Temple Hanging

> 示範站：`sites/peh-si/`（八時牛乳所・臺南柳營八翁里的牛乳所）。本文件只定義風格，不綁定產業。

## 設計哲學

Pichwai（picch＝後面，wai＝掛著的）是拉賈斯坦 Nathdwara 的廟宇掛布：畫在棉布上，掛在 Pushtimarg 傳統的主神 Shrinathji 背後。Shrinathji 像約在 1672 年從 Braj 遷到 Mewar，廟宇周圍形成畫師聚落（畫巷 Chitron ki Gali），延續到今天。掛布依季節與節日更換，一天裡也依八次開簾（aṣṭayāma darśana：Maṅgalā、Śṛṅgāra、Gvāla、Rājabhoga、Utthāpana、Bhoga、Sandhyā、Śayana）換供品、換裝束。常見題材：夏季的蓮池 Kamal Talai、秋季滿月 Sharad Pūrṇimā、晚秋的牛節 Gopāṣṭamī（牛群成列、身上蓋手印掛鈴）。

它長成這樣有三個原因：

1. **它是背景，不是主角**。掛布要在前方放神像，所以中軸留一個空位、四周用重複母題鋪滿，任何一處都不可以搶走視線的中心——滿版重複（horror vacui）是功能。
2. **礦物顏料與棉布**。靛藍、孔雀綠、朱、雌黃、石綠必須先在布上打一層白底才蓋得住，一片一色平塗；漸層做不出來，唯一的「暈」是用細筆在花瓣尖一層層加深。
3. **畫坊分工與工序**。同一幅由多人依序完成：底色、白底稿、上色、墨線（kalam，單毛細筆）、貼金。工序就是風格：少任何一道就不像 Pichwai。

在網頁上它的價值：**一種能承載「時間」的裝飾語言**。同一組母題（蓮、牛、樹、月）換季節換地色、換時辰換開合，就是一整年的視覺系統。

> 宗教敏感：本風格源於活著的信仰。做商業網站時**不畫神像與神的標誌**，神龕位置改放品牌名牌或留空；不使用 Shrinathji 之名做行銷。

## 本風格的 5 個不可省略特徵

### ① 重複母題鋪滿（horror vacui）：同一朵蓮、同一頭牛成列重複

同一個母題以幾乎相同的姿態成列排滿畫面：蓮池是「蓮葉／蓮花／花苞」三種輪流的網格；牛是每列同向、列列相向、前後交疊。剩下的空白也不留——用成排草叢與五瓣小花點填滿。差異只在手抖：每一株偏幾像素、轉幾度。拿掉它就只是一張插圖。

```js
// 成列的牛：每列同向、列列相向，跳過神龕空位
function herd(rows, perRow, y0, dy, s0){
  for (let rw = 0; rw < rows; rw++){
    const step = W / (perRow - .2), y = y0 + rw * dy;
    for (let k = 0; k <= perRow; k++){
      const x = step * .42 + k * step + (rw % 2 ? step * .5 : 0) - step * .5 + (rnd() - .5) * 14;
      if (x < 30 || x > W - 30 || inNiche(x, y)) continue;
      cow(x, y + (rnd() - .5) * 6, s0 + rw * .12, rw % 2 ? -1 : 1);   // 列列相向
    }
  }
}
```

### ② 深地礦物平塗：整片不透明地色，唯一的暈在蓮瓣尖

背景是大片不透明深色（靛藍／孔雀綠／草綠／芥黃——依季節換一個），物件一片一色平塗。不做陰影、不做光源。唯一允許的漸變是蓮瓣尖：越往尖端越深的粉，限制在瓣內。

```css
:root{--indigo:#1B2350;--peacock:#1D5A55;--grass:#2F6B3A;--mustard:#C99A2E;
      --pink:#EE93AE;--pinkD:#B23C66;--leaf:#3D8B4A;--leafD:#1E5232;--cow:#F5EFE0}
.ground{background:var(--indigo)}         /* 一季一個地色，不漸層 */
/* 禁止：box-shadow、drop-shadow、大面積 linear-gradient */
```
```js
// 蓮瓣尖的暈：只在瓣內，從尖端往下 60% 消失
ctx.save(); ctx.clip(petal);
const g = ctx.createRadialGradient(0,-1,0, 0,-1,.62);
g.addColorStop(0,'#B23C66'); g.addColorStop(1,'rgba(178,60,102,0)');
ctx.fillStyle = g; ctx.fillRect(-1,-1.2,2,1.3); ctx.restore();
```

### ③ 金只做線與點

金色 `#D9A42B` 只出現在：葉緣、拱的描邊、牛的項鈴與角套、滿地小金點、雲帶下的金珠。**金不做大面**——一塊金色面積超過一個鈴鐺就錯了。

```css
.gold-line{stroke:#D9A42B;stroke-width:1.3;fill:none}
.band{background:var(--band) repeat-x center/40px 20px}   /* 朱地花帶：金線＋白四瓣花＋金點 */
```

### ④ 神龕掛布框架：雲帶、帷幔流蘇、四邊花帶、中央多瓣拱空位

畫面永遠是「一幅掛起來的布」：上緣一排扇貝形白雲帶（金珠）、上方一條朱色帷幔垂下半圓扇貝、四邊朱地花帶、中軸底部一個多瓣拱（cusped arch）空位——原本放神像，商業站放名牌。版面中軸對稱，資訊放在掛布外或角落的「說明牌」。

```js
// 多瓣拱（寬 2、高約 2.36，原點在底中央）
const arch = new Path2D('M-1 0L-1 -1.35C-1 -1.5 -.9 -1.6 -.82 -1.62C-.86 -1.8 -.74 -1.95 -.58 -1.93C-.58 -2.12 -.4 -2.24 -.24 -2.18C-.18 -2.36 .18 -2.36 .24 -2.18C.4 -2.24 .58 -2.12 .58 -1.93C.74 -1.95 .86 -1.8 .82 -1.62C.9 -1.6 1 -1.5 1 -1.35L1 0Z');
```
```css
.valance{height:46px;background:#C8412A;border-bottom:3px solid #D9A42B;position:relative}
.valance::after{content:"";position:absolute;left:0;right:0;top:100%;height:22px;
  background:radial-gradient(circle at 20px 0,#C8412A 0 17px,#D9A42B 17px 19px,transparent 19.5px) repeat-x;background-size:40px 22px}
```

### ⑤ 單毛筆墨線 kalam：葉脈、輪廓、杏眼長睫、手印與項鈴

每個形最後都要用深褐墨 `#22160E` 細線勾一次（0.7–1.2px，隨形縮放保持視覺粗細一致）；蓮葉有 11 條放射葉脈（淺綠），蓮瓣中央一條脈；牛的眼是杏仁形黑點＋一道長睫；牛身上蓋朱／橘／孔雀綠手印、脖子一串朱珠與金鈴。

```js
function kalam(ctx, path, w, col='#22160E'){ ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.stroke(path); }
// 縮放後仍是同一支筆：lineWidth = 0.9 / scale
ctx.save(); ctx.translate(x,y); ctx.scale(s,s); kalam(ctx, cowBody, .9 / s); ctx.restore();
// 杏眼＋長睫
ctx.beginPath(); ctx.ellipse(100,30,2.6,1.2,.35,0,Math.PI*2); ctx.fill();
ctx.beginPath(); ctx.moveTo(97.6,28.4); ctx.quadraticCurveTo(99.6,27.2,102.6,29.2); ctx.stroke();
```

## 色彩系統

| 角色 | hex | 用途 | 比例 |
|---|---|---|---|
| 棉布 cotton | `#F3E9D2` | 頁面底、說明牌 | 30% |
| 靛藍 indigo | `#1B2350` | 夏季地色、主要深色區塊、頁尾 | 22% |
| 夜 night | `#121733` | 夜時辰的天與地 | 4% |
| 孔雀綠 peacock | `#1D5A55` | 秋季地色 | 依季 |
| 草綠 grass | `#2F6B3A` | 冬季地色 | 依季 |
| 芥黃 mustard | `#C99A2E` | 春季地色 | 依季 |
| 朱 vermilion | `#C8412A` | 帷幔、花帶、拱、主要按鈕 | 10% |
| 牛白 cow | `#F5EFE0` | 牛、白底稿 | 8% |
| 蓮粉 / 深粉 | `#EE93AE` / `#B23C66` | 蓮花、瓣尖暈 | 5% |
| 葉綠 / 深綠 / 淺綠 | `#3D8B4A` / `#1E5232` / `#86BE6C` | 蓮葉、樹冠、葉脈 | 8% |
| 番紅 saffron | `#EF9A2C` | 樹上花球、手印、牛塵 | 3% |
| 金 / 淺金 | `#D9A42B` / `#F3D274` | 只做線與點 | 3% |
| 墨 | `#22160E` | kalam 墨線、文字 | 5% |

規則：一幅掛布只能有一個地色；時辰只改上緣天空帶（破曉 `#2B2F63→#F2B7A6`、白天 `#8DBBD6→#CFE3EA`、牛歸 `#B8553A→#EF9A2C`、夜 `#121733→#27336E`）。

## 字體系統

- 標題：**Noto Serif TC 900**（Google Fonts），直排店名 `writing-mode:vertical-rl`，字距 .12em。
- 西文／轉寫：**Rozha One**（Google Fonts，Indian Type Foundry 的天城體氣質高反差襯線），用於 kicker、價格、英文名，字距 .18–.22em。
- 內文：Noto Serif TC 400／700，16px，行高 1.75。
- 梵語轉寫（Śṛṅgāra、godhūli…）用內文字體斜體 `.dv`，不另加字體。
- 字級：H1 clamp(2rem,3.5cqi,4rem)（掛布內用容器單位）／H2 clamp(1.8rem,4vw,2.8rem)／kicker .9rem／內文 1rem／註 .8rem。

## 版面與網格

- 首屏＝一整幅掛布：帷幔 46px＋扇貝 22px → 四邊 20px 花帶 → 3:2 畫心（1200×800 邏輯座標）。畫心 `container-type:inline-size`，畫心內的名牌與說明牌用 `cqi` 跟著掛布寬度縮放。
- 中軸對稱；資訊只放在「說明牌」（左上角白卡、2px 墨框）或掛布下方。
- 內容區 `width:min(1180px,calc(100% - 48px))`，段落交替棉布底與靛藍底，段與段之間可插一條 20px 花帶。
- 零旋轉。留白只出現在掛布「外面」；掛布裡面不留白。
- 卡片網格用 container queries：4 欄 → 2 欄（≤980px 容器）→ 1 欄（≤520px 容器）。

## 元件配方

- **導覽（流蘇 jhālar）**：右上一根金桿 `height:7px;background:#D9A42B;border:1.5px solid ink`，垂下三條流蘇：繩 `repeating-linear-gradient(ink 0 3px, gold 3px 6px)` 長度各不同、直排頁牌（棉布底 2px 墨框）、朱色流蘇穗、金鈴。現用頁牌朱底白字、頂上一顆金珠。≤860px 落為底部靛藍橫條。
- **按鈕**：金底墨字 2px 墨框，`clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,8px 100%,0 50%)` 六角牌形；主要動作用朱底。
- **卡片**：棉布底 2px 墨框，畫在上、下緣 6–8px 朱帶，再下面是文字。不圓角、不陰影。
- **表單**：數量步進器＝金色方鈕＋Rozha One 數字；星期選擇用七頭小牛 SVG，選中時戴上番紅花環與金角套（`aria-pressed`）。
- **頁尾**：靛藍底，上方一條花帶，金色小標。

## 動效規則

| 種類 | 做法 | 觸發 | 參數 |
|---|---|---|---|
| ambient | 蓮池水紋（白色小弧成行、慢慢往右漂）、夜空金星呼吸、牛歸時辰的牛塵顆粒、牛尾擺 | 持續（時間驅動） | 水紋 9px/s；星 sin(1.6t)；尾 ±0.35rad、2.1rad/s |
| input | 游標在水面畫出三圈白色橢圓漣漪；靠近牛時牛甩尾；掃過流蘇給角速度、彈簧擺回 | pointermove／pointerdown | 漣漪 1.6s、間隔 ≥140ms；流蘇 k=.045、阻尼 .06 |
| transition | 換頁：一幅朱色掛布從上方垂放（560ms cubic-bezier(.7,0,.3,1)）、下一頁捲上去（720ms）；換幅：畫心 clip-path inset 由下往上捲起 420ms 再放下 520ms | 點連結／點時辰或季節 | WAAPI |
| signature | **八時換幅**：跨進新時辰時，整幅依畫坊五道工序重畫（底色→白底稿→上色→墨線→貼金），說明牌上五格進度；可拖拉「工序」滑桿倒帶 | 真實時刻跨時辰／載入／手動 | 首頁 4.6s、卡片 2.6s |

`prefers-reduced-motion`：直接顯示畫完的一幅（工序跳到 5/5）、環境層只畫一格靜止的水紋與星、流蘇不擺、換頁無掛布；motion-library 背景停在 `seek(.35)`、文字 `seek(1)`。資訊零損失（時辰、季節、工序文字照常）。

### motion-library 元件表（v1.99.0 @73a2af77c）

| ID | 名稱 | 頁 | 參數 | 承載什麼／為什麼適合 | 種類 |
|---|---|---|---|---|---|
| BG-B-29 | Kaleidoscope | index | colors {primary #D9A42B, secondary #EE93AE, bg #1B2350}、duration 16、density 1.1、intensity .8、seed 1989、1:1 | 時辰輪中心的曼陀羅：16 扇鏡射的平塗小形（原始碼只有 fill，無發光無陰影），放在金圈裡像廟前地上的 rangoli；對稱＝特徵④中軸 | ambient |
| TXT-B-17 | Water Reflection | index | {#F3D274, #EE93AE, #121733}、duration 3.2、loop false、seed 9、16:9 | 「月光乳」三字從夜池浮起、倒影在水裡晃——秋季 Sharad Pūrṇimā 月光與蓮池；一次性 | transition |
| TXT-B-26 | Swing Letters | gu | {#C8412A, #D9A42B, #EADBBB}、duration 3.6、loop false、seed 8、16:9 | 「八頭上畫的牛」每個字掛在金桿上晃，像帷幔下的流蘇與牛鈴 | transition |
| BG-B-21 | Ripple Rings | sang | {#F3D274, #EE93AE, #1B2350}、duration 6、density .8、intensity .9、seed 61、16:9 | 洗瓶水槽的同心漣漪——夏幅蓮池水紋的來源；靛藍水面＝特徵② | ambient |
| TXT-A-13 | Ribbon | sang | {#C8412A, #D9A42B, #EADBBB}、duration 2.4、loop false、seed 7、16:9、text「掛上了 ＋卡號」 | 拿到送奶卡時一條朱色緞帶展開寫著卡號，像節日掛上的綵帶 | transition |

重現：`MotionLib.prompt(id)` 可取得各元件的原始開發說明；掛載一律透過 `PS.ml()`（等 `document.fonts.ready`、離屏 `destroy()`、一次性 `loop:false`、canvas `aria-hidden`、`.ml-fb` 保留 HTML 標題）。同一畫面同時運轉 ≤2 個。

## 插畫與圖像風格

- 全部以 Canvas 2D＋Path2D（SVG 路徑字串建構）程式繪製，零點陣圖。
- 母題庫：俯視蓮葉（圓＋缺口＋11 脈）、側視蓮（7 瓣依開合角度展開，閉合時 3 瓣花苞）、側視白牛（身、頸含垂皮、頭、耳、角、四腿、蹄；朝右，`scale(-1,1)` 朝左）、kadamba 樹（七瓣雲狀冠＋番紅花球）、扇貝雲帶、多瓣拱、手印。
- 筆觸：每個形在「上色」工序內，以 `clip(path)` 後刷 6–40 筆短曲線（同色 ±9% 明度、alpha .35–.55），模擬礦物顏料的刷痕；地色刷 420 筆 40px 長橫筆。
- 牛一律白色（即使實物是黑白花）——這是畫巷規矩；要表示實物花色，用卡片下方一小條「本尊」色票。

## Logo 與 Favicon 設計指南

Logo＝朱色多瓣拱（墨框）裡一片靛藍夜，中間一頭白牛（身上一枚番紅手印、金項圈），拱頂上方一朵粉蓮，拱緣五顆金點。Favicon 簡化為：朱拱＋靛藍＋粉蓮＋一顆金點，64×64、2.5px 墨框。不用字母、不用圓形徽章。

## Do & Don't

**Do**
- 一幅只一個地色；母題成列重複、列列相向。
- 先白底稿再上色（畫面上看得出「白影子」階段）。
- 金只做線與點；墨線最後上。
- 讓畫面隨時間（季節／時辰）改變，而不是隨捲動視差。

**Don't（含去 AI 化禁令）**
- 不畫神像、不用神名做行銷；神龕位置放名牌或留空。
- 不做紫藍漸層、不做發光、不做玻璃擬態、不做圓角陰影卡。
- 不把蓮花畫成 emoji 或 icon 字型；不用 Lorem ipsum。
- 不在掛布裡留大片空白；不把母題隨機亂撒（要成列）。
- 不用「EST. 19xx」徽章；不用「在快節奏的世界裡」之類文案。品牌敘事從產業長出來（例：乳品＝牛、送奶時辰＝八次開簾）。

## 頁面骨架範例

```html
<section class="shrine">
  <div class="valance"><span>ŚRĪ · BRAND · 1989</span></div>
  <div class="hangwrap">                                  <!-- 3×3 grid：花帶包住畫心 -->
    <div class="band"></div><div class="band v"></div>
    <div class="hang" id="hang">                           <!-- container-type:inline-size；aspect-ratio:3/2 -->
      <!-- PS.Hanging 會插入 canvas.pw-base 與 canvas.pw-over -->
      <div class="niche"><h1>店名</h1><span class="en">ROMANIZED</span></div>
    </div>
    <div class="band v"></div><div class="band"></div>
    <div class="placard">此刻・時辰・這一幅・工序 ▮▮▮▯▯ <input type="range"></div>
  </div>
</section>
<script>
  const h = new PS.Hanging(document.getElementById('hang'), {dur:4.6});
  const n = PW.now();            // {season, hour}
  h.show(n.season, n.hour, true); // 依五道工序畫出
</script>
```

## 技術實作與相容性

### 1. Canvas 2D＋Path2D（SVG 路徑字串）——承載特徵①②⑤與 signature

- 用途：所有母題以 `new Path2D('M…')` 建構一次、重複 `fill/stroke/clip`；一幅掛布編譯成約 90–400 筆「工序指令」（每頭牛、每朵蓮各佔五筆，一道工序一筆）`{st, f(ctx)}`，依 `st`（0 底色→4 貼金）穩定排序後逐筆執行——畫到第 n 筆就是工序的第 n 步，因此可增量作畫、可倒帶（倒帶時從 0 重畫到 n）。
- 支援：MDN〈Path2D() constructor〉Baseline Widely available（2016-08 起各瀏覽器皆可；Firefox 31+、Chrome 68+ 完整支援字串參數、iOS Safari 8+）；caniuse `path2d`、`mdn-api_path2d_path2d`。`Path2D.addPath(path, DOMMatrix)` 用於環境層挖掉神龕空位（`clip(path,'evenodd')`）。
- fallback：無 JS／無 canvas 時 `<noscript>` 內有一張靜態 SVG（天、草地、朱拱），店名與所有資訊都在 HTML 裡。

### 2. 時間驅動＋matchMedia（真實時刻改變畫面）——承載 signature 與特徵④的「依季依時換幅」

- `PW.now()` 取本地時間 → 八時（Maṅgalā 04:30…Śayana 19:00）與四季（春 2–4 月、夏 5–8、秋 9–10、冬 11–1）；每 30 秒比對一次，跨時辰就以五道工序重畫。時辰決定天空帶、蓮花開合（bloom 0–1）、星、月、牛塵、牛是否低頭吃草。`matchMedia('(prefers-reduced-motion: reduce)')` 決定是否跳過工序動畫。
- 支援：`Date`、`matchMedia` 為 Baseline Widely available（MDN）。
- fallback：使用者可在時辰輪上點任何一格、或點季節卡，手動換幅；「回到此刻」鈕恢復時間驅動。

### 3. CSS container queries＋容器單位 cqi——承載特徵④的比例

- 畫心 `.hang{container-type:inline-size}`：神龕名牌 `width:16cqi; bottom:3.4cqi; h1{font-size:3.5cqi}`，與 canvas 裡的拱（1200 寬座標中寬 236、離底 40）永遠對齊；`@container hang (max-width:620px)` 放大字級。說明牌以 `@container shrine (min-width:900px)` 決定浮在掛布角落或落到掛布下方；牛卡網格與送奶表單也用 `@container`。
- 支援：caniuse〈CSS Container Query Units〉／MDN `<length>` 容器查詢單位（Chrome／Edge 105+、Safari 16+、Firefox 110+，2023-02 起為 Baseline）。
- fallback：不支援時 `cqi` 失效，名牌退回預設字級並仍置中於拱上方；版面以一般 block 排列，不破版。

### 4. Web Animations API（轉場）

換頁掛布與畫心捲起皆以 `Element.animate()`；無 `animate` 或 reduced-motion 時直接跳轉。

### 效能（本輪量測，node＋@napi-rs/canvas 無頭環境，1200×800）

- 單頁大小：index 約 109KB、gu 約 98KB、sang 約 107KB（含 50KB motion-library 子集），皆 <350KB。
- 四幅的指令數與完整執行時間：春 87 筆／31ms、夏 397 筆／43ms、秋 132 筆／19ms、冬 123 筆／21ms（一次性，分散在 4.6s 工序動畫中，每幀 <2ms）；組譯 <1ms，首屏 JS 遠低於 100ms 預算。環境層每幀 0.9–2.5ms（夏幅水紋最多），60fps 有餘裕。
- 離屏時 IntersectionObserver 停止 rAF；motion-library 元件離屏 `destroy()`。
