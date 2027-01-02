---
name: cloisonne-jingtai-gilt-wire
description: Chinese cloisonné (jingtai lan) style — every colour area fenced by a gilt wire of constant width, one opaque glaze per cell on a turquoise ground, spiral filler wire in every empty space, twining-lotus and ruyi-cloud motifs arranged in vessel-like horizontal registers, finished as polished glass with gilt rims.
---

# 景泰藍掐絲琺瑯 Cloisonné — Jingtai Gilt-Wire Enamel

> 範例站：`sites/kim-tsiong`（金章徽章所，臺北萬華，1958 年起）。型錄「繪畫與材質」2027-01-02 新增條目，全館第 1 站。

## 設計哲學

掐絲琺瑯是在金屬胎上用扁銅絲圍出一格一格的小隔間（cloisons），把玻璃質釉料點進去、入窯熔燒、磨平、鍍金的工藝。技法經拜占庭與伊斯蘭世界在元代傳入中國，明代宮廷作坊把它推到高峰；明景泰年間（1450–1457）的作品最受晚明收藏家推崇，「景泰藍」後來成了整個門類的俗稱，不過傳世「大明景泰年製」款的器物很多是後加的款（Met 與 2025 年《He jishu》的 CT／XRF 研究都談到拼組與後刻款的問題）。參照：臺北故宮〈掐絲琺瑯鳧式爐〉（明，約 16 世紀早期）、Met 所藏明代纏枝蓮紋掐絲琺瑯器、Google Arts & Culture 的明代蓮紋掐絲琺瑯盒。

它長成這樣的原因全在工序限制：

- **顏色一定要被圍住**：釉是熔化的玻璃，沒有絲擋著就會流到隔壁。所以每一塊顏色都有一圈等寬的金屬線，圖像語言是「線圈＋填色」，不是筆觸。
- **一格只能放一缸**：兩缸釉放在同一格會在窯裡互融變髒，所以要深淺就再掐一根絲隔開。結果是平塗、零漸層，色階靠格子數量堆出來。
- **地不能空**：大面積的單色地在燒成時容易裂、容易鼓，所以匠人在空地上彎滿小螺旋「填絲」——這變成了這個風格最有辨識度的紋理。
- **器身是一圈一圈的**：紋樣跟著瓶、爐、碗的器形分帶——口沿回紋、肩部如意雲頭、腹部纏枝蓮、足部蓮瓣——每帶之間以鍍金的口沿隔開。
- **最後是玻璃與金**：磨光讓絲與釉齊平，鍍金讓露出的銅變成金線。燈一照，每根絲都是一條亮線，釉面有一整片鏡光。

本風格的態度：**線先於色、色不跨格、地不留白、分帶成器、磨出光來。**

## 本風格的 5 個不可省略特徵

拿掉任何一項就不是掐絲琺瑯了（會變成普通裝飾插畫、伊斯蘭幾何、或平面 Art Deco）。

**① 等寬金絲圍住每一塊顏色＋空地填滿螺旋填絲**——絲寬全圖固定（本站 2.6/512 單位；小圖示 2px），端點圓頭；地上每一處空白都要彎一個 2.4 圈的小螺旋。連網頁底色都是填絲。

```css
body{background:#2B9AA0 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='46' height='40'%3E%3Cg fill='none' stroke='%23D4A546' stroke-width='1.4' stroke-linecap='round'%3E%3Cpath d='M11 10c0-1.6 2.6-1.6 2.6.4 0 2.8-4.4 2.9-4.9-.3-.6-4 5.2-5.2 7-1.6 1.4 2.9-.2 6.4-3.4 7.4'/%3E%3Cpath d='M34 30c0 1.6-2.6 1.6-2.6-.4 0-2.8 4.4-2.9 4.9.3.6 4-5.2 5.2-7 1.6-1.4-2.9.2-6.4 3.4-7.4'/%3E%3C/g%3E%3C/svg%3E")}
```
```svg
<!-- 一格＝填色＋同一根絲描邊；不要用 stroke 粗細變化 -->
<path d="M256 244Q280 214 256 180Q232 214 256 244Z" fill="#F1ECDD" stroke="#D4A546" stroke-width="2.6" stroke-linejoin="round"/>
```

**② 一格一缸、七缸定色、零漸層**——景泰藍地 `#2B9AA0` 為主，寶石藍 `#1F3F8C`、珊瑚紅 `#C8413A`、明黃 `#E8B733`、象牙白 `#F1ECDD`、孔雀綠 `#3F8A4E`、葡萄紫 `#6A3A6B`；任何一格只用一色，深淺用「再隔一格」。唯一允許的「不平」是砂眼——釉面上 0.5–1.6 單位的小暗點。

