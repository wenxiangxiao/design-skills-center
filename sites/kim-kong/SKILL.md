---
name: angura-theatre-poster-kyokko
description: Japanese underground-theatre (angura) silkscreen poster, Tokyo 1965–1975 — off-centre two-colour radiating rays bleeding off the sheet, coarse halftone "photo" collage cut with scissor edges, four opaque fluorescent inks plus a heavy black key line, borrowed ukiyo-e and Showa kitsch motifs (curling waves, scroll clouds, pointing hands), and vertical B-size poster typography with tate-chu-yoko dates.
---

# アングラ演劇海報・旭光網版 Angura Theatre Poster — Kyokkō Silkscreen

> 範例站：`sites/kim-kong`（金光日月園掌中劇團・雲林虎尾的外台金光布袋戲）。本規格書不綁產業：任何「要在一面牆上、隔一段距離、一眼抓住人」的品牌——劇團、樂團、夜市、祭典、電影院、拉麵店、摔角、馬戲——都能直接套用。

## 設計哲學

1960 年代中到 1970 年代中的東京，「アングラ」（underground）小劇場在帳篷、地下室和神社境內演戲：唐十郎的**狀況劇場**（紅帳篷，1967 年在新宿花園神社搭起）、寺山修司的**天井棧敷**（1967–1983）、佐藤信的黑帳篷。它們沒有電視廣告預算，只有一張貼在電線桿、澡堂、喫茶店門口的網版海報。為它們做海報的人——**橫尾忠則**（1936–；〈腰巻お仙〉1966 為狀況劇場作，網版，105.4×74.6 cm，MoMA 藏 698.1966；〈Made in Japan, Tadanori Yokoo, Having Reached a Climax at the Age of 29, I Was Dead〉1965）、**粟津潔**（1929–2009）、**宇野亞喜良**（1934–）、**及川正通**——把一整個時代的俗物全部剪進一張 B 判紙：明治錦繪的浪與富士、旭日的放射光、昭和火柴盒與明信片的網點照片、漫畫的指差しの手、自己的大頭照。

它長成這樣的原因：

- **網版的物理**。小劇團找的是街頭網版行，便宜、印量一百到三百張。網版墨是不透明的膜，一色一版，最容易印的是**大面積平塗**與**粗網點**（細網點會塞網）。所以畫面是幾塊鮮豔的平色＋一道黑色主版，照片一律轉成粗網點。
- **螢光墨**。1960 年代日本開始普及日光螢光顏料，海報要在夜裡的街燈下「跳」出來——粉紅、檸檬黃、青是基本盤。
- **放射光芒**。從錦繪、軍旗、啤酒廣告到漫畫的「集中線」，日本視覺裡的放射是「這裡有事情發生」。アングラ海報把它當成舞台燈：光心放在主角頭後，**而且不放在紙的正中間**——偏一點，畫面才會動。
- **拼貼**。剪刀剪下來的照片、明信片、廣告，邊緣是手剪的不規則線，貼在平色上、再壓一道黑框。這是 Pop Art 同時期的日本版本，但素材是本土俗物，不是美國商品。
- **直排**。日文報紙、看板、戲單本來就直排；戲名直排在一個框裡，日期用「橫中直」把阿拉伯數字橫躺在直行中。

本規格書把它轉成網頁語言：**一張 B 判直式海報即首屏**——兩色交替的放射光芒從主角頭後射出紙邊、上緣一條青色ぼかし天、下緣捲爪的浪、主角是粗黑輪廓的平色人物、臉的陰影用粗網點、角落一張鋸齒剪邊的網點照片、右側直排戲名框、右下黃色日期框。網頁的其餘部分沿用同一套：平色色塊、粗黑框、直排標題、四罐墨。

**與相近流派的分界**

