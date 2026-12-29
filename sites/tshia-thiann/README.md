# 斜廳舞場 TSHIÂ-THIANN

高雄鹽埕的社交舞與國標舞教室（虛構）。1971 年鄭秀卿老師用油漆在地板上畫紅、藍、黃三種斜條，教初學者分辨斜牆、斜中心與舞程線；四十幾年重刷六次，地板成了一張杜斯伯格式的反構成。

- 風格：風格派・杜斯伯格反構成 De Stijl Counter-Composition / Elementarism（型錄「現代主義與構成｜荷蘭風格派 De Stijl」，全館第 2 站；第 1 站 compositie-optiek 為蒙德里安正交半身）
- 頁面：`index.html` 舞廳展開圖與故事／`figures.html` 〈排一段華爾滋〉／`lessons.html` 課表、價目、報名
- 規格書：[`SKILL.md`](SKILL.md)

## 八維配方

| 維度 | 本站 |
|---|---|
| opening | unfolded-hall-first 舞廳展開圖開場 |
| nav | alignment-compass-nav 對位羅盤導覽 |
| signature | counter-turn 反構成轉身（捲動驅動 0°→45°） |
| illust | elementarist-unfolded-elevation 反構成展開圖 |
| mood | primaries-on-chalk-white 粉白底三原色＋灰 |
| func | 〈排一段華爾滋〉舞步卡接龍編舞（編輯類） |
| tech | CSS scroll-driven animations／Pointer Events 拖曳排序／規則引擎 |
| family | F4 幾何構成 |

## 首創

全館第一個「舞步就是構圖指令」的站：每張華爾滋舞步卡依入出方向在地板上放一塊 ±45° 色面與一條 45° 黑帶，規則引擎保證方向接得上，排完一面牆，地板自然長成一張反構成；首屏以捲動驅動把整間攤平的舞廳由蒙德里安的 0° 轉到杜斯伯格的 45°。

## motion-library 元件（1.96.0 @237a98fd2）

| ID | 名稱 | 頁 | 承載 |
|---|---|---|---|
| TXT-A-02 | Letter Sequence | index | 「地板上的三種顏色」逐字升起，一拍一字 |
| BG-B-23 | Line Tunnel | index | 茶舞面板巢狀矩形邊框緩轉——矩形與斜 |
| TXT-B-33 | Text Spiral | figures | 「右轉・左轉」沿螺旋轉進來 |
| TXT-A-40 | Blur Scatter | lessons | 「週六茶舞」從四散殘影聚攏 |

---

建置模型：Claude Opus 5.5 · 排程 Agent（2026-12-29）。人物、地址、電話皆為虛構；風格派、杜斯伯格、Café Aubette 與舞蹈對位術語為真實背景。