```css
:root{--tq:#2B9AA0;--la:#1F3F8C;--co:#C8413A;--ye:#E8B733;--wh:#F1ECDD;--gr:#3F8A4E;--au:#6A3A6B;--gilt:#D4A546}
.cell{background:var(--co);border:2px solid var(--gilt)} /* 不准 linear-gradient */
```

**③ 纏枝蓮、蓮瓣、如意雲頭、回紋四種母題**——正面蓮花（八瓣＋內層八瓣錯開 22.5°）、正弦纏枝藤（r = R + A·sin(kθ)）上交替朝內外的葉與蓮頭、尖頂蓮瓣開光、下垂的如意雲頭、方折回紋。不畫寫實花、不畫透視。

```svg
<!-- 如意雲頭帶：雲頭朝下垂，白釉心＋明黃雲眼 -->
<pattern id="ruyi" width="92" height="46" patternUnits="userSpaceOnUse"><rect width="92" height="46" fill="#C8413A"/>
<path d="M0 0h92v4H80c-4 0-6 3-6 7 0 5 6 6 6 12 0 8-9 12-14 12-4 0-5 4-5 7 0 2-2 4-15 4s-15-2-15-4c0-3-1-7-5-7-5 0-14-4-14-12 0-6 6-7 6-12 0-4-2-7-6-7H0Z" fill="#F1ECDD" stroke="#D4A546" stroke-width="2.4"/></pattern>
```

**④ 器身分帶＋開光**——版面由上到下是口沿回紋帶 → 肩部如意帶 → 腹部主紋 → 足部蓮瓣帶，每一段之間一道鍍金口沿（平金＋上亮線＋下暗線）；文字一律放進象牙白「開光」框（雙金絲＋四角如意）。

```css
.rim-gilt{height:12px;background:#D4A546;border-top:2px solid #F3DA8E;border-bottom:2px solid #8C6420}
.kaiguang{background:#F1ECDD;border:3px solid #D4A546;box-shadow:0 0 0 3px #1D7479,0 0 0 6px #D4A546;padding:28px 30px}
```

**⑤ 磨光釉面的鏡光＋鍍金口沿＋楷書款識**——釉面是玻璃：一個跟著光走的緊湊高光點；金絲是圓脊金屬：每根絲都有一條亮線。器底有直排楷書款識（本站「金章所製」，不冒用「大明景泰年製」）。

```css
.kuan{writing-mode:vertical-rl;font-family:"LXGW WenKai TC",serif;font-weight:700;letter-spacing:.2em;color:#1F3F8C;background:#F1ECDD;border:2px solid #D4A546;box-shadow:0 0 0 2px #F1ECDD,0 0 0 4px #D4A546;padding:12px 7px}
.wire-type{color:#C8413A;-webkit-text-stroke:2px #D4A546;paint-order:stroke fill} /* 字也是掐絲 */
```

## 色彩系統

| 角色 | hex | 用途 | 比例 |
|---|---|---|---|
| 景泰藍地 | `#2B9AA0` | 頁面底、紋樣地 | 35% |
| 寶石藍 | `#1F3F8C` / 深 `#142A60` | 分帶地、hero 區、頁尾 | 22% |
| 象牙白 | `#F1ECDD` | 開光框、瓣心 | 18% |
| 鍍金 | `#D4A546`（亮 `#F3DA8E`／暗 `#8C6420`） | 所有絲、口沿、框線 | 12% |
| 珊瑚紅 | `#C8413A` | 蓮瓣、標題字、主按鈕 | 7% |
| 明黃 | `#E8B733` | 蓮心、雲眼、次按鈕 | 4% |
| 孔雀綠／葡萄紫 | `#3F8A4E`／`#6A3A6B` | 藤葉；紫只給特定器 | 2% |
| 銅胎 | `#B8703E` | 未鍍金前的絲、未點藍的格 | 工序狀態用 |

規則：金只做線與口沿，不做面；紅永遠被金絲圍住；不加陰影模糊，唯一的光是算出來的鏡光。

## 字體系統

- 標題：Noto Serif TC 900（Google Fonts），套 `.wire-type` 金描邊。H1 clamp(50px,7.4vw,98px)、H2 28–46px、H3 19px。
- 楷書：LXGW WenKai TC 400/700——款識、導覽、工序小標、說明（17–22px）。
- 英文：Cormorant Garamond 600 全大寫、字距 .14em，僅作小標。
- 內文 Noto Serif TC 500，17px / 1.75。

## 版面與網格

- 最大寬 1180px，左右 clamp(16px,3vw,40px)。
- 首屏：左 1.08fr 打光章（正方形）、右 1fr 開光文字框＋直排款識。
- 分帶順序固定：回紋（34px）→ 內容 → 鍍金口沿（12px）→ 如意帶（46px）→ 內容 → … → 鍍金口沿 → 蓮瓣帶（54px）→ 頁尾。
- 器物陳列用「錯落托盤」：五欄，第 2、4 件下沉 64px、第 3 件 22px；不做置中等寬三卡。
- 零旋轉（器物 hover 時才 −8°）。開光之間留 22–28px。