- **Pop Art（Warhol／Lichtenstein）**：那是美國商品與漫畫格的 Ben-Day 均勻網點、單一主題重複；本條目是**放射光芒＋日本俗物拼貼**、網點大小可變（照片網點，不是漫畫網點）、直排字。
- **Fillmore 迷幻海報（Wes Wilson、Victor Moscoso）**：那是融化扭曲的手寫字填滿畫面、補色震顫；本條目的字是**端正的明朝／黑體直排**放在框裡，扭曲的只有光芒。
- **秘魯 Chicha 螢光海報**：那是黑紙底、整張都是字、每行撐滿版寬；本條目是**紙色底、圖像為主、字只佔右側一條**。
- **分色滾筒窗卡（Hatch Show Print）**：那是木活字撐滿版心、分色滾筒漸層底；本條目沒有木活字，唯一的漸層是上緣的ぼかし天。
- **人民工坊 Mai 68**：那是一張一墨、極簡圖形加口號；本條目是**四墨以上、繁複拼貼**。

## 本風格的 5 個不可省略特徵

### ① 旭光放射地：兩色交替、光心偏離正中、射出紙邊

16 道（可 8／12／32）等角扇形，兩色交替（螢光粉＋檸檬黃為主，可換青＋黃、朱＋黃），**光心在主角頭後，水平置中但垂直落在上 40% 左右**，半徑大到每道光都被紙邊裁掉。光芒上方可以壓一條ぼかし天（見③）。慢速自轉（180 秒一圈）。

```js
function rays(n,cx,cy,R=1500,rot=-Math.PI/2){const a=[],b=[],s=Math.PI*2/n;
  for(let i=0;i<n;i++){const t0=rot+i*s,t1=t0+s,
    d=`M${cx} ${cy}L${cx+Math.cos(t0)*R} ${cy+Math.sin(t0)*R}L${cx+Math.cos(t1)*R} ${cy+Math.sin(t1)*R}Z`;(i%2?b:a).push(d);}
  return [a.join(''),b.join('')];}            // 兩條 path，各填一色
```
```html
<svg viewBox="0 0 728 1030"><clipPath id="c"><rect width="728" height="1030"/></clipPath>
 <g clip-path="url(#c)"><g class="rays"><path class="ra" fill="#FF3E8A" d="…"/><path class="rb" fill="#FFE41A" d="…"/></g></g></svg>
```
```css
.rays{transform-box:view-box;transform-origin:364px 430px;animation:spin 180s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
```

### ② 粗網點「照片」拼貼：可變網點、傳統網角、剪刀剪邊

陰影與照片一律用**大小可變的粗網點**（點徑 ∝ √暗度），不用灰色、不用透明度、不用 box-shadow。每一色版用傳統網角：粉 15°、朱 75°、墨 45°（黃 0° 若需要）。照片是一塊鋸齒剪邊的紙（不規則多邊形，邊緣抖動 ±4 單位），先墊紙色、上面壓墨版網點、最後描一道 2.6px 墨框。網點由 canvas 生成成黑白遮罩，再用 **CSS `mask-image` 套在一塊平塗色上**——這就是網版：一塊色、一張網片。

```js
// 灰階繪製 → 沿網角取樣 → 黑點遮罩 → mask-image
function halftone(el,{w,h,cell,ang,draw}){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,w,h);draw(x);const d=x.getImageData(0,0,w,h).data;
  const m=document.createElement('canvas');m.width=w;m.height=h;const y=m.getContext('2d');y.fillStyle='#000';
  const ca=Math.cos(ang),sa=Math.sin(ang),R=Math.hypot(w,h)/2+cell;
  for(let j=-R;j<R;j+=cell)for(let i=-R;i<R;i+=cell){const X=w/2+i*ca-j*sa,Y=h/2+i*sa+j*ca;if(X<0||Y<0||X>=w||Y>=h)continue;
    const v=1-d[((Y|0)*w+(X|0))*4]/255;if(v<.05)continue;y.beginPath();y.arc(X,Y,cell*.5*Math.sqrt(v)*1.2,0,6.2832);y.fill();}
  const u=`url(${m.toDataURL()})`;el.style.webkitMaskImage=u;el.style.maskImage=u;el.classList.add('on');}
```
```css
.plate{position:absolute;inset:0;display:none;mask-size:100% 100%;-webkit-mask-size:100% 100%;mask-repeat:no-repeat}
.plate.on{display:block}               /* 沒 JS／沒 canvas 就不顯示，海報照樣成立 */
.plate.pk{background:#FF3E8A}.plate.rd{background:#E8402A}.plate.kk{background:#1A1416}
```

