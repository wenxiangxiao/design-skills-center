---
name: berlin-dada-photomontage
description: Berlin Dada photomontage (1919–1920) as a web style — grey rotogravure photo fragments cut with a knife into hard-edged polygons, scale-clashing heads and machine parts, headlines assembled from clashing typefaces, newsprint ground with a single Dada red, diagonal anti-grid overlap, printer's manicules and rubber stamps.
---

# 柏林達達照片蒙太奇 Berlin Dada Photomontage

> 示範站：`sites/phau-kng/`（吳記砲鋼刀 GÔ͘-KÌ・金門宣傳彈殼菜刀鋪）。型錄「現代主義與構成／達達拼貼 Dada」條目的第 1 個專屬站。

## 設計哲學

**年代與地點**：柏林，1918 年底到 1920 年。第一次世界大戰剛結束、德意志帝國垮台、斯巴達克起義與威瑪共和國成立，Club Dada 在這個時候成形。代表人物：Hannah Höch（〈用廚刀切開德國最後的威瑪啤酒肚文化時代〉*Schnitt mit dem Küchenmesser Dada durch die letzte weimarer Bierbauchkulturepoche Deutschlands*，1919–20，Berlin Nationalgalerie 藏）、Raoul Hausmann（〈藝術評論家〉1919–20、光音詩海報 *fmsbw* 1918）、John Heartfield 與 George Grosz（自稱「發明」照片蒙太奇；Heartfield 後來在 1930 年代的 *AIZ* 封面把它變成政治武器）、Johannes Baader。刊物：《Der Dada》第 1–3 號（1919–20，Hausmann 編）。集大成的展覽：**第一屆國際達達展覽會** *Erste Internationale Dada-Messe*（1920 年 6–8 月，柏林 Dr. Otto Burchard 畫廊）。

**它為什麼長成這樣——三個製作限制**：
1. **材料是現成的印刷品。** 1910 年代末的德國畫報（如 *Berliner Illustrirte Zeitung*）用照相凹版（rotogravure）印刷：連續調的灰褐色照片、沒有網點。達達藝術家不畫圖，他們拿刀和剪刀把畫報上的頭、機器、群眾、字剪下來。所以畫面是**灰的、照片質感的、邊緣是被切出來的直線**。
2. **反對「藝術」的手藝與構圖。** 他們稱自己是 *Monteur*（裝配工），不是畫家。不用透視、不用主從、不求平衡：比例故意錯亂（大頭配小身體、齒輪比人高），元素斜著互相壓住。
3. **字也是剪來的。** 標題用不同來源的字拼起來：粗黑體、Fraktur 哥德體、Didone 義大利體同一行出現，字級亂跳、逐字旋轉——一種「綁架信」式的排版。顏色極少：報紙底、黑、灰，加一點紅（或 Höch 常用的淡水彩粉、淡藍）。

**與相近條目的分界**：
- 綜合立體派拼貼 *papier collé*（1912–14）：貼的是壁紙、報紙與木紋紙，搭配炭筆素描，目的是拆解視角——這裡貼的是**照片**，主題是機器、群眾與政治。
- 龐克影印剪貼（1976–）：黑白高反差影印、粗網點、手寫字——這裡是**連續調凹版灰**、印刷鉛字、一抹紅。
- 未來派自由字（pi-pok）：字代表聲音與速度，有速度線與擬聲——這裡沒有速度，字是**剪下來的物件**。
- 俄國構成主義（rakurs）：紅黑幾何、斜軸、照片作宣傳——那是建設性的秩序；這裡是**刻意的混亂與嘲諷**，沒有網格。

## 本風格的 5 個不可省略特徵

