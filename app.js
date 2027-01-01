/* ==========================================================================
   紅磡家居資訊站主程式 (純 ES5 — 專為 iPad iOS 9.3.5 Safari 設計)
   - 無 const/let、無箭嘴函式、無 fetch/Promise，全部使用原生 XMLHttpRequest
   - 支援九巴 (KMB) + 城巴 (CTB) 聯營合併排序、香港天文台實時天氣及警告
   ========================================================================== */

(function () {
  'use strict';

  var CFG = window.DASHBOARD_CONFIG;
  var WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  var HKO_BASE = 'https://data.weather.gov.hk/weatherAPI/opendata/weather.php';

  // State
  var lastBusData = {};
  var dailyReloadTriggered = false;

  // DOM helpers
  function $(id) {
    return document.getElementById(id);
  }

  function pad2(n) {
    return n < 10 ? ('0' + n) : String(n);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Deterministic ISO-8601 parser for iOS 9 Safari (e.g. 2027-01-01T17:37:50+08:00)
  function parseIsoDate(isoStr) {
    if (!isoStr || typeof isoStr !== 'string') return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|[+-]\d{2}:\d{2})?$/.exec(isoStr);
    if (!m) {
      var fallback = new Date(isoStr);
      return isNaN(fallback.getTime()) ? null : fallback;
    }
    var year = parseInt(m[1], 10);
    var month = parseInt(m[2], 10) - 1;
    var day = parseInt(m[3], 10);
    var hour = parseInt(m[4], 10);
    var min = parseInt(m[5], 10);
    var sec = parseInt(m[6], 10);
    var tz = m[7];

    var utcMs = Date.UTC(year, month, day, hour, min, sec);
    if (tz && tz !== 'Z') {
      var sign = tz.charAt(0) === '+' ? 1 : -1;
      var tzParts = tz.slice(1).split(':');
      var tzOffsetMin = parseInt(tzParts[0], 10) * 60 + parseInt(tzParts[1], 10);
      utcMs -= sign * tzOffsetMin * 60000;
    }
    return new Date(utcMs);
  }

  function formatHM(dateObj) {
    if (!dateObj) return '--:--';
    return pad2(dateObj.getHours()) + ':' + pad2(dateObj.getMinutes());
  }

  // Lightweight ES5 XHR JSON helper with timeout & cache busting
  function fetchJson(url, onSuccess, onError) {
    var xhr = new XMLHttpRequest();
    var sep = url.indexOf('?') === -1 ? '?' : '&';
    var bustedUrl = url + sep + '_t=' + (new Date().getTime());

    try {
      xhr.open('GET', bustedUrl, true);
      xhr.timeout = 12000;
    } catch (e) {
      onError('請求初始化失敗');
      return;
    }

    xhr.onreadystatechange = function () {
      if (xhr.readyState !== 4) return;
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          var parsed = JSON.parse(xhr.responseText);
          onSuccess(parsed);
        } catch (err) {
          onError('資料格式錯誤');
        }
      } else if (xhr.status === 0) {
        onError('連線失敗（請檢查 Wi-Fi 或 iOS 9 憑證設定）');
      } else {
        onError('伺服器回應錯誤 (' + xhr.status + ')');
      }
    };

    xhr.ontimeout = function () {
      onError('連線逾時');
    };

    xhr.onerror = function () {
      onError('無法連線至官方伺服器');
    };

    try {
      xhr.send();
    } catch (e2) {
      onError('發送請求失敗');
    }
  }

  /* ========================================================================
     1. Clock & Date Module
     ======================================================================== */
  function getGreeting(hour) {
    if (hour >= 5 && hour < 12) return '早安';
    if (hour >= 12 && hour < 18) return '午安';
    if (hour >= 18 && hour < 23) return '晚安';
    return '夜深了';
  }

  function updateClock() {
    var now = new Date();
    var h = now.getHours();
    var m = now.getMinutes();
    var s = now.getSeconds();

    $('clock-hm').innerHTML = pad2(h) + ':' + pad2(m);
    $('clock-sec').innerHTML = ':' + pad2(s);
    $('clock-date').innerHTML = now.getFullYear() + '年' + (now.getMonth() + 1) + '月' + now.getDate() + '日 ' + WEEKDAYS[now.getDay()];
    $('greeting-text').innerHTML = getGreeting(h);

    // Optional daily reload at 04:00:05 to keep old iPad memory fresh
    if (CFG.dailyReloadHour !== null && h === CFG.dailyReloadHour && m === 0 && s === 5 && !dailyReloadTriggered) {
      dailyReloadTriggered = true;
      window.location.reload();
    }
  }

  /* ========================================================================
     2. Weather & Warnings Module (Hong Kong Observatory Open Data)
     ======================================================================== */
  function findStationTemp(tempData, stationNames) {
    if (!tempData || !tempData.length) return null;
    var i, j;
    for (i = 0; i < stationNames.length; i++) {
      for (j = 0; j < tempData.length; j++) {
        if (tempData[j].place === stationNames[i]) {
          return tempData[j];
        }
      }
    }
    return tempData[0];
  }

  function renderRhrread(data) {
    var temps = (data && data.temperature && data.temperature.data) ? data.temperature.data : [];
    var searchOrder = [CFG.weather.primaryStation].concat(CFG.weather.fallbackStations || []);
    var primary = findStationTemp(temps, searchOrder);

    if (primary) {
      $('weather-temp').innerHTML = escapeHtml(primary.value);
      $('weather-station').innerHTML = escapeHtml(primary.place) + '氣象站';
    }

    // Nearby station reading (e.g. King's Park)
    var nearby = findStationTemp(temps, [CFG.weather.nearbyStation]);
    if (nearby && (!primary || nearby.place !== primary.place)) {
      $('weather-nearby-label').innerHTML = escapeHtml(nearby.place);
      $('weather-nearby-val').innerHTML = escapeHtml(nearby.value) + '°C';
      $('weather-nearby-wrap').style.display = '';
    } else {
      $('weather-nearby-wrap').style.display = 'none';
    }

    // Weather icon
    if (data && data.icon && data.icon.length > 0) {
      $('weather-icon').innerHTML = HKO_ICONS.getWeatherSvg(data.icon[0]);
    }

    // Humidity
    if (data && data.humidity && data.humidity.data && data.humidity.data.length > 0) {
      $('weather-humidity').innerHTML = escapeHtml(data.humidity.data[0].value) + '%';
    }

    // UV Index
    if (data && data.uvindex && data.uvindex.data && data.uvindex.data.length > 0) {
      var uv = data.uvindex.data[0];
      $('weather-uv').innerHTML = escapeHtml(uv.value) + ' ' + escapeHtml(uv.desc || '');
    } else {
      $('weather-uv').innerHTML = '0 低';
    }

    $('weather-updated').innerHTML = '更新於 ' + formatHM(new Date());
  }

  function renderWarnings(data) {
    var container = $('warnings-container');
    var keys = [];
    var k;
    if (data && typeof data === 'object') {
      for (k in data) {
        if (data.hasOwnProperty(k) && data[k] && data[k].actionCode !== 'CANCEL') {
          keys.push(k);
        }
      }
    }

    if (keys.length === 0) {
      container.innerHTML = '<span class="warning-none">現時沒有生效天氣警告</span>';
      return;
    }

    var html = '';
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      var meta = HKO_ICONS.getWarningMeta(key, data[key]);
      html += '<div class="warning-pill ' + meta.severity + '">' +
        '<span class="warning-pill-icon">' + meta.svg + '</span>' +
        '<span class="warning-pill-text">' + escapeHtml(meta.label) + '</span>' +
        '</div>';
    }
    container.innerHTML = html;
  }

  function renderForecast(flw, fnd) {
    if (flw && flw.forecastDesc) {
      var desc = flw.forecastDesc;
      if (desc.length > 120) {
        desc = desc.slice(0, 119) + '…';
      }
      $('weather-forecast').innerHTML = escapeHtml(desc);
    }

    if (fnd && fnd.weatherForecast && fnd.weatherForecast.length > 0) {
      var d0 = fnd.weatherForecast[0];
      var minT = d0.forecastMintemp ? d0.forecastMintemp.value : '--';
      var maxT = d0.forecastMaxtemp ? d0.forecastMaxtemp.value : '--';
      $('weather-range').innerHTML = '預報 ' + escapeHtml(minT) + '° ~ ' + escapeHtml(maxT) + '°';

      var tmrText = '明日（' + escapeHtml(d0.week || '') + '）：' +
        escapeHtml(minT) + '°–' + escapeHtml(maxT) + '°C・' +
        escapeHtml((d0.forecastWeather || '').split('。')[0]);
      $('weather-tomorrow').innerHTML = tmrText;
    }
  }

  function updateWeather() {
    var flwCache = null;
    var fndCache = null;

    fetchJson(HKO_BASE + '?dataType=rhrread&lang=tc', function (data) {
      renderRhrread(data);
    }, function () {
      $('weather-updated').innerHTML = '天氣載入失敗';
    });

    fetchJson(HKO_BASE + '?dataType=warnsum&lang=tc', function (data) {
      renderWarnings(data);
    }, function () {
      $('warnings-container').innerHTML = '<span class="warning-none">暫未能獲取警告資訊</span>';
    });

    fetchJson(HKO_BASE + '?dataType=flw&lang=tc', function (data) {
      flwCache = data;
      renderForecast(flwCache, fndCache);
    }, function () {});

    fetchJson(HKO_BASE + '?dataType=fnd&lang=tc', function (data) {
      fndCache = data;
      renderForecast(flwCache, fndCache);
    }, function () {});
  }

  /* ========================================================================
     3. Bus Arrivals Module (KMB + CTB Joint Support)
     ======================================================================== */
  function buildBusShells() {
    var container = $('bus-list');
    var html = '';
    var routes = CFG.routes || [];
    for (var i = 0; i < routes.length; i++) {
      var r = routes[i];
      var badgeClass = 'badge-kmb';
      if (r.badgeType === 'ctb') badgeClass = 'badge-ctb';
      else if (r.badgeType === 'joint') badgeClass = 'badge-joint';

      html += '<div class="bus-route-card" id="' + escapeHtml(r.id) + '">' +
        '<div class="route-top">' +
          '<div class="route-badge-cell">' +
            '<div class="route-badge ' + badgeClass + '">' + escapeHtml(r.route) + '</div>' +
          '</div>' +
          '<div class="route-info-cell">' +
            '<div class="route-dest"><span class="route-dest-prefix">往</span>' + escapeHtml(r.destination) + '</div>' +
            '<div class="route-stop">' + escapeHtml(r.stopName) +
              (r.stopCode ? '<span class="route-stop-code">' + escapeHtml(r.stopCode) + '</span>' : '') +
            '</div>' +
          '</div>' +
          '<div class="route-op-cell">' +
            '<span class="route-op-label">' + escapeHtml(r.operatorLabel) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="eta-row-wrap"><div class="eta-row" id="' + escapeHtml(r.id) + '-etas">' +
          '<div class="eta-empty">正在查詢實時班次...</div>' +
        '</div></div>' +
      '</div>';
    }
    container.innerHTML = html;
  }

  function getSourceUrl(src) {
    if (src.operator === 'KMB') {
      return 'https://data.etabus.gov.hk/v1/transport/kmb/eta/' +
        encodeURIComponent(src.stopId) + '/' +
        encodeURIComponent(src.route) + '/' +
        encodeURIComponent(src.serviceType || '1');
    }
    if (src.operator === 'CTB') {
      return 'https://rt.data.gov.hk/v2/transport/citybus/eta/CTB/' +
        encodeURIComponent(src.stopId) + '/' +
        encodeURIComponent(src.route);
    }
    return '';
  }

  function normalizeEntries(src, rawList) {
    var out = [];
    var remarks = [];
    if (!rawList || !rawList.length) return { items: out, remarks: remarks };

    for (var i = 0; i < rawList.length; i++) {
      var row = rawList[i];
      if (!row) continue;
      if (src.dir && row.dir && row.dir !== src.dir) continue;

      var rmk = row.rmk_tc || '';
      if (row.eta) {
        var dt = parseIsoDate(row.eta);
        if (dt) {
          out.push({
            operator: src.operator,
            time: dt,
            ms: dt.getTime(),
            rmk: rmk
          });
        }
      } else if (rmk) {
        remarks.push(rmk);
      }
    }
    return { items: out, remarks: remarks };
  }

  function renderRouteEtas(routeCfg, mergedItems, remarks, hadError, allFailed) {
    var el = $(routeCfg.id + '-etas');
    if (!el) return;

    var nowMs = new Date().getTime();
    // Filter out buses that already left more than 60s ago
    var valid = [];
    var i;
    for (i = 0; i < mergedItems.length; i++) {
      if (mergedItems[i].ms >= nowMs - 60000) {
        valid.push(mergedItems[i]);
      }
    }

    // Sort chronologically
    valid.sort(function (a, b) {
      return a.ms - b.ms;
    });

    // Deduplicate entries within dedupeWindowSec (same operator or identical time)
    var deduped = [];
    var winMs = (CFG.bus.dedupeWindowSec || 45) * 1000;
    for (i = 0; i < valid.length; i++) {
      var cur = valid[i];
      if (deduped.length > 0) {
        var prev = deduped[deduped.length - 1];
        if (Math.abs(cur.ms - prev.ms) <= winMs && cur.operator === prev.operator) {
          continue;
        }
      }
      deduped.push(cur);
    }

    if (deduped.length === 0) {
      if (allFailed) {
        // Keep last cached result if available, otherwise show error
        if (lastBusData[routeCfg.id]) {
          return;
        }
        el.innerHTML = '<div class="eta-error">未能連線查詢班次（請檢查 Wi-Fi 或憑證）</div>';
        return;
      }
      var msg = '暫時未有即將到達班次（可能已過尾班車）';
      if (remarks && remarks.length > 0) {
        // Filter out unhelpful joint-op cycle notes if no buses at all
        for (i = 0; i < remarks.length; i++) {
          if (remarks[i] && remarks[i].indexOf('時段') === -1) {
            msg = remarks[i];
            break;
          }
        }
      }
      el.innerHTML = '<div class="eta-empty">' + escapeHtml(msg) + '</div>';
      return;
    }

    lastBusData[routeCfg.id] = deduped;

    var maxCount = CFG.bus.maxEtasPerCard || 3;
    var count = Math.min(deduped.length, maxCount);
    var isJoint = routeCfg.sources && routeCfg.sources.length > 1;
    var html = '';

    for (i = 0; i < count; i++) {
      var item = deduped[i];
      var diffMin = Math.round((item.ms - nowMs) / 60000);
      var slotClass = 'eta-slot';
      if (i === 0) slotClass += ' eta-primary';
      if (diffMin <= 0) slotClass += ' eta-arriving';

      var minDisplay = diffMin <= 0
        ? '<span class="eta-min-num">即將到達</span>'
        : '<span class="eta-min-num">' + diffMin + '</span><span class="eta-min-unit">分鐘</span>';

      var opTag = '';
      if (isJoint) {
        if (item.operator === 'KMB') {
          opTag = '<span class="eta-tag eta-tag-kmb">九巴</span>';
        } else if (item.operator === 'CTB') {
          opTag = '<span class="eta-tag eta-tag-ctb">城巴</span>';
        }
      }

      var rmkTag = '';
      if (item.rmk) {
        var shortRmk = item.rmk === '原定班次' ? '原定' : item.rmk;
        rmkTag = '<span class="eta-tag eta-tag-sched">' + escapeHtml(shortRmk) + '</span>';
      }

      html += '<div class="' + slotClass + '">' +
        '<div class="eta-main">' + minDisplay + '</div>' +
        '<div class="eta-sub">' +
          '<span class="eta-clock">' + formatHM(item.time) + '</span>' +
          opTag + rmkTag +
        '</div>' +
      '</div>';
    }

    el.innerHTML = html;
  }

  function fetchRouteGroup(routeCfg, doneCallback) {
    var sources = routeCfg.sources || [];
    var remaining = sources.length;
    var collected = [];
    var remarks = [];
    var errCount = 0;

    if (remaining === 0) {
      doneCallback(false);
      return;
    }

    function onOneDone() {
      remaining -= 1;
      if (remaining === 0) {
        var allFailed = (errCount === sources.length);
        renderRouteEtas(routeCfg, collected, remarks, errCount > 0, allFailed);
        doneCallback(errCount > 0);
      }
    }

    for (var i = 0; i < sources.length; i++) {
      (function (src) {
        var url = getSourceUrl(src);
        fetchJson(url, function (res) {
          var parsed = normalizeEntries(src, res && res.data ? res.data : []);
          collected = collected.concat(parsed.items);
          remarks = remarks.concat(parsed.remarks);
          onOneDone();
        }, function () {
          errCount += 1;
          onOneDone();
        });
      })(sources[i]);
    }
  }

  function updateAllBuses() {
    var dot = $('bus-status-dot');
    var routes = CFG.routes || [];
    var remaining = routes.length;
    var anyError = false;

    dot.className = 'status-dot status-loading';

    if (remaining === 0) {
      dot.className = 'status-dot status-ok';
      return;
    }

    for (var i = 0; i < routes.length; i++) {
      fetchRouteGroup(routes[i], function (hadErr) {
        if (hadErr) anyError = true;
        remaining -= 1;
        if (remaining === 0) {
          var notice = $('bus-notice');
          if (anyError) {
            dot.className = 'status-dot status-error';
            $('bus-updated').innerHTML = '部分連線失敗 (' + formatHM(new Date()) + ')';
            notice.innerHTML = '提示：如在舊 iPad (iOS 9.3.5) 首次未能載入九巴班次，請確認已安裝 Hongkong Post Root CA 3 憑證。';
            notice.style.display = 'block';
          } else {
            dot.className = 'status-dot status-ok';
            $('bus-updated').innerHTML = '更新於 ' + formatHM(new Date());
            notice.style.display = 'none';
          }
        }
      });
    }
  }

  /* ========================================================================
     4. Bootstrap
     ======================================================================== */
  function init() {
    if (CFG.locationLabel) {
      $('location-tag').innerHTML = escapeHtml(CFG.locationLabel);
    }

    buildBusShells();
    updateClock();
    updateWeather();
    updateAllBuses();

    $('btn-refresh').onclick = function () {
      updateAllBuses();
      updateWeather();
    };

    window.setInterval(updateClock, 1000);
    window.setInterval(updateAllBuses, CFG.bus.refreshMs || 30000);
    window.setInterval(updateWeather, CFG.weather.refreshMs || 600000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, false);
  } else {
    init();
  }
})();