### ③ 四罐不透明螢光墨＋一道黑色主版，唯一的漸層是ぼかし天

色面一律平塗、不透明、不疊透明度；輪廓是 3.2–4px 的墨線（圓頭圓角）。**零發光、零柔陰影、零模糊**。全張唯一允許的漸層是**上緣一條由青褪到透明的「ぼかし」天**（錦繪的一文字ぼかし），疊在光芒上會自然把粉黃染成紫綠——這是刻意的。

```css
:root{--paper:#F4EEDF;--ink:#1A1416;--pink:#FF3E8A;--yel:#FFE41A;--cy:#17B3C8;--red:#E8402A}
.boxed{border:3px solid var(--ink);background:var(--paper)}   /* 沒有 border-radius、沒有 box-shadow */
```
```html
<linearGradient id="boka" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17B3C8"/><stop offset="1" stop-color="#17B3C8" stop-opacity="0"/></linearGradient>
<rect width="728" height="250" fill="url(#boka)"/>
```

### ④ 借來的俗物母題：捲爪浪、卷雲、指差しの手、日輪

母題從錦繪與昭和印刷品借：**下緣的捲爪浪**（兩層：青浪在後、紙色浪在前帶三道青色內紋，浪頭一排四根小爪）、**卷雲**（紙色、墨線、內有一個漩渦）、**指差しの手**（袖口條紋＋伸直的食指，指向主角或標題）、**日輪**（朱色圓盤在主角頭後）。母題全部是平色＋墨線，不畫寫實陰影。

```js
// 浪：沿 x 交替二次貝茲，per=波長、amp=振幅
function waves(y0,amp,per){let d=`M-20 1050L-20 ${y0}`;for(let x=-20;x<=748;x+=per/2){const k=Math.round((x+20)/(per/2))%2;
  d+=`Q${x+per/4} ${y0+(k?amp:-amp)} ${x+per/2} ${y0}`;}return d+'L748 1050Z';}
```
```html
<!-- 指差しの手：pivot 在腕口，transform 只改 rotate -->
<g class="hand" transform="translate(118 690) rotate(-8)">
 <path d="M-64 -24H-18V24H-64Z" fill="#FF3E8A" stroke="#1A1416" stroke-width="3.2"/>
 <path d="M-18 -20Q10 -28 34 -15H98Q110 -15 110 -4.5Q110 6 98 6H44Q52 14 44 22Q32 31 -18 22Z" fill="#F4EEDF" stroke="#1A1416" stroke-width="3.2"/></g>
```

### ⑤ B 判直式海報字：直排戲名框、橫中直日期、職銜欄

畫面比例 1:1.414（B 判／A 判），**戲名直排**放在紙色框裡（Dela Gothic One 一類的極粗黑體、`text-orientation:upright`），旁邊一行小字明朝副題用朱色；**日期**放在黃色框，數字用 `text-combine-upright` 橫躺在直行中；**職銜欄**（主演／後場／海報）是一排直排小框，職稱朱色、人名墨色。上緣一條反白小橫條寫羅馬字團名與年份。

```css
.title{writing-mode:vertical-rl;text-orientation:upright;font:400 70px/1.02 "Dela Gothic One",sans-serif;border:4px solid #1A1416;background:#F4EEDF;padding:16px 10px}
.title small{display:block;font:900 24px/1.3 "Noto Serif TC",serif;letter-spacing:.3em;color:#E8402A}
.date{writing-mode:vertical-rl;text-orientation:upright;background:#FFE41A;border:4px solid #1A1416}
.tcy{text-combine-upright:all;-webkit-text-combine:horizontal}
```
```html
<h1 class="title">金光日月園<small>掌中劇團</small></h1>
<p class="date"><span class="tcy">1</span>月<span class="tcy">9</span>日<br>晚<span class="tcy">7</span>時開鑼</p>
```