### ① 凹版灰照片剪片（刀切多邊形）
畫面主體是灰褐色連續調「照片」：機器零件、人頭、器物、風景。每一張都用直線切成不規則多邊形（不是圓角卡片、不是手撕毛邊），帶照片自己的背景。比例互相衝突。
```html
<svg class="defs" width="0" height="0"><defs>
 <filter id="grav" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" seed="7" result="n"/>
  <feColorMatrix in="n" type="saturate" values="0" result="g"/>
  <feComposite in="SourceGraphic" in2="g" operator="arithmetic" k1="0" k2="1" k3=".22" k4="-.11" result="m"/>
  <feColorMatrix in="m" type="matrix" values=".96 .04 0 0 .02 .02 .94 .02 0 .01 0 .06 .86 0 0 0 0 0 1 0" result="s"/>
  <feComposite in="s" in2="SourceAlpha" operator="in"/>
 </filter></defs></svg>
<div class="pc" style="width:33%;left:25%;top:64%;transform:translate(-50%,-50%) rotate(-7deg);
 clip-path:polygon(1.2% 3.4%,97% 0%,100% 91%,52% 100%,0% 94%)">
 <svg viewBox="0 0 220 260"><g filter="url(#grav)">…灰階漸層繪成的物件…</g></svg></div>
```
灰階只用 `#2B2722 → #4A443B → #8B8273 → #C9C1B0 → #ECE6D6` 這條帶暖的凹版色階。

### ② 字體衝突的標題
同一個標題至少三種字族：粗黑體（Anybody wdth 150／wght 900）、Didone 義大利體（Bodoni Moda italic）、Fraktur（UnifrakturMaguntia）；中文用明體／黑體／楷體三種輪流，加一格反白、一格紅底。字級跳動 ±25%，逐字可旋轉。
```html
<h1><span class="rn"><i class="f-m">吳</i><i class="f-h inv">記</i><i class="f-k">砲</i><i class="f-m redb">鋼</i><i class="f-h">刀</i></span>
<span class="lat"><i class="vf">G</i><i class="f-d">ô͘</i><i class="vf">K</i><i class="f-f">ì</i> <i class="vf">D</i><i class="vf">A</i><i class="f-f" style="color:#D2352A">D</i><i class="vf">A</i></span></h1>
```
```css
.f-m{font-family:"Noto Serif TC",serif;font-weight:900}.f-h{font-family:"Noto Sans TC",sans-serif;font-weight:900}
.f-k{font-family:"LXGW WenKai TC","Kaiti TC",serif;font-weight:700}
.f-d{font-family:"Bodoni Moda",serif;font-style:italic;font-weight:800}.f-f{font-family:"UnifrakturMaguntia",serif}
.vf{font-family:"Anybody",sans-serif;font-variation-settings:"wdth" var(--w,100),"wght" var(--g,700)}
.inv{background:#1B1A17;color:#ECE6D6}.redb{background:#D2352A;color:#ECE6D6}
```

### ③ 報紙底＋凹版灰＋一抹達達紅
底色是報紙 `#ECE6D6`（約 45%），凹版灰群（約 30%），墨 `#1B1A17`（15%），**紅 `#D2352A` 只佔 6–8%**，Höch 式淡水彩粉 `#E6B1A6` 與淡藍 `#A9BDC6` 合計不超過 3%。不用飽和第二色、不用發光、不用 UI 漸層；唯一的漸層是照片內部的明暗。
```css
:root{--np:#ECE6D6;--ink:#1B1A17;--g1:#4A443B;--g2:#8B8273;--g3:#C9C1B0;--red:#D2352A;--pink:#E6B1A6;--blue:#A9BDC6}
body{background:var(--np);background-image:repeating-linear-gradient(0deg,rgba(27,26,23,.025) 0 1px,transparent 1px 3px)}
```

### ④ 反網格：斜軸、重疊、穿出邊界
沒有置中、沒有等寬欄。元素以 −9°～+14° 擺放、互相壓住、標題壓進拼貼板裡（負 margin），區塊整段 `skewY(-2deg)`。對齊只允許「錯位對齊」——一條邊故意差半個字。
```css
.side h1{margin-left:-9vw;transform:rotate(-3deg);transform-origin:left}
.sixty{transform:skewY(-2deg)}.sixty>*{transform:skewY(2deg)}
.it2{grid-column:7/13;margin-top:12vh}.it4{grid-column:8/12;margin-top:-6vh}
```