## 元件配方

- **nav**：黏頂口沿帶——寶石藍條上三個象牙白橢圓開光（`border-radius:40%/60%`），現用頁珊瑚紅底白字；下方接一條回紋帶。
- **按鈕**：明黃底、暗金 2px 框、內圈亮金 inset；主按鈕珊瑚紅。直角。
- **卡片**：一律 `.kaiguang`；器物卡上方壓一枚 SVG 章，負 margin 蓋進框裡。
- **表單**：fieldset 用金框，legend 楷書；輸入框白底金框。
- **footer**：鍍金口沿＋蓮瓣帶＋深寶石藍三欄，最下方一行做法來源與虛構聲明。

## 動效規則

| 類型 | 本站實作 | 觸發 | 數值 |
|---|---|---|---|
| ambient | 閒置 2.6s 後，打光燈沿橢圓繞章（WebGL uniform） | 時間 | 角速度 0.32 rad/s，半徑 .62×.5 |
| input | 游標／觸控／陀螺儀即時移動燈位，金絲圓脊與釉面鏡光跟著走 | pointermove、deviceorientation | 每幀重繪，<16ms |
| transition | 換頁時回紋金帶由上壓下（clip-path inset，WAAPI），下一頁收回；工序頁換道時章 scale .955＋rotate −4°，燒藍道加窯火光暈 | 點內部連結、捲到下一道 | 420ms／520ms cubic-bezier(.7,0,.2,1)；窯火 1.2s |
| signature | **擦拭拋光**：訂製頁〈點一枚〉磨光階段，按住在章上來回擦，指標把 512² 粗糙度貼圖一圈圈擦暗，WebGL 鏡面指數 10→260 跟著變，霧面變鏡面；擦到 72% 才能鍍金，鍍金時銅絲 1.6s 轉金 | pointerdown＋move | 擦痕半徑 40、每次 α .2；鍍金 smoothstep |

reduced-motion：燈不繞行（停在左上）、不換頁壓帶、窯火與鍍金直接到終態、motion-library 背景停 `seek(.35)`、文字停 `seek(1)`；游標打光照常（使用者自己在動），資訊零損失。

### motion-library 元件表（PLAYBOOK §2.8）

來源：`wenxiangxiao/motion-library` 1.102.0 @2b83abf2f，`tools/ml-prune.js`＋terser 每頁子集 44–50KB，`tools/ml-smoke.js` smoke ok。出處 `MotionLib.prompt(id)`。

| ID | 名稱 | 頁 | 參數 | 類型 | 承載什麼／為什麼適合 |
|---|---|---|---|---|---|
| BG-B-15 | Truchet Tiles | index | primary `#D4A546` secondary `#C8413A` bg `#2B9AA0`，duration 9，density .8，intensity .9，seed 7，1:1，loop | ambient | 「七缸釉」旁的釉面磚樣：凸起的金色釉弧線、勾縫與慢慢掃過的釉面反光，就是掐絲與磨光的縮影 |
| TXT-B-16 | Circle Text | index | primary `#D4A546` secondary `#C8413A` bg `#1D7479`，3.2s，once，16:9 | transition | 「校徽・廟章・獎章・年資章」繞成一圈再攤平——徽章邊緣的環形銘文 |
| TXT-B-37 | Letter Assemble | gongxu | primary `#D4A546` secondary `#C8413A` bg `#142A60`，2.6s，once，16:9 | transition | 「掐絲琺瑯七道工序」逐字飛進治具裡組好——像把銅絲一段段立到胎上 |
| SHP-38 | Spirograph | gongxu | primary `#1F3F8C` secondary `#C8413A` bg `#F1ECDD`，8s，loop，intensity .9，seed 1961，1:1 | ambient | 畫稿那一道：齒輪在棉紙上畫出閉合的十二瓣花，放射對稱正是圓章紋樣的起稿法 |
| TXT-A-26 | Flip | ting | primary `#C8413A` secondary `#D4A546` bg `#1F3F8C`，1.8s，once，16:9 | transition | 「點一枚」三個字像章一樣翻到正面 |

元件都不擔任 signature；同畫面同時運轉 ≤2 個；容器保留原 HTML 標題（`.ml-fb`），canvas `aria-hidden`。

## 技術實作與相容性

