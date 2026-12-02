/* ==========================================================================
   雷霆加速 — popup-ad.js
   全站弹窗广告注入器（也可直接内联到页面底部；本文件用于多页面统一复用）
   规则：【每次打开页面都弹窗，刷新也是】，不使用任何本地存储记忆关闭状态。
   ========================================================================== */
(function () {
  'use strict';

  var AD_HTML = [
    '<div class="popup-content" role="document">',
    '      <button class="popup-close" type="button" aria-label="关闭广告">×</button>',
    '      <span class="popup-ad-label">广告</span>',
    '      <div class="popup-stack">',
    '        <a class="popup-link" href="https://189.24.66.76/register?aff=DjVQGjJK" target="_blank" rel="sponsored noopener noreferrer">',
    '          <p class="popup-title" id="popup-title">Clash 机场推荐</p>',
    '          <img class="popup-image" src="https://free.picui.cn/free/2026/06/05/6a229370bf0c1.png" alt="Clash 机场推荐广告" loading="lazy" referrerpolicy="no-referrer">',
    '        </a>',
    '        <div class="popup-shop-wrap"><a class="popup-shop-btn" href="https://189.24.66.76/register?aff=DjVQGjJK" target="_blank" rel="sponsored noopener noreferrer" aria-label="打开加速器下载页面">加速器下载</a></div>',
    '      </div>',
    '    </div>'
  ].join('\n');

  var AUTO_DELAY = 1200; // 首屏后再弹，避免拉低 LCP

  function mount() {
    if (document.getElementById('popup-ad')) return; // 已存在则跳过

    var layer = document.createElement('div');
    layer.id = 'popup-ad';
    layer.className = 'popup-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.setAttribute('role', 'dialog');
    layer.setAttribute('aria-modal', 'true');
    layer.setAttribute('aria-labelledby', 'popup-title');
    layer.innerHTML = AD_HTML;
    document.body.appendChild(layer);

    var closed = false;
    var timer = null;

    function open() {
      if (closed) return;
      layer.classList.add('is-open');
      document.body.classList.add('popup-locked');
      layer.setAttribute('aria-hidden', 'false');
      var btn = layer.querySelector('.popup-close');
      if (btn) btn.focus({ preventScroll: true });
    }

    function close() {
      closed = true;
      layer.classList.remove('is-open');
      document.body.classList.remove('popup-locked');
      layer.setAttribute('aria-hidden', 'true');
      if (timer) { clearTimeout(timer); timer = null; }
    }

    if (document.readyState === 'complete') {
      timer = setTimeout(open, AUTO_DELAY);
    } else {
      window.addEventListener('load', function () {
        timer = setTimeout(open, AUTO_DELAY);
      }, { once: true });
    }

    var closeBtn = layer.querySelector('.popup-close');
    if (closeBtn) closeBtn.addEventListener('click', close);

    layer.addEventListener('click', function (e) {
      if (e.target === layer) close();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && layer.classList.contains('is-open')) close();
    });

    Array.prototype.forEach.call(layer.querySelectorAll('a[target="_blank"]'), function (a) {
      a.addEventListener('click', function () { setTimeout(close, 120); });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();
