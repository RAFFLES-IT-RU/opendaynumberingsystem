// =====================================================================
// api.js — sambungan antara GitHub Pages dan Google Apps Script
// =====================================================================
// TUKAR URL NI kepada URL Web App Apps Script sir (yang hujung dia /exec)
const API_URL = 'https://script.google.com/macros/s/AKfycbwRteC1UqB2Em8UvuMm5DGBbUOp_NFnymudIbv1L9c5aPswHIG__sqnuD0sx3XF7oReAg/exec';

// Panggil function kat Apps Script. Return Promise.
// Guna Content-Type text/plain supaya browser tak buat CORS preflight
// (Apps Script tak support OPTIONS request).
function callApi(action, params) {
  return fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: action, params: params || {} })
  })
    .then(function(res) {
      if (!res.ok) throw new Error('Server error (' + res.status + ')');
      return res.json();
    })
    .then(function(json) {
      if (!json.ok) throw new Error(json.error || 'Unknown error');
      return json.data;
    });
}