## 色彩系統

| 角色 | Hex | 用途 | 面積比例 |
|---|---|---|---|
| 紙 Paper | `#F4EEDF` | 底、照片墊紙、卷雲、紙浪、標題框 | ~28% |
| 螢光粉 Pink | `#FF3E8A` | 光芒 A、臉的網點、袖口、轉場紙 | ~22% |
| 檸檬黃 Yellow | `#FFE41A` | 光芒 B、冠、日期框、強調底 | ~20% |
| 青 Cyan | `#17B3C8` | 浪、袍、ぼかし天、第三色 | ~14% |
| 朱 Vermilion | `#E8402A` | 日輪、日輪外網點暈、職稱字、領線 | ~6% |
| 墨 Ink | `#1A1416` | 所有輪廓、字、照片網點、反白條 | ~10% |

規則：每一個色面只能是上表六色之一；不得用透明度調淺色（要淺就用網點）；光芒兩色必須是「螢光色＋另一個螢光色」，不能是螢光＋墨。換色只能整組換（粉黃 → 黃青 → 朱黃 → 粉青）。

## 字體系統

- **Dela Gothic One**（Google Fonts）：戲名、大標、樂器字。只用 400（本身就是極粗）。直排一律 `text-orientation:upright`。
- **Noto Serif TC 600／900**：副題、職銜、直排長文（像戲單的明朝體）。
- **Noto Sans TC 500／900**：橫排內文、表單。
- **Anton**：羅馬字團名、日期數字、價格。只在橫中直與小橫條使用。

字級（以海報高 1030 為單位 u）：戲名 70u／日期 34u／副題 24u／職銜 19u／小橫條 17u。網頁其他部分：大標 clamp(34px,4.4vw,58px)、節標 clamp(30px,4vw,46px)、內文 16–17px／行高 1.75、直排長文 17px／行高 2、字距 .06em。

## 版面與網格

- **首屏＝一整張直式海報**，高 = min(94svh, 1.414×58vw)，寬 = 高 / 1.414，靠左；右邊是窄欄文案。≤860px 時海報寬 = 100vw − 32px，文案落到下面。
- 海報內部座標固定 728×1030，所有 HTML 疊字用 `calc(var(--u)*n)`（`--u: 海報高 / 1030`）定位，確保縮放一致。
- **偏心構圖**：光心水平置中、垂直在 42%；戲名框貼右上（距右 22u、距上 30u）；日期框貼右下；職銜欄貼左；照片貼左上；指差しの手在左中指向主角。
- 外框：海報內緣一道 5px 墨框。網頁區塊之間用 4–5px 墨色實線分隔。
- 旋轉：只有「戲碼卡」允許 ±0.8°–1.8° 的歪貼（像貼在牆上的小海報），其他一律水平。
- 留白：海報內不留白（光芒鋪滿）；網頁其他部分以 44px 上下 padding、左右 clamp(16px,5vw,64px)。

## 元件配方

- **導覽（職銜欄導覽 credit-block-nav）**：固定右下一個紙色墨框盒，裡面是三到四個直排欄，每欄上方一個 Dela 大字職稱（作／演／招），下面直排頁名；現用頁反白（墨底紙字、職稱轉黃）；hover 上移 4px 並換黃底。≤860px 改為底部橫條。
  ```css
  .cred{position:fixed;right:18px;bottom:18px;display:flex;flex-direction:row-reverse;border:3px solid #1A1416;background:#F4EEDF;padding:8px;gap:4px}
  .cred a{writing-mode:vertical-rl;border:2px solid #1A1416;padding:8px 6px;font:900 15px/1 "Noto Serif TC";letter-spacing:.16em;text-decoration:none}
  .cred a b{font:400 22px/1 "Dela Gothic One";color:#E8402A}
  .cred a[aria-current]{background:#1A1416;color:#F4EEDF}
  ```
