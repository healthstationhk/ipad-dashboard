/* ==========================================================================
   內嵌 SVG 天氣及香港天文台警告圖示庫 (ES5 — 零外部圖片依賴，極速清晰)
   ========================================================================== */

var HKO_ICONS = (function () {
  'use strict';

  function svgWrap(inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">' + inner + '</svg>';
  }

  // Weather condition icons mapped from HKO icon codes (50-93)
  var SUN = '<circle cx="32" cy="32" r="13" fill="#F59E0B"/>' +
    '<g stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round">' +
    '<line x1="32" y1="7" x2="32" y2="14"/>' +
    '<line x1="32" y1="50" x2="32" y2="57"/>' +
    '<line x1="7" y1="32" x2="14" y2="32"/>' +
    '<line x1="50" y1="32" x2="57" y2="32"/>' +
    '<line x1="14.3" y1="14.3" x2="19.3" y2="19.3"/>' +
    '<line x1="44.7" y1="44.7" x2="49.7" y2="49.7"/>' +
    '<line x1="49.7" y1="14.3" x2="44.7" y2="19.3"/>' +
    '<line x1="19.3" y1="44.7" x2="14.3" y2="49.7"/>' +
    '</g>';

  var PARTLY_CLOUDY = '<circle cx="24" cy="24" r="10" fill="#F59E0B"/>' +
    '<g stroke="#F59E0B" stroke-width="2.8" stroke-linecap="round">' +
    '<line x1="24" y1="7" x2="24" y2="11"/>' +
    '<line x1="7" y1="24" x2="11" y2="24"/>' +
    '<line x1="12" y1="12" x2="15" y2="15"/>' +
    '<line x1="36" y1="12" x2="33" y2="15"/>' +
    '</g>' +
    '<path d="M22 48h24a11 11 0 0 0 1-21.9A14 14 0 0 0 20 29a10 10 0 0 0 2 19z" fill="#94A3B8"/>';

  var CLOUDY = '<path d="M18 46h28a11 11 0 0 0 1-21.9A15 15 0 0 0 18 26a10 10 0 0 0 0 20z" fill="#94A3B8"/>' +
    '<path d="M14 50h26a9 9 0 0 0 1-17.9A12 12 0 0 0 18 34a8 8 0 0 0-4 16z" fill="#CBD5E1"/>';

  var RAIN = '<path d="M16 38h30a10 10 0 0 0 1-19.9A14 14 0 0 0 20 20a9 9 0 0 0-4 18z" fill="#64748B"/>' +
    '<g stroke="#2563EB" stroke-width="3.2" stroke-linecap="round">' +
    '<line x1="22" y1="44" x2="19" y2="54"/>' +
    '<line x1="32" y1="44" x2="29" y2="54"/>' +
    '<line x1="42" y1="44" x2="39" y2="54"/>' +
    '</g>';

  var STORM = '<path d="M16 36h30a10 10 0 0 0 1-19.9A14 14 0 0 0 20 18a9 9 0 0 0-4 18z" fill="#475569"/>' +
    '<polygon points="33,38 25,49 31,49 28,59 39,46 33,46" fill="#F59E0B"/>';

  var NIGHT_CLEAR = '<path d="M40 16A17 17 0 1 0 48 44a13 13 0 1 1-8-28z" fill="#3B82F6"/>' +
    '<circle cx="46" cy="20" r="2.2" fill="#F59E0B"/>' +
    '<circle cx="51" cy="29" r="1.6" fill="#F59E0B"/>';

  var NIGHT_CLOUDY = '<path d="M27 14a11 11 0 1 0 8 18 9 9 0 1 1-8-18z" fill="#3B82F6"/>' +
    '<path d="M20 49h26a10 10 0 0 0 1-19.9A13 13 0 0 0 22 31a9 9 0 0 0-2 18z" fill="#94A3B8"/>';

  var WINDY = '<path d="M10 24h28a6 6 0 1 0-6-6" fill="none" stroke="#0EA5E9" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M10 34h36a6 6 0 1 1-6 6" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M14 44h18" fill="none" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>';

  var FOG = '<path d="M18 32h28a9 9 0 0 0 1-17.9A13 13 0 0 0 22 16a8 8 0 0 0-4 16z" fill="#94A3B8"/>' +
    '<g stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round">' +
    '<line x1="12" y1="40" x2="52" y2="40"/>' +
    '<line x1="16" y1="48" x2="48" y2="48"/>' +
    '<line x1="20" y1="56" x2="44" y2="56"/>' +
    '</g>';

  var HOT = '<circle cx="32" cy="32" r="14" fill="#EF4444"/>' +
    '<g stroke="#F97316" stroke-width="3.5" stroke-linecap="round">' +
    '<line x1="32" y1="6" x2="32" y2="13"/>' +
    '<line x1="32" y1="51" x2="32" y2="58"/>' +
    '<line x1="6" y1="32" x2="13" y2="32"/>' +
    '<line x1="51" y1="32" x2="58" y2="32"/>' +
    '<line x1="14" y1="14" x2="19" y2="19"/>' +
    '<line x1="45" y1="45" x2="50" y2="50"/>' +
    '<line x1="50" y1="14" x2="45" y2="19"/>' +
    '<line x1="19" y1="45" x2="14" y2="50"/>' +
    '</g>';

  var COLD = '<g stroke="#2563EB" stroke-width="3.5" stroke-linecap="round">' +
    '<line x1="32" y1="10" x2="32" y2="54"/>' +
    '<line x1="12" y1="21" x2="52" y2="43"/>' +
    '<line x1="52" y1="21" x2="12" y2="43"/>' +
    '</g><circle cx="32" cy="32" r="5" fill="#93C5FD"/>';

  function getWeatherSvg(code) {
    var c = parseInt(code, 10);
    if (c === 50) return svgWrap(SUN);
    if (c === 51 || c === 52 || c === 53 || c === 54) return svgWrap(PARTLY_CLOUDY);
    if (c === 60 || c === 61) return svgWrap(CLOUDY);
    if (c === 62 || c === 63 || c === 64) return svgWrap(RAIN);
    if (c === 65) return svgWrap(STORM);
    if (c >= 70 && c <= 75) return svgWrap(NIGHT_CLEAR);
    if (c === 76 || c === 77) return svgWrap(NIGHT_CLOUDY);
    if (c === 80) return svgWrap(WINDY);
    if (c === 81 || c === 82 || c === 83 || c === 84 || c === 85) return svgWrap(FOG);
    if (c === 90 || c === 91) return svgWrap(HOT);
    if (c === 92 || c === 93) return svgWrap(COLD);
    return svgWrap(CLOUDY);
  }

  // Official HKO-style Warning Badges (SVG)
  function warningBadgeSvg(bg, fg, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 36 36">' +
      '<rect x="1" y="1" width="34" height="34" rx="7" fill="' + bg + '"/>' +
      inner +
      '</svg>';
  }

  function getWarningMeta(key, item) {
    var code = (item && item.code) ? item.code : key;
    var name = (item && item.name) ? item.name : key;
    var type = (item && item.type) ? item.type : '';
    var label = type ? (type + name) : name;

    // Avoid duplicate prefix like "紅色紅色火災危險警告"
    if (type && name.indexOf(type) !== -1) {
      label = name;
    }

    // Fire Danger Warning
    if (code === 'WFIRER' || (key === 'WFIRE' && type === '紅色')) {
      return {
        label: '紅色火災危險警告',
        severity: 'sev-red',
        svg: warningBadgeSvg('#DC2626', '#FFFFFF',
          '<path d="M18 6c2 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-5 3-7 0 2 1 3 2 3 0-4 1-7 2-9z" fill="#FEF08A"/>')
      };
    }
    if (code === 'WFIREY' || key === 'WFIRE') {
      return {
        label: '黃色火災危險警告',
        severity: 'sev-amber',
        svg: warningBadgeSvg('#F59E0B', '#FFFFFF',
          '<path d="M18 6c2 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-5 3-7 0 2 1 3 2 3 0-4 1-7 2-9z" fill="#FFFFFF"/>')
      };
    }

    // Rainstorm Warnings
    if (code === 'WRAINB') {
      return {
        label: '黑色暴雨警告',
        severity: 'sev-black',
        svg: warningBadgeSvg('#111827', '#FFFFFF',
          '<path d="M10 18h16a5 5 0 0 0 0-10 7 7 0 0 0-13 1 5 5 0 0 0-3 9z" fill="#FFFFFF"/>' +
          '<g stroke="#FACC15" stroke-width="2.4" stroke-linecap="round"><line x1="13" y1="22" x2="11" y2="29"/><line x1="19" y1="22" x2="17" y2="29"/><line x1="25" y1="22" x2="23" y2="29"/></g>')
      };
    }
    if (code === 'WRAINR') {
      return {
        label: '紅色暴雨警告',
        severity: 'sev-red',
        svg: warningBadgeSvg('#DC2626', '#FFFFFF',
          '<path d="M10 18h16a5 5 0 0 0 0-10 7 7 0 0 0-13 1 5 5 0 0 0-3 9z" fill="#FFFFFF"/>' +
          '<g stroke="#FEF08A" stroke-width="2.4" stroke-linecap="round"><line x1="13" y1="22" x2="11" y2="29"/><line x1="19" y1="22" x2="17" y2="29"/><line x1="25" y1="22" x2="23" y2="29"/></g>')
      };
    }
    if (code === 'WRAINA' || key === 'WRAIN') {
      return {
        label: '黃色暴雨警告',
        severity: 'sev-amber',
        svg: warningBadgeSvg('#EAB308', '#1E293B',
          '<path d="M10 18h16a5 5 0 0 0 0-10 7 7 0 0 0-13 1 5 5 0 0 0-3 9z" fill="#FFFFFF"/>' +
          '<g stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"><line x1="13" y1="22" x2="11" y2="29"/><line x1="19" y1="22" x2="17" y2="29"/><line x1="25" y1="22" x2="23" y2="29"/></g>')
      };
    }

    // Tropical Cyclone Signals (1, 3, 8, 9, 10)
    if (key === 'WTCSGNL' || (code && code.indexOf('TC') === 0)) {
      var num = '風';
      var sev = 'sev-amber';
      var bg = '#D97706';
      if (code === 'TC1') { num = '1'; sev = 'sev-amber'; bg = '#D97706'; }
      else if (code === 'TC3') { num = '3'; sev = 'sev-amber'; bg = '#EA580C'; }
      else if (code && code.indexOf('TC8') === 0) { num = '8'; sev = 'sev-red'; bg = '#DC2626'; }
      else if (code === 'TC9') { num = '9'; sev = 'sev-red'; bg = '#B91C1C'; }
      else if (code === 'TC10') { num = '10'; sev = 'sev-black'; bg = '#111827'; }
      return {
        label: type || label || '熱帶氣旋警告',
        severity: sev,
        svg: warningBadgeSvg(bg, '#FFFFFF',
          '<text x="18" y="25" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="20" font-weight="800">' + num + '</text>')
      };
    }

    // Thunderstorm
    if (key === 'WTS' || code === 'WTS') {
      return {
        label: '雷暴警告',
        severity: 'sev-amber',
        svg: warningBadgeSvg('#F59E0B', '#FFFFFF',
          '<polygon points="20,6 11,20 17,20 15,30 25,16 19,16" fill="#FFFFFF"/>')
      };
    }

    // Very Hot
    if (key === 'WHOT' || code === 'WHOT') {
      return {
        label: '酷熱天氣警告',
        severity: 'sev-red',
        svg: warningBadgeSvg('#EA580C', '#FFFFFF',
          '<circle cx="18" cy="18" r="7" fill="#FEF08A"/>' +
          '<g stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round">' +
          '<line x1="18" y1="5" x2="18" y2="8"/><line x1="18" y1="28" x2="18" y2="31"/>' +
          '<line x1="5" y1="18" x2="8" y2="18"/><line x1="28" y1="18" x2="31" y2="18"/></g>')
      };
    }

    // Cold / Frost
    if (key === 'WCOLD' || code === 'WCOLD' || key === 'WFROST' || code === 'WFROST') {
      return {
        label: (key === 'WFROST' || code === 'WFROST') ? '霜凍警告' : '寒冷天氣警告',
        severity: 'sev-blue',
        svg: warningBadgeSvg('#2563EB', '#FFFFFF',
          '<g stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round">' +
          '<line x1="18" y1="7" x2="18" y2="29"/>' +
          '<line x1="8" y1="12.5" x2="28" y2="23.5"/>' +
          '<line x1="28" y1="12.5" x2="8" y2="23.5"/></g>')
      };
    }

    // Strong Monsoon Signal (Black Ball)
    if (key === 'WMSGNL' || code === 'WMSGNL') {
      return {
        label: '強烈季候風信號',
        severity: 'sev-black',
        svg: warningBadgeSvg('#334155', '#FFFFFF',
          '<circle cx="18" cy="18" r="9" fill="#0F172A" stroke="#FFFFFF" stroke-width="2"/>')
      };
    }

    // Landslip / Flooding / Tsunami / Generic
    if (key === 'WL' || code === 'WL') {
      return {
        label: '山泥傾瀉警告',
        severity: 'sev-amber',
        svg: warningBadgeSvg('#B45309', '#FFFFFF',
          '<polygon points="6,28 16,10 30,28" fill="#FEF3C7"/>' +
          '<circle cx="25" cy="14" r="2.5" fill="#FFFFFF"/><circle cx="28" cy="20" r="2" fill="#FFFFFF"/>')
      };
    }
    if (key === 'WFNTSA' || code === 'WFNTSA') {
      return {
        label: '新界北部水浸報告',
        severity: 'sev-blue',
        svg: warningBadgeSvg('#0284C7', '#FFFFFF',
          '<path d="M6 21q6-5 12 0t12 0" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M6 27q6-5 12 0t12 0" fill="none" stroke="#BAE6FD" stroke-width="3" stroke-linecap="round"/>')
      };
    }

    return {
      label: label || '天氣警告',
      severity: 'sev-amber',
      svg: warningBadgeSvg('#D97706', '#FFFFFF',
        '<text x="18" y="25" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="22" font-weight="800">!</text>')
    };
  }

  return {
    getWeatherSvg: getWeatherSvg,
    getWarningMeta: getWarningMeta
  };
})();
