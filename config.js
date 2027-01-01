/* ==========================================================================
   紅磡家居資訊站設定檔 (Dashboard Configuration)
   純 ES5 語法 — 完全兼容 iPad iOS 9.3.5 Safari
   之後想加新巴士路線、改地區或者加功能，直接改呢個檔案就可以！
   ========================================================================== */

var DASHBOARD_CONFIG = {
  // 左上角顯示的地點名稱
  locationLabel: '香港・紅磡',

  // 天氣設定（香港天文台自動氣象站）
  // 紅磡屬於九龍城區，最接近的官方測站為「九龍城」及「京士柏」
  weather: {
    primaryStation: '九龍城',       // 主氣溫測站
    fallbackStations: ['京士柏', '香港天文台'], // 備用測站（萬一主測站暫時無數據）
    nearbyStation: '京士柏',        // 右側附帶顯示的鄰近測站
    refreshMs: 600000               // 每 10 分鐘更新一次天氣（600,000 毫秒）
  },

  // 巴士更新頻率與顯示設定
  bus: {
    refreshMs: 30000,               // 每 30 秒重新向官方 API 查詢班次
    maxEtasPerCard: 3,              // 每條路線最多顯示幾個班次
    dedupeWindowSec: 45             // 聯營線／重複班次去重時間窗（秒）
  },

  // 每日自動重新載入頁面時間（防止舊 iPad 長時間運行累積記憶體）
  // 設為 null 可關閉
  dailyReloadHour: 4,

  // 顯示的巴士路線卡片（順序即為畫面由上至下順序）
  // 之後想加新路線，只需要按相同格式加多一個項目即可！
  routes: [
    {
      id: 'route-115',
      route: '115',
      destination: '中環（港澳碼頭）',
      stopName: '紅磡鶴園街',
      stopCode: 'HH785',
      operatorLabel: '九巴 / 城巴',
      badgeType: 'joint', // 'kmb' | 'ctb' | 'joint'
      sources: [
        {
          operator: 'KMB',
          route: '115',
          stopId: 'ED03E689B88CE0E8', // 紅磡鶴園街 (HH785)
          dir: 'O',                   // outbound: 九龍城碼頭 -> 中環(港澳碼頭)
          serviceType: '1'
        },
        {
          operator: 'CTB',
          route: '115',
          stopId: '001532',           // 鶴園街, 馬頭圍道
          dir: 'I'                    // inbound: 九龍城碼頭 -> 中環(港澳碼頭)
        }
      ]
    },
    {
      id: 'route-5c',
      route: '5C',
      destination: '尖沙咀碼頭',
      stopName: '紅磡民裕街',
      stopCode: 'HH786',
      operatorLabel: '九巴',
      badgeType: 'kmb',
      sources: [
        {
          operator: 'KMB',
          route: '5C',
          stopId: '8D5FB973BE9429B4', // 紅磡民裕街 (HH786)
          dir: 'O',                   // outbound: 慈雲山(中) -> 尖沙咀碼頭
          serviceType: '1'
        }
      ]
    },
    {
      id: 'route-8',
      route: '8',
      destination: '尖沙咀碼頭',
      stopName: '紅磡民裕街',
      stopCode: 'HH786',
      operatorLabel: '九巴',
      badgeType: 'kmb',
      sources: [
        {
          operator: 'KMB',
          route: '8',
          stopId: '8D5FB973BE9429B4', // 紅磡民裕街 (HH786)
          dir: 'I',                   // inbound: 九龍站 -> 尖沙咀碼頭
          serviceType: '1'
        }
      ]
    }
  ]
};