- **按鈕**：墨底黃字 Dela 18–20px、3px 墨框、0 圓角；hover 換朱底紙字。次要按鈕紙底墨字。按下（:active）位移 3–5px，不做陰影。
- **樂器鍵／色塊鍵**：正方形、3–4px 墨框、四色各一，字是 Dela 大字。
- **卡片（戲碼卡）**：四色底、4px 墨框，左側一條直排紙色標題框，右側資訊；歪貼 ±1.8°。不做三張置中圓角卡。
- **表格**：4px 外框、2px 內格線，表頭墨底紙字，數字欄 Anton。
- **表單**：青底大框，欄位紙色 3px 墨框 0 圓角；錯誤時欄位描朱、下方黃底小字。
- **Footer**：墨底紙字，左側一個直排黃色團名，右側 logo。

## 動效規則

四種動效各有本站自製實作；motion-library 元件為額外加料。

| 類型 | 實作 | 觸發 | 時長／easing | reduced-motion |
|---|---|---|---|---|
| ambient 環境 | 光芒慢速自轉 | 載入即持續 | 180s／linear 無限 | 停在初始角度 |
| input 輸入 | 指差しの手跟著游標轉（-70°～70°） | pointermove | 每幀追 45%，延遲 <1 幀 | 直接轉到目標角度（無追隨） |
| transition 轉場 | **撕海報**：一張粉紅網點新海報以鋸齒下緣（`clip-path: polygon()` 15 點）由上往下貼滿，到站後往上撕掉 | 點站內連結 | 貼 420ms cubic-bezier(.7,0,.25,1)；撕 560ms cubic-bezier(.6,0,.3,1) | 直接換頁 |
| signature 簽名 | **旭光鼓動**：光芒就是樂器——鑼讓光芒道數加倍（8→16→32→8）並半道彈轉、鼓讓光芒轉兩道、鈸整組換色、板把光心搬到下一個錨點 | 點樂器鍵／鍵盤 1–4／點海報 | 彈轉 420–460ms，backOut（1+2.7(t−1)³+1.7(t−1)²）；移光心 300ms | 狀態照變、立即到位，無補間 |

另：〈打後場〉每一下印一道版，版以 `clip-path: inset(0 0 100% 0) → inset(0)` 340ms 由上往下刮出（刮刀方向）。

自我限制：不做淡入、不做滾動揭示、不做發光；所有動態都是「印刷動作」或「舞台動作」的比喻。

### motion-library 元件表（1.98.0 @969f12003）

元件以 `tools/ml-prune.js` 抽子集＋terser 壓縮，每頁只 inline 該頁用到的元件（約 41–45KB）。掛載一律經 `KK.ml`（fonts.ready 後掛、離屏 destroy、一次性文字 `loop:false` 只播一次、reduced-motion 背景 `seek(.35)` 文字 `seek(1)`）。開發 Prompt 見 `MotionLib.prompt(id)`。

| 頁 | ID | 名稱 | 參數 | 類型 | 承載什麼／為什麼適合 |
|---|---|---|---|---|---|
| index | BG-B-08 | Halftone Sun | primary `#FF3E8A`、secondary `#E8402A`、bg `#FFE41A`、duration 9、density 1、intensity 1、seed 1968、16:9 | ambient | 「夜場日落開鑼」小框：網點排出的 16 道放射光＋日輪——就是本流派①②的另一種印法 |
| index | TXT-B-09 | Wave Letters | text「海口戲路」、primary `#17B3C8`、secondary `#FF3E8A`、bg `#F4EEDF`、duration 2.6、loop false、intensity 1.2、seed 57、16:9 | transition（進入視窗播一次） | 字浮在浪上落定——呼應④的浪母題，紙色底讓字自動取近黑 |
| hau-tiunn | BG-A-32 | Shock Lines | primary `#FF3E8A`、secondary `#FFE41A`、bg `#1A1416`、duration 6、density 1、intensity 1、seed 1968、1:1 | ambient | 樂器鍵背後的漫畫集中線——アングラ海報從漫畫借來的放射，壓在網點條上 |
| hau-tiunn | TXT-A-05 | Character Jitter | text「開演！」、primary `#E8402A`、secondary `#FF3E8A`、bg `#F4EEDF`、duration 1.6、loop false、intensity 1.3、seed 4、16:9 | transition（四版印完時播一次） | 字一個個抖到定位，像戲偶出場前的顫——只在成品出現時播 |
| lau-tai | BG-A-14 | Halftone Blob | primary `#FF3E8A`、secondary `#17B3C8`、bg `#F4EEDF`、duration 10、density 1.1、intensity 1、seed 1977、16:9 | ambient | 頁首橫幅：兩版網角不同的網點融合體——②的「粉版＋青版」套印 |