### ⑤ 機器零件與印刷裝飾：齒輪、軸承、指示手、膠印章
齒輪、滾珠軸承、刀刃這類機器零件是達達的固定母題（人被機械化）；排版上用活字盤裡現成的裝飾：指示手 ☞（manicule）、粗細雙線、紅色方框膠印章。
```html
<svg class="mani" viewBox="0 0 44 20"><path d="M1 4h7v12H1z"/><path d="M9 5h8c2 0 3 1 4 1h17c3 0 3 4 0 4H24v1h3c2 0 2 3 0 3h-3c2 0 2 3 0 3h-3c2 0 2 3-1 3H12c-2 0-3-1-3-2z"/></svg>
<span class="stamp">此</span>
```
```css
.stamp{border:3px solid #D2352A;color:#D2352A;font:900 14px/1.2 "Noto Sans TC";padding:4px 8px;transform:rotate(-7deg)}
.rule{border:0;border-top:6px solid #1B1A17;box-shadow:0 4px 0 #ECE6D6,0 6px 0 #1B1A17}
```
齒輪用程式生成（n 齒 × 4 點的多邊形＋中心孔），`fill="url(#gDisc)"` 放射灰漸層。

## 色彩系統

| 色 | hex | 用途 | 比例 |
|---|---|---|---|
| 報紙 | `#ECE6D6` | 底、剪片背紙、字底 | 45% |
| 凹版亮灰 | `#C9C1B0` | 照片亮部、拼貼板底 | 12% |
| 凹版中灰 | `#8B8273` | 照片中間調、次要字 | 10% |
| 凹版暗灰 | `#4A443B` | 照片暗部、註記字 | 8% |
| 墨 | `#1B1A17` | 字、框線、反白塊 | 15% |
| 達達紅 | `#D2352A` | 一個字、一塊紙、印章、刀線 | 7% |
| 水彩粉 | `#E6B1A6` | Höch 式淡彩補片 | 2% |
| 淡藍 | `#A9BDC6` | 極少量補片 | 1% |

## 字體系統

Google Fonts：Anybody（可變 wdth 50–150、wght 100–900）、Bodoni Moda（italic、opsz、wght）、UnifrakturMaguntia、Noto Serif TC 500/900、Noto Sans TC 400/700/900、LXGW WenKai TC 400/700。
- 內文：Noto Serif TC 500，16–17px，行高 1.7。
- 標題 scale：46 → 72 → 116px（clamp 隨視窗），字級在同一行內 ±25% 跳動。
- 小標籤：Anybody wdth 60–150、wght 900、全大寫、字距 .06–.08em，德文（Werkstatt、Öffnungszeit、Messe）呼應柏林。
- 數字：序號用 Fraktur（UnifrakturMaguntia），價格用 Anybody wdth 130 黑底反白，計數用 Bodoni italic。

## 版面與網格

- 首頁：左 1.55fr 拼貼板（aspect-ratio 10/8.4，2px 墨框）＋右 1fr 側欄；標題負 margin 壓進板子。
- 內頁：12 欄 grid 但每件展品故意錯欄（1/7、7/13＋12vh 下移、8/12＋−6vh 上移）。
- 旋轉角度庫：−9、−7、−4、−3、−2、3、6、9、11、13°；同一畫面內不得兩個相鄰元素同角度。
- 留白：區塊間 10–14vh；拼貼板內**不留白**，剪片要壓到板邊被裁掉。
- ≤860px：單欄；導覽落為底部橫條；拼貼板全寬，`touch-action:pan-y` 讓直向滑動照常捲頁。

## 元件配方

- **導覽（剪報條 clipping-label-nav）**：右上固定三條貼上去的剪報——第 1 條明體白底墨框 −4°、第 2 條黑體反白 +3° 左移 14px、第 3 條楷體粉底 −2°；每條前有指示手 ☞，現用頁的手變紅、右上蓋一枚紅框「此」章。hover 轉正左移 20px。
- **按鈕**：2.5px 墨框、報紙底、各自不同字族與 ±2° 旋轉；按下態反白；hover 紅底。
- **展品卡**：不是卡片——一張刀切多邊形的照片剪片（rotate var(--r)）＋左上壓一個超大紅色 Fraktur 序號＋混字族品名＋黑底反白價格＋左 6px 墨線說明。
- **表單**：select 與按鈕同配方；傳單是 1.5px 灰框的小紙條，四種皮（報紙／紅字／反白／粉）。
- **頁尾**：6px 墨線上緣、三欄，店名用三種字族拼、轉 −2°；註記灰字寫明史實與虛構分界。

## 動效規則

