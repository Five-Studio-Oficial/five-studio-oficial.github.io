// Banner de consentimento de cookies + carregamento condicional do Analytics.
(function () {
  var CFG = window.SITE_CONFIG || {};
  var KEY = "fs_cookie_consent";
  var ID = /^G-[A-Z0-9]{4,}$/.test(CFG.ANALYTICS_ID || "") ? CFG.ANALYTICS_ID : "";
  var loaded = false;

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAnalytics() {
    if (!ID || loaded) return;
    loaded = true;
    window["ga-disable-" + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ID, { anonymize_ip: true });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ID);
    document.head.appendChild(s);
  }
  function disableAnalytics() {
    if (ID) window["ga-disable-" + ID] = true;
    // apaga cookies do Google Analytics deste domínio
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (n === "_ga" || n.indexOf("_ga_") === 0 || n === "_gid") {
        document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      }
    });
  }

  var banner;
  function closeBanner() { if (banner) { banner.remove(); banner = null; } }
  function openBanner() {
    if (banner) return;
    banner = document.createElement("div");
    banner.className = "cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Aviso de cookies");
    banner.innerHTML =
      '<div class="cookie-text"><strong>Cookies e privacidade</strong>' +
      '<p>Usamos cookies de medição (analytics) para entender como o site é usado e melhorá-lo. ' +
      'Eles só são ativados se você aceitar. Saiba mais na ' +
      '<a href="privacidade.html">Política de Privacidade</a>.</p></div>' +
      '<div class="cookie-actions">' +
      '<button type="button" class="cookie-btn cookie-reject">Recusar</button>' +
      '<button type="button" class="cookie-btn cookie-accept">Aceitar</button></div>';
    document.body.appendChild(banner);
    banner.querySelector(".cookie-accept").addEventListener("click", function () { setChoice("accepted"); loadAnalytics(); closeBanner(); });
    banner.querySelector(".cookie-reject").addEventListener("click", function () { setChoice("rejected"); disableAnalytics(); closeBanner(); });
  }

  function init() {
    var c = getChoice();
    if (c === "accepted") loadAnalytics();
    else if (c !== "rejected") openBanner();
    document.querySelectorAll("[data-cookie-settings]").forEach(function (el) {
      el.addEventListener("click", function (e) { e.preventDefault(); openBanner(); });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