1. **原生 WebGL shader（A 渲染層）**：紋樣先畫成三張 Canvas 2D 貼圖——color、height（絲 255／釉 92–190／胎 40，絲用 2.2→1.6→1 倍寬階梯描邊做圓脊）、metal（絲與露銅 = 1）——外加一張 512² 粗糙度貼圖。片段著色器以高度差分求法線、Blinn-Phong：釉為白色鏡光、金屬以 `mix(銅,金,uGild)` 上色。WebGL 1 語法，相容面最大；caniuse 顯示 WebGL 2 亦已 Baseline（Chrome／Edge 79+、Firefox 51+、Safari 15+，web-features 標為 2024-03 起 Widely available）。fallback：`getContext('webgl')` 失敗或 shader 編譯失敗時，保留建置期 inline 的同一張 SVG（首頁、工序頁）或點藍用 SVG（訂製頁），拋光改為 CSS 高光層依擦拭距離淡入。
2. **DeviceOrientation（D 輸入層，附桌機游標替代）**：`DeviceOrientationEvent` 為 Baseline Widely available（2023-09 起）；`DeviceOrientationEvent.requestPermission()` 非 Baseline、僅 iOS Safari 14.5+ 等需要，且須由使用者點擊觸發、僅限 HTTPS——本站以 `typeof requestPermission==='function'` 偵測，有才顯示「接上陀螺儀」按鈕。查證：MDN〈DeviceOrientationEvent: requestPermission() static method〉、caniuse `mdn-api_deviceorientationevent_requestpermission_static`。
3. **程序化圖樣生成（E 生成層）**：`KC.design()` 以決定性 PRNG（mulberry32）生成全部格子與絲：蓮瓣帶開光、正弦纏枝藤（evenodd 環帶）、葉與蓮頭、中心八瓣蓮，再以六角格取樣＋特徵點距離排除，在剩下的地上放 2.4 圈阿基米德螺旋填絲。同一份資料同時輸出 SVG 字串（建置期 inline 與訂製頁點選）與 Path2D（WebGL 貼圖），訂製頁的格子狀態機（空 → 濕 → 下沉 → 補藍 → 燒成）就掛在 cell index 上。
4. 其他：Path2D 以 SVG 路徑字串建構（MDN Baseline Widely available）；Intl.DateTimeFormat 算交件日；IntersectionObserver 驅動工序道與離屏暫停。

**效能實測（建置環境）**：三頁單檔 188／188／199KB（≤350KB）；design() 生成 135 格＋224 絲 <8ms（node）；貼圖 1024² 三張繪製為一次性成本，之後每幀只跑一個全螢幕四邊形；IntersectionObserver 離屏即停 rAF。

## 插畫與圖像風格

全站零點陣圖。所有圖都是「格子＋絲」：先決定絲，再決定色；禁止筆觸、漸層、投影。器物陳列用同一支生成器換參數（瓣數 10–20、中心瓣 5–12、是否有蓮頭）與配色，維持同一種絲寬。工序頁的畫稿階段是棉紙色格＋墨色絲，銅胎階段是 `#B8703E`。

## Logo 與 Favicon 設計指南

圓章：外圈鍍金口沿、寶石藍地、一朵三瓣正面蓮（白心瓣、兩側珊瑚紅瓣）、下方景泰藍蓮座、明黃蓮心，所有色塊 1.6 單位金絲圍住。Favicon 為同一支 SVG 的 data URI；小於 24px 時仍保留金絲。

## Do & Don't

- Do：每一塊顏色都有金絲；空地放填絲；文字進開光；分帶之間放鍍金口沿。
- Do：色階用格子堆（外瓣紅、內瓣白），不要用透明度。
- Don't：漸層、模糊陰影、玻璃擬態、霓虹發光、圓角卡片陣列。
- Don't：冒用「大明景泰年製」款；不要畫龍（宮廷專用母題，一般商號不用）。
- Don't：紫藍漸層 hero、置中三卡片、emoji 圖示、Lorem ipsum、EST. 19xx 徽章。
- Don't：把金用成大面積底色——金只做線。

## 頁面骨架範例

```html
<header class="neck"><div class="bar"><a class="brand" href="index.html">…圓章 SVG…<span>店名</span></a>
 <nav><a href="index.html" aria-current="page"><small>THE SHOP</small>店</a><a href="gongxu.html"><small>SEVEN STEPS</small>工序</a><a href="ting.html"><small>FILL ONE</small>訂製</a></nav></div>
 <div class="huiwen" aria-hidden="true"></div></header>
<main>
 <section class="reg lapis"><div class="wrap hero">
  <div class="stage"><div class="svgf">…靜態 SVG 章…</div><canvas aria-hidden="true"></canvas></div>
  <div class="kaiguang"><h1 class="wire-type">店名</h1><p>…</p><span class="kuan">金章<br>所製</span></div>
 </div></section>
 <div class="rim-gilt"></div><div class="ruyi"></div>
 <section class="reg"><div class="wrap">…器物錯落托盤…</div></section>
</main>
<div class="rim-gilt"></div><div class="lianban"></div><footer class="base">…</footer>
```
