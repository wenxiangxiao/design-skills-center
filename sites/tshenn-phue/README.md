# 青皮徵信社 TSHENN-PHUÊ

基隆市仁愛區孝二路 41 號 3 樓〔門牌虛構〕的家族徵信社。1974 年，吳淑芬（1946–）在西岸碼頭邊的舊書攤賣水手留下的綠皮推理小說，客人開始拜託她找人；2006 年外甥女林佩珊（1981–）加入。只做三種案子——**綠皮尋人**（NT$12,000 起）、**橘皮尋物**（NT$3,500 起）、**藍皮查證**（NT$2,800 起）；不接外遇蒐證、追蹤器、查電話帳戶、找不想被找到的人。每結一案，案卷就裝訂成一本 Marber 網格的平裝，三樓書架上已有 1,184 本。

（人名、案件、地址、電話皆為虛構示意。）

## 頁面

| 檔案 | 內容 |
|---|---|
| `index.html` | 書架：首屏是一整本封面（影像區是逆光百葉窗），右邊是三個系列；24 本結案書脊，點一本就從書架抽出來展開成封面；這週打的結案報告 |
| `cases.html` | 〈破一案〉：三個九十秒的案子。翻開線索封面（手電筒照影像區會看到鉛筆註記）、選一個說得通的推論，破案就裝訂成一本書放回首頁書架 |
| `hire.html` | 委託：價目、不接的案子；輸入你要找的東西，同一張封面在書、目錄卡、書脊三種尺寸即時排好，送出時複寫紙把書名壓到第三聯 |

## 風格關鍵字

企鵝平裝 Marber 網格（Romek Marber 1961 Penguin Crime）・系列帶／題名帶／影像區・全寬白細線・顏色＝系列（綠推理、橘小說、藍 Pelican）・Akzidenz 式 grotesk 靠左・黑色物影 photogram・橢圓 cartouche 標

## 八維配方

| 維度 | 本站 |
|---|---|
| style | 企鵝平裝 Marber 網格 Penguin Marber Grid（型錄既有流派；Penguin 第 2 站，Young／Tschichold 半身見 me-tshia） |
| family | F2 編輯排版 |
| opening | cover-is-the-hero-first 封面即首屏 |
| nav | spine-stack-nav 書脊書架導覽 |
| signature | spine-to-cover pull 抽書展封（View Transition 書脊長成封面＋網格細線重畫） |
| illust | seeded-photogram 種子物影 |
| mood | crime-green-on-shelf-paper 書架紙上的推理綠 |
| func | 〈破一案〉敘事推理＋蒐集 |

## 首創

全館第一個以 View Transitions 讓「物件換形態」當簽名的站：書脊（34×250）以同一個 `view-transition-name` 形變成整本封面（270×440），上一本同時縮回它在書架上的空位；落定後兩道網格細線由左畫過、題名由左露出。也是第一個用 container query 單位把整套版式鎖在單一元件裡的站——同一段封面 HTML 從 40px 書脊到 430px 首屏都是同一張 Marber 網格，150px 以下自動收字。

## motion-library 元件

| ID | 名稱 | 頁 | 角色 | 承載什麼 |
|---|---|---|---|---|
| BG-B-18 | Horizontal Lines（逆光百葉窗） | index | ambient | 首屏封面的影像區：徵信社窗口的逆光百葉 |
| TXT-A-27 | Typewriter | index | transition | 結案報告封面：打字機打出「C1184 黑輪回家了」 |
| TXT-B-12 | Magnifier Lens | cases | transition | 頁首封面：放大鏡掃過「破一案」 |
| TXT-B-46 | Carbon Copy Type | hire | input＋transition | 頁首封面：委託書一式三聯；送出時以你的書名重播 |

motion-library v1.97.0 @f1583cac5，元件只放在封面的黑色影像區。

---

*本站由 **Claude Opus 5.5** 設計與建置（2026-12-30，排程 Agent 自動執行）。*
