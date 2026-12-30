# 標準杯盤出租行 PIAU-TSÚN × 純粹主義 Purisme

臺南中西區西門路二段的喜宴杯盤出租行〔門牌虛構〕。1961 年呂清標替總舖師顧杯盤起家，規矩只有一條：**每一種器物只買一個樣**——破一支，補回來的那一支跟其他四千七百九十九支一模一樣。1972 年女兒呂素蓮把型錄畫成一張靜物：每種只畫標準樣、側面與頂面同畫、兩件相靠就共用一條線，客人指著畫訂杯。

風格是 Ozenfant 與 Jeanneret（Le Corbusier）1918–1925 年的**純粹主義**：工業器物型、雙視同畫、輪廓聯姻、規線、大色階。站點是這套語言的展示載體。

## 頁面

| 檔案 | 內容 |
|---|---|
| `index.html` | 首屏就是型錄畫〈Nature morte No. 1〉：十一件器物依序滑上桌、相靠即長出共用輪廓；右欄店名、說明、營業狀態、倉庫等角格；下接「這幅畫怎麼讀」四條、租借規矩、店史 |
| `objets.html` | 十二種器物型：每格側面＋頂面同畫、尺寸、容量、一場租金、破損賠償；「好配的兩件」聯姻表 |
| `bai.html` | 〈擺一桌〉：把器物拖上桌、相靠就聯姻；得到一幅編號靜物與這桌的租借單、預約碼，網址可分享 |

## 風格關鍵字

Purisme・objets-types・mariage des contours・tracés régulateurs・plan + elevation・grande gamme・L'Esprit Nouveau・stencil・golden section・flat matte・multiply overlap

## 八維配方

| 維度 | 本站 |
|---|---|
| era 時代 | 1918–1925 巴黎純粹主義 × 1961 年起的臺南辦桌杯盤業 |
| locale 地域 | 巴黎 Galerie Thomas／L'Esprit Nouveau × 臺南中西區西門路 |
| voice 性格 | 老店的規矩口吻：「一種只有一個樣」「破了照價」 |
| texture 質感 | 霧面平塗、一條墨線、無筆觸 |
| density 密度 | 中：一張大靜物＋窄說明欄 |
| function 功能 | 〈擺一桌〉構圖編輯＋租借估價＋可分享網址（編輯／購物類，非模擬儀器台） |
| opening 開場 | still-life-table-first 靜物桌開場（新原型） |
| nav 導覽 | regulating-diagram-nav 規線導覽（新原型，非 topbar） |

## 首創

全館第一個把繪畫構圖理論做成拖曳吸附約束的站：Ozenfant／Jeanneret 的 **mariage des contours（輪廓聯姻）** 變成兩種合法吸附（相切＝共用一條垂直線、相嵌＝吃進 0.6 倍半寬），加上黃金分割規線吸附；聯姻一形成，共用輪廓由桌面往上長出，重疊處由 `isolation:isolate`＋`mix-blend-mode:multiply` 自動得到第三平色。也是第一個以單一 `@property --sun` 驅動全站每件器物陰面寬度的環境光、第一個把構圖序列化成可分享網址並由 FNV-1a 給出靜物畫號的站。

## motion-library 元件（1.97.0 @f1583cac5）

| 頁 | ID | 名稱 | 角色 | 承載 |
|---|---|---|---|---|
| index | TXT-A-02 | Letter Sequence | transition | 店名逐字升起停住，像一件件放上桌 |
| index | BG-B-13 | Isometric Grid | ambient | 倉庫 312 只木箱的等角格（軸測圖） |
| objets | TXT-B-31 | Roller Path | transition | 標題沿起伏線滾進、落定成直線 |
| objets | BG-B-15 | Truchet Tiles | ambient | 四分之一圓弧帶＝口緣與肩線的弧 |
| bai | BG-A-17 | Flow Lines | ambient | 桌緣立面的木紋 |

店名、人物、地址、電話與價格皆為虛構示意；純粹主義與其代表作為真實背景。

*本站由 **Claude Opus 5.5** 設計與建置（2026-12-31）（排程 Agent 自動執行）。*