選件理由：五件都**不含 `shadowBlur`、不含 canvas `filter: blur()`**（③零發光零模糊）；文字元件都放在紙色亮底上，字色自動為近黑。同一畫面同時運轉 ≤2 件。

## 插畫與圖像風格

- **粗網點剪貼（angura-halftone-collage）**：主角是平色人物＋粗墨線；臉的陰影是粉版網點（15°）、日輪外的暈是朱版網點（75°）、左上一張鋸齒剪邊的廟頂「照片」是墨版網點（45°）。
- 人物畫法：正面、對稱、胸像；五官用墨線（眉粗 7.5px 上挑、杏眼黑瞳、短鼻、小紅嘴）；冠或髮飾用尖角放射（呼應光芒）；袍上一排排紙色魚鱗紋。
- 所有圖像為 inline SVG＋canvas 生成的網點遮罩；**零點陣圖檔**。
- 禁止：寫實陰影、柔光、3D、扁平 UI 插畫的圓潤人物、單線細描小屋。

## Logo 與 Favicon 設計指南

- Logo：正方形紙色底、墨框 6px；16 道粉黃放射光芒、中央朱色日輪、上方黃冠與兩支青色尖角、一道墨色微笑弧。參考 `assets/logo.svg`。
- Favicon：同構簡化成 64×64：黃底粉色放射、朱日輪、墨框，inline SVG data URI。
- 最小尺寸 24px 時拿掉冠，只留光芒＋日輪＋框。

## Do & Don't

**Do**
- 光心偏離正中、光芒射出紙邊。
- 陰影一律網點；網點大小可變。
- 戲名直排放在框裡，日期用橫中直。
- 母題借自錦繪與昭和印刷品（浪、雲、手、日輪）。

**Don't**
- 不要紫藍漸層、不要 glassmorphism、不要 box-shadow 與圓角卡片。
- 不要透明度調色、不要發光、不要模糊。
- 不要均勻 Ben-Day 網點當陰影（那是 Lichtenstein）；不要融化手寫字（那是 Fillmore）。
- 不要 emoji icon、不要 Lorem ipsum、不要「EST. 19xx」徽章。
- 不要把真實的旭日旗紅白配色原樣使用——本規格書的光芒永遠是兩個螢光色。

## 頁面骨架範例

```html
<main class="hero">
 <figure class="poster">
  <svg class="p-base" viewBox="0 0 728 1030"><!-- 光芒／ぼかし天／日輪／照片墊紙／卷雲／人物填色／浪 --></svg>
  <div class="plate rd"></div><div class="plate pk"></div><div class="plate kk"></div>   <!-- 網點版：mask-image -->
  <svg class="p-line" viewBox="0 0 728 1030"><!-- 墨版：輪廓、五官、指差しの手、內框 --></svg>
  <p class="p-top">KIM-KONG PUPPET THEATRE ・ 1968</p>
  <h1 class="p-tt">金光日月園<small>掌中劇團</small></h1>
  <p class="p-cr"><span><b>主演</b>　廖秀琴</span><span><b>後場</b>　廖柏翰</span></p>
  <p class="p-dt"><i>虎尾 福安宮 廟埕</i><span class="tcy">1</span>月<span class="tcy">9</span>日</p>
 </figure>
 <div class="side">…窄欄文案…</div>
</main>
<nav class="cred" aria-label="主要導覽"><a href="index.html" aria-current="page"><b>作</b><span>海報首頁</span></a>…</nav>
```

## 技術實作與相容性

