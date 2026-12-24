// Cloudflare Web Analytics for https://stats.singledev.eu (no cookies): adds one beacon per page load.
// Skipped on any other host, in an automated browser (navigator.webdriver) and in a browser that opted out:
// ?analytics=off stores "stats:no-analytics" = "1" in localStorage, ?analytics=on removes it.
// Same approach as pnct-map (web/src/analytics.ts). The token is public: it is part of every page view.
(function () {
  "use strict";
  var HOST = "stats.singledev.eu";
  var KEY = "stats:no-analytics";
  var TOKEN = "e2390d8c81f942cba46b0b37afe24fe8";
  var BEACON = "https://static.cloudflareinsights.com/beacon.min.js";

  function optedOut() {
    try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } // no storage: nothing was ever stored
  }

  // Applies ?analytics=off|on and takes it out of the URL. The other parameters stay as they were typed, and so does the #hash.
  function takeChoice() {
    var parts = location.search.slice(1).split("&");
    var mine = parts.filter(function (p) { return /^analytics=/.test(p); });
    var choice = (/^analytics=(off|on)$/.exec(mine[0] || "") || [])[1];
    if (!choice) return;
    var saved = true;
    try {
      if (choice === "off") localStorage.setItem(KEY, "1"); else localStorage.removeItem(KEY);
    } catch (e) { saved = false; }
    var rest = parts.filter(function (p) { return !/^analytics=/.test(p); }).join("&");
    history.replaceState(history.state, "", location.pathname + (rest ? "?" + rest : "") + location.hash);
    notice(!saved ? "This browser didn't let us save the choice"
      : choice === "off" ? "Visit statistics are off in this browser" : "Visit statistics are on in this browser");
  }

  function notice(text) {
    var n = document.createElement("div");
    n.id = "analytics-notice";
    n.setAttribute("role", "status");
    n.style.cssText = "position:fixed;left:50%;bottom:1.5rem;transform:translateX(-50%);box-sizing:border-box;width:max-content;"
      + "max-width:calc(100% - 2rem);padding:.6rem 1rem;border-radius:.5rem;background:#1d1d1f;color:#fff;"
      + "border:1px solid #666;font:15px/1.4 system-ui,sans-serif;z-index:10";
    n.textContent = text;
    document.body.appendChild(n);
    setTimeout(function () { n.remove(); }, 5000);
  }

  takeChoice();
  if (location.hostname !== HOST || navigator.webdriver === true || optedOut()) return;
  if (document.querySelector("script[data-cf-beacon]")) return;
  var s = document.createElement("script");
  s.type = "module";
  s.src = BEACON;
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: TOKEN, spa: false }));
  document.body.appendChild(s);
})();
