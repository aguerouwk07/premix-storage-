/* إعدادات الاتصال بـ Google Sheets — عدّل القيمتين دول بس */
window.APP_CONFIG = {
  SHEETS_URL: "https://script.google.com/macros/s/AKfycbxd8rzpnNOc58uzseuCoUKov5sfLEvdnY0EvoWc_ix3z7R9LgPy_VgM6tWf4Jx-IQ8/exec",
  API_TOKEN: "cgPSNKFUCjmoGZ_qBFpHitLXN7-t5pdbEP-Q-aqEEcY" // لازم يطابق API_TOKEN في Code.gs
};

/* يضيف التوكن تلقائياً لأي طلب رايح لـ Apps Script (GET و POST) */
(function () {
  var origFetch = window.fetch;
  window.fetch = function (url, opts) {
    try {
      var u = String(url);
      if (u.indexOf("script.google.com") !== -1 && window.APP_CONFIG.API_TOKEN) {
        var t = window.APP_CONFIG.API_TOKEN;
        if (!opts || !opts.method || opts.method.toUpperCase() === "GET") {
          url = u + (u.indexOf("?") === -1 ? "?" : "&") + "token=" + encodeURIComponent(t);
        } else if (typeof opts.body === "string") {
          var b = JSON.parse(opts.body); b.token = t;
          opts = Object.assign({}, opts, { body: JSON.stringify(b) });
        }
      }
    } catch (e) {}
    return origFetch.call(this, url, opts);
  };
})();