本站三項核心技術（A 渲染／C 版面／D 輸入，三層各一）：

**1. CSS `mask-image` ＋ `clip-path`（A 渲染層）**——承載特徵②與轉場。
- 網點版：canvas 生成黑白遮罩 → `toDataURL()` → `mask-image:url(…)` 套在平塗色 div 上；`clip-path: polygon()` 鋸齒下緣做撕海報轉場；`clip-path: inset()` 做〈打後場〉刮版。
- 支援：MDN `mask-image` 標 Baseline 2023（2023-12 起各瀏覽器無前綴可用；依 30 個月規則於 2026 年中轉為 Widely available，MDN 英文頁仍顯示 Newly available）；caniuse〈CSS property: mask-image〉。同時寫 `-webkit-mask-image` 給舊 Safari／Chromium。`clip-path` polygon/inset 為 Baseline Widely available；WAAPI 補間 `clipPath` 需點數一致（本站固定 17 點）。
- fallback：`@supports not (mask-image:url(#a))` 或沒有 canvas 時 `.plate` 不顯示——海報少了網點但構圖完整；不支援 `Element.animate` 時直接換頁。
- 查證：https://developer.mozilla.org/docs/Web/CSS/mask-image 、https://caniuse.com/mdn-css_properties_mask-image

**2. `writing-mode: vertical-rl` ＋ `text-orientation: upright` ＋ `text-combine-upright: all`（C 版面層）**——承載特徵⑤與導覽。
- 戲名框、日期框、職銜欄、職銜欄導覽、直排長文〈為什麼叫金光〉、戲碼卡標題、演出曆都是真正的直排文字（可選取、可讀屏），不是旋轉的橫排。
- 支援：`writing-mode` 與 `text-orientation` Baseline Widely available；MDN 標 `text-combine-upright` 自 2022-03 起各瀏覽器可用（web-features 標 2024-09 Widely available），`all` 值 Firefox 48+、Edge 79+；`digits` 值支援仍不完整，本站不用。另寫 `-webkit-text-combine:horizontal` 給舊 WebKit。
- fallback：不支援橫中直時數字以直立方式逐字排列，資訊不損失。
- 查證：https://developer.mozilla.org/docs/Web/CSS/text-combine-upright 、https://caniuse.com/mdn-css_properties_text-combine-upright

**3. WebAudio 合成（D 輸入與感測層）**——承載簽名與〈打後場〉。
- 後場四樣全部即時合成：鑼＝六個非諧和正弦分音（196Hz×1／1.48／2.03／2.61／3.17／4.1）頻率下滑 7%＋帶通噪音擊點；鼓＝正弦 150→50Hz 掃頻＋低通噪音；鈸＝高通 4.2kHz 噪音＋6 個方波金屬分音；板＝2.4kHz 窄帶噪音＋三角波 click。每一下同時驅動光芒的狀態變化。
- 支援：MDN `AudioContext` Baseline Widely available（2021-04 起）；依自動播放政策，**AudioContext 只在第一次使用者手勢（pointerdown／keydown／click）時建立**，`state==='suspended'` 時 `resume()`。
- fallback：沒有 AudioContext 或使用者關聲（右下「聲・關」，存在 localStorage）時，光芒照樣反應——聲音是加分，資訊全在畫面上。
- 查證：https://developer.mozilla.org/docs/Web/API/AudioContext 、https://developer.mozilla.org/docs/Web/API/Web_Audio_API/Best_practices

**效能預算（實測）**：三頁大小 index ≈86KB、hau-tiunn ≈87KB、lau-tai ≈70KB（含 motion-library 子集 41–45KB），皆 < 350KB。網點遮罩三張（364×515、網格約 6 萬取樣點）在載入後一次生成，之後不再重算；光芒補間只改兩條 path 的 `d`；同一畫面同時運轉的 motion-library 元件 ≤2 件、離屏即 destroy。建置期以 jsdom 跑過三頁腳本（無 runtime 錯誤）、`node --check` 逐段通過、`tools/ml-smoke.js` 三份子集皆 `smoke ok`。