| 種類 | 本站自製實作 | 觸發 | 數值 |
|---|---|---|---|
| ambient | 拼貼板上的齒輪轉動（大齒輪 24s 順轉、小齒輪 15s 逆轉）；刀展頁抬頭的 BG-B-24 交叉排線光影 | 自動 | linear infinite |
| input | 可變字：標題裡每個 `.vf` 字母有種子決定的 wdth/wght，游標 220px 內被擠到 wdth 150／wght 900（smoothstep 衰減）；展品照片 hover 轉正放大 1.04 | pointermove（rAF 合併，<16ms） | cubic-bezier(.3,1.5,.5,1) 280ms |
| transition | 換頁：三條剪報（黑體報紙／Didone 反白／Fraktur 紅）以 −8°、+6° 摔上來蓋住畫面，下一頁再左右切走；結果欄以 clip-path 由左向右「剪開」 | 點內部連結 | 300ms cubic-bezier(.2,1.4,.4,1) 進、440ms cubic-bezier(.7,0,.2,1) 出 |
| signature | **刀切重拼**：在拼貼板上按住拖過去＝一刀；刀線經過的每張剪片沿線被切成兩個 clip-path 多邊形，兩半沿法線各推開 7–16px、各轉 1–3.5°（彈簧 k .14、阻尼 .7）；切下的碎片可用「手」抓起來甩（摩擦 .93、撞邊反彈 .6）。切過的會一直被切，最多 72 片 | pointerdown→pointerup | — |

`prefers-reduced-motion`：齒輪停、可變字固定在種子軸值、換頁剪報與結果剪開取消、切開的兩半直接跳到終點、拋擲取消（碎片停在放手處）、傳單不落下而直接散在空中；motion-library 背景停在 `seek(.35)`、文字停 `seek(1)`。資訊零損失。

自我限制：不淡入、不滾動揭示、不發光、不用陰影浮起卡片、不跑馬燈。

### motion-library 元件表（v1.98.0 @969f12003）

