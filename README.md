# 紅磡家居資訊站（舊 iPad / iOS 9.3.5 專用）

專為舊款 iPad（特別針對 **iOS 9.3.5 Safari**）打造的淺色橫向家居資訊站，完全純靜態網頁（純 ES5 JavaScript + 傳統 Flexbox CSS，無需安裝任何框架或長期開電腦）。

## 功能一覽
- **大字時間與日期**：每秒更新，附早上／下午／晚上問候語及星期顯示
- **紅磡區實時天氣與警告圖示**：
  - 駁接香港天文台官方 Open Data API（`rhrread`、`warnsum`、`flw`、`fnd`）
  - 顯示九龍城氣象站實時氣溫（紅磡所屬區域）、鄰近京士柏氣溫、濕度、紫外線指數、今明預報
  - 內嵌高清向量 **香港天文台天氣警告圖示**（火災危險、黃／紅／黑雨、1/3/8/9/10號風球、雷暴、酷熱、寒冷、霜凍、強烈季候風、山泥傾瀉等）
- **實時巴士班次（每 30 秒自動更新）**：
  - **115（往中環（港澳碼頭））** — 紅磡鶴園街 (`HH785`)：**自動合併九巴 + 城巴聯營班次**並按到站時間排序，清楚標示「九巴」／「城巴」及「原定」
  - **5C（往尖沙咀碼頭）** — 紅磡民裕街 (`HH786`)（九巴）
  - **8（往尖沙咀碼頭）** — 紅磡民裕街 (`HH786`)（九巴）
- **每日自動清記憶體**：預設每日凌晨 4:00 自動重新載入一次，確保 512MB RAM 舊 iPad 長開不閃退

---

## 免費上架方法（不用長開電腦）— GitHub Pages

1. 登入 [GitHub](https://github.com) 並建立一個新公開倉庫（Repository），例如命名為 `ipad-dashboard`。
2. 將本資料夾內的所有檔案（`index.html`、`setup.html`、`styles.css`、`config.js`、`icons.js`、`app.js` 及 `certs/hkpost_root_ca_3.cer`）上載到該倉庫。
3. 進入倉庫的 **Settings → Pages**：
   - Source 選 **Deploy from a branch**
   - Branch 選 **main** 及 **/ (root)**，按 **Save**。
4. 等約 1 分鐘後，你會得到專屬網址：`https://<你的用戶名>.github.io/ipad-dashboard/`。

---

## 舊 iPad（iOS 9.3.5）一次性設定步驟

> **為什麼要裝兩個憑證？**  
> iOS 9.3.5 推出於 2016 年，系統內置的根憑證清單未包含現時 GitHub Pages 使用的 `ISRG Root X1`，亦未包含九巴官方 API (`data.etabus.gov.hk`) 使用的 `Hongkong Post Root CA 3`。只要在 iPad 一次性安裝這兩個官方公開根憑證，日後便無需電腦、可直接連線！

1. **安裝 ISRG Root X1**（讓舊 iPad 開到 GitHub Pages）：
   - 在 iPad Safari 網址列輸入：`http://x1.i.lencr.org/`
   - 系統會彈出「安裝描述檔」，按右上角 **安裝**（輸入密碼如有）→ **完成**。
2. **安裝 Hongkong Post Root CA 3**（讓舊 iPad 讀到九巴／城巴／天文台 API）：
   - 在 iPad Safari 打開：`https://<你的用戶名>.github.io/ipad-dashboard/setup.html`
   - 點按 **「安裝 Hongkong Post Root CA 3」** → 按右上角 **安裝** → **完成**。
3. **加入主畫面（全螢幕模式）**：
   - 打開 `https://<你的用戶名>.github.io/ipad-dashboard/`
   - 按 Safari 上方的 **分享圖示**（正方形加向上箭嘴）→ 選 **「加入主畫面」** → 按 **「新增」**。
   - 之後直接點主畫面的「家居資訊站」圖示打開，網址列會完全隱藏！
4. **長開不熄 Mon 設定**：
   - 進入 **設定 → 一般 → 自動鎖定** → 選 **「永不」**。
   - （可選）如想防誤觸，可到 **設定 → 一般 → 輔助使用 → 引導使用模式** 開啟，進入資訊站後連按三下 Home 鍵鎖定畫面。

---

## 日後想加新巴士線或功能？

所有路線、車站與更新頻率都集中在 **`config.js`** 內，結構清晰獨立：
- 想加九巴／城巴路線：在 `DASHBOARD_CONFIG.routes` 陣列加上新物件即可。
- 亦可以隨時回來告訴我你想加的功能（例如港鐵班次、專線小巴、農曆、夜間自動調暗、Google 日曆或備忘錄等），直接擴充！
