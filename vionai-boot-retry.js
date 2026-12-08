(function () {
  if (window.__VIONAI_BOOT_RETRY__) return;
  window.__VIONAI_BOOT_RETRY__ = 1;
  window.VIONAI_BUILD = '20261209-0155';

  function alive() {
    return typeof window.paint === 'function' || typeof window.renderAd === 'function';
  }

  function hideBoot() {
    try { if (window.__vionaiHideBoot) window.__vionaiHideBoot(); } catch (e) {}
    var b = document.getElementById('vionai-boot');
    if (b) { try { b.style.display = 'none'; b.remove(); } catch (e) {} }
  }

  function bad(text, status) {
    if (status === 429 || status === 403 || status === 404) return true;
    if (!text || text.length < 1000) return true;
    var head = String(text).slice(0, 120).toLowerCase();
    return head.indexOf('<html') >= 0 || head.indexOf('too many requests') >= 0 || head.indexOf('not found') >= 0;
  }

  function urls() {
    return [
      'https://cdn.jsdelivr.net/gh/anniewandi26-dev/vionai@main/vionai-main.js?v=20261209c',
      (location.origin || '') + '/script-5.js'
    ];
  }

  function loadMain(attempt) {
    if (alive()) { hideBoot(); return; }
    if (attempt > 24) {
      hideBoot();
      try {
        var el = document.createElement('div');
        el.id = 'vionai-boot';
        el.style.cssText = 'position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:#FFF1F2;padding:24px;text-align:center;font-family:sans-serif';
        el.innerHTML = '<strong style="font-size:28px;display:block;margin-bottom:8px">Vionai</strong><span style="color:#BE123C">页面脚本加载失败，请等待 20 秒后刷新。</span>';
        document.body.appendChild(el);
      } catch (e) {}
      return;
    }
    var list = urls();
    var url = list[(attempt - 1) % list.length];
    url += (url.indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now() + '&a=' + attempt;
    fetch(url, { cache: 'no-store' }).then(function (r) {
      return r.text().then(function (text) { return { status: r.status, text: text }; });
    }).then(function (res) {
      if (bad(res.text, res.status)) {
        setTimeout(function () { loadMain(attempt + 1); }, 500 + attempt * 300);
        return;
      }
      try {
        (0, eval)(res.text);
        hideBoot();
        if (!alive()) setTimeout(function () { loadMain(attempt + 1); }, 700);
      } catch (e) {
        setTimeout(function () { loadMain(attempt + 1); }, 700 + attempt * 200);
      }
    }).catch(function () {
      setTimeout(function () { loadMain(attempt + 1); }, 800 + attempt * 250);
    });
  }

  function kick() { if (alive()) hideBoot(); else loadMain(1); }
  function start() {
    setTimeout(kick, 300);
    setTimeout(kick, 1200);
    setTimeout(kick, 3000);
    setTimeout(kick, 6000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();