(function () {
  if (window.__VIONAI_BOOT_RETRY__) return;
  window.__VIONAI_BOOT_RETRY__ = 1;
  window.VIONAI_BUILD = '20261209-0150';

  function alive() {
    return typeof window.paint === 'function' || typeof window.renderAd === 'function';
  }

  function hideBoot() {
    try { if (window.__vionaiHideBoot) window.__vionaiHideBoot(); } catch (e) {}
    var b = document.getElementById('vionai-boot');
    if (b) {
      try { b.style.display = 'none'; b.remove(); } catch (e) {}
    }
  }

  function bad(text, status) {
    if (status === 429 || status === 403 || status === 404) return true;
    if (!text || text.length < 1000) return true;
    var head = String(text).slice(0, 120).toLowerCase();
    return head.indexOf('<html') >= 0 || head.indexOf('too many requests') >= 0 || head.indexOf('not found') >= 0;
  }

  function findMainUrl() {
    var nodes = document.getElementsByTagName('script');
    for (var i = 0; i < nodes.length; i++) {
      var s = nodes[i].src || '';
      if (/script-5\.js(\?|$)/.test(s)) return s.split('?')[0];
    }
    return (location.origin || '') + '/script-5.js';
  }

  function loadOne(url, attempt) {
    return fetch(url + (url.indexOf('?') >= 0 ? '&' : '?') + 'vionai_retry=' + attempt + '&t=' + Date.now(), {
      cache: 'no-store'
    }).then(function (r) {
      return r.text().then(function (text) {
        return { status: r.status, text: text };
      });
    });
  }

  function loadMain(attempt) {
    if (alive()) {
      hideBoot();
      return;
    }
    if (attempt > 20) {
      try {
        hideBoot();
        var el = document.createElement('div');
        el.id = 'vionai-boot';
        el.style.cssText = 'position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:#FFF1F2;padding:24px;text-align:center;font-family:sans-serif;color:#1C1917';
        el.innerHTML = '<strong style="font-size:28px;display:block;margin-bottom:8px">Vionai</strong><span style="color:#BE123C;line-height:1.5">脚本被主机限流。请等待 20 秒后刷新，或换无网络重试。</span>';
        document.body.appendChild(el);
      } catch (e) {}
      return;
    }

    var base = findMainUrl();
    loadOne(base, attempt).then(function (res) {
      if (bad(res.text, res.status)) {
        setTimeout(function () { loadMain(attempt + 1); }, 600 + attempt * 400);
        return;
      }
      try {
        (0, eval)(res.text);
        hideBoot();
        if (!alive()) setTimeout(function () { loadMain(attempt + 1); }, 800);
      } catch (e) {
        setTimeout(function () { loadMain(attempt + 1); }, 800 + attempt * 250);
      }
    }).catch(function () {
      setTimeout(function () { loadMain(attempt + 1); }, 900 + attempt * 350);
    });
  }

  function kick() {
    if (alive()) hideBoot();
    else loadMain(1);
  }

  function start() {
    // Wait for host's packed scripts to finish racing / failing first.
    setTimeout(kick, 800);
    setTimeout(kick, 2000);
    setTimeout(kick, 4500);
    setTimeout(kick, 8000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