| ID | 名稱 | 頁 | 參數 | 種類 | 承載什麼／為什麼適合 |
|---|---|---|---|---|---|
| TXT-B-39 | Crumble Down | index | text「八二三 傍晚六點半」、colors {primary #D2352A, secondary #8B8273, bg #ECE6D6}、duration 2.6、loop false、seed 823、16:9 | transition（一次性） | 八二三砲戰開打的時刻像重物一字一字砸到地上、碎石噴起再停住——字是被「打下來」的；石材顆粒與灰階符合凹版灰 |
| TXT-A-33 | Slice Text | index | text「一顆彈殼切六十把刀」、bg #1B1A17、duration 2.4、loop false、seed 60、16:9 | transition（一次性） | 字印在一條鋼片上、被刀片沿縫一條條切開再滑進來——就是 Höch 的「用廚刀切開」，也是彈殼被鋸成刀胚 |
| BG-B-24 | Crosshatch | knives | colors 同上、bg #ECE6D6、duration 16、loop、intensity .8、density 1.1、seed 58、16:9（容器 78vh 裁切） | ambient | 光源繞一圈、交叉排線隨高度場明暗流動——像凹版／鋼版雕刻的網線在呼吸，給「刀展」抬頭一張會動的印刷底 |
| TXT-B-32 | Shuffle Letters | leaflet | text「帽子裡的詩」、secondary #4A443B、duration 2.2、loop false、seed 1920、16:9 | transition（一次性） | 字母從亂序跳回原位——查拉帽子詩的「偶然決定順序」，正是〈接傳單〉的規則 |

出處：`MotionLib.prompt(id)`。子集以 `tools/ml-prune.js`＋motion-player.js＋terser 產生（48.8KB），`tools/ml-smoke.js` smoke ok。元件不擔任 signature。每頁同時運轉 ≤2 個。

## 插畫與圖像風格

全站零點陣圖。所有「照片」是 inline SVG：用灰階 linear／radial gradient 畫出圓柱（彈殼）、鋼刃、木柄、齒輪、軸承、側臉人頭、海面與漁船、鍛造、傳單；統一套 `#grav` 濾鏡加顆粒與微暖色偏，再由外層 div 的 clip-path 多邊形切邊。技法名：rotogravure-cutout-montage（凹版灰刀切剪片）。人物只畫無特徵側臉剪影，不畫真實人物。

## Logo 與 Favicon 設計指南

Logo（`assets/logo.svg`）：一塊斜放的紅紙、上面壓一把灰鋼菜刀剪片、右上一條黑底反白「刀刀」剪報，底下「D a D A」四字四種字族＋「吳記砲鋼刀」。Favicon：報紙底上一塊 −9° 紅方塊壓黑菜刀剪影。規則：至少兩種字族、一塊紅、一個剪片，零圓角。

## Do & Don't

- Do：照片永遠是灰的；紅只給一兩個重點；每張剪片都是直線切的多邊形；比例錯亂要明顯（齒輪比頭大）。
- Do：標題至少三種字族、逐字換；用德文小標籤呼應柏林。
- Don't：彩色照片、圓角卡片、模糊陰影、發光、紫藍漸層、置中大標＋兩顆按鈕＋三張卡。
- Don't：手撕毛邊（那是龐克／手作風）；整齊的網格；emoji icon；Lorem ipsum；EST. 徽章。
- Don't：直接複製 Höch、Hausmann、Heartfield 的作品構圖——學方法，不抄畫面。

## 頁面骨架範例

```html
<nav class="cnav"><a href="index.html" aria-current="page"><svg class="mani">…</svg><span>剪</span><small>Montage</small></a>…</nav>
<section class="hero">
 <div class="board" id="board">
  <div class="pc" data-cx=".56" data-cy=".5" data-r="13" data-poly='[[0,0],[1,.03],[.97,1],[0,.96]]'
   style="width:16%;left:56%;top:50%;transform:translate(-50%,-50%) rotate(13deg);clip-path:polygon(0% 0%,100% 3%,97% 100%,0% 96%)">
   <svg class="ph" viewBox="0 0 100 260"><g filter="url(#grav)">…</g></svg></div>
  <svg class="cutline"></svg>
 </div>
 <div class="side"><h1>…三種字族的標題…</h1><p class="lede">…</p>
  <div class="tools"><button aria-pressed="true">刀・切開</button><button>手・拋開</button></div></div>
</section>
```

## 技術實作與相容性

1. **Pointer Events＋setPointerCapture＋rAF 拋擲物理**（D 層「拖曳排序與物理拋擲」）——承載 signature 與特徵①④。按下時 `setPointerCapture` 讓刀線拖出板外也收得到；放開時把刀線換到每張剪片的區域座標（反旋轉、除寬高成 0–1），以 Sutherland–Hodgman 對半平面裁出兩個多邊形寫回 `clip-path:polygon()`；線段與多邊形邊無交點的剪片不切。拋擲以最後 5 個取樣點求速度，每幀 ×.93 摩擦、撞邊 ×−.6。查證：MDN〈Element: setPointerCapture()〉Baseline Widely available（Chrome 55、Edge 12、Firefox 59、Safari 13）；MDN〈Pointer events〉Widely available。Fallback：無 JS 時拼貼板以 HTML 內寫死的 clip-path 靜態呈現；觸控裝置 `touch-action:pan-y`，直向滑動照常捲頁，斜向或橫向拖才是刀。
2. **font-variation-settings 可變字軸**（C 層）——承載特徵②與 input 動效：Anybody 的 wdth 50–150／wght 100–900 讓同一字族在一行裡就產生「不同來源鉛字」的寬窄粗細衝突，游標靠近時再被擠寬。查證：MDN〈font-variation-settings〉Baseline（自 2018-09 跨瀏覽器可用；web-features 標 Widely available）。Fallback：不支援時顯示 Anybody 預設實例，其他字族照常混排。
3. **文法生成＋查拉式亂序**（E 層「Markov／文法生成文案」）——承載 func：接到的四張傳單以 xorshift32（FNV-1a 雜湊為種子）洗牌成刻字順序，再填進五種標題模板（「{a}的{b}」「第 {n} 號：{a}切開{b}」…）與五種黏著符號（——／！／、／☞），單號 = FNV-1a(字＋刀款) mod 10000。純 JS，無相容性問題；無 JS 時 noscript 列出十八張傳單與到店抽籤說明。

效能：每頁 74–93KB（含 48.8KB motion-library 子集）；首屏 JS 只有初始化剪片陣列與可變字種子（15 片、約 20 字），jsdom 下 <10ms；簽名動效只在有剪片移動時跑 rAF，靜止即停。濾鏡 `#grav` 套在約 15 個小 SVG 上，齒輪旋轉時重繪兩個 ≤280px 區域。
