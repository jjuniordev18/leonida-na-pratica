/* Leonida na Prática — Google Analytics e AdSense com consentimento (LGPD)
   Consentimento negado por padrão: GA e anúncios só carregam após "Aceitar".
   Quem recusar não é medido com cookies nem recebe anúncios personalizados.
   Escolha guardada em localStorage. */
(function () {
  var GA_ID = 'G-VL2Q1G5HSG';
  var ADSENSE_CLIENT = 'ca-pub-8038158258733256';
  var KEY = 'leonida-consentimento-cookies';
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'denied', wait_for_update: 500
  });
  function loadGoogle() {
    if (window.__googleLoaded) return;
    window.__googleLoaded = true;
    gtag('consent', 'update', {
      ad_storage: 'granted', ad_user_data: 'granted',
      ad_personalization: 'granted', analytics_storage: 'granted'
    });
    var ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(ga);
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });
    var ads = document.createElement('script');
    ads.async = true;
    ads.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADSENSE_CLIENT;
    ads.crossOrigin = 'anonymous';
    document.head.appendChild(ads);
  }
  function denyGoogle() {
    gtag('consent', 'update', {
      ad_storage: 'denied', ad_user_data: 'denied',
      ad_personalization: 'denied', analytics_storage: 'denied'
    });
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') === 0 || name === '_gid') {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.' + location.hostname;
      }
    });
  }
  function choice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function banner() {
    if (document.getElementById('cookie-banner')) return;
    var css = document.createElement('style');
    css.textContent = '#cookie-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:999;background:#1c1917;color:#f5f0eb;border:1px solid #44403c;border-radius:14px;padding:16px 18px;box-shadow:0 12px 40px rgba(0,0,0,.45);font:15px/1.5 system-ui,sans-serif;max-width:640px;margin:0 auto}' +
      '#cookie-banner p{margin:0 0 12px}#cookie-banner a{color:#fb923c}' +
      '#cookie-banner .cb-btns{display:flex;gap:10px;flex-wrap:wrap}' +
      '#cookie-banner button{flex:1;min-width:140px;padding:11px 16px;border-radius:10px;border:1px solid #e8742a;background:#e8742a;color:#fff;font-weight:700;font-size:15px;cursor:pointer}' +
      '#cookie-banner button.cb-recusar{background:transparent;color:#f5f0eb}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'cookie-banner';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Consentimento de cookies');
    d.innerHTML = '<p>Usamos cookies do Google Analytics para entender quais guias ajudam mais e do Google AdSense para exibir anúncios. ' +
      'Você escolhe: se recusar, nada é medido com cookies. Detalhes na ' +
      '<a href="privacidade.html">página de Privacidade</a>.</p>' +
      '<div class="cb-btns"><button type="button" id="cb-aceitar">Aceitar</button>' +
      '<button type="button" id="cb-recusar" class="cb-recusar">Recusar</button></div>';
    document.body.appendChild(d);
    document.getElementById('cb-aceitar').onclick = function () { save('aceito'); d.remove(); loadGoogle(); };
    document.getElementById('cb-recusar').onclick = function () { save('recusado'); d.remove(); denyGoogle(); };
  }
  window.reverCookies = function () { try { localStorage.removeItem(KEY); } catch (e) {} banner(); };
  var c = choice();
  if (c === 'aceito') loadGoogle();
  else if (c !== 'recusado') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner);
    else banner();
  }
})();
