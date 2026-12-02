/* ==========================================================================
   雷霆加速 — 全站交互脚本
   1) 移动端导航
   2) 返回顶部
   3) 首屏淡入（不依赖 JS 也能看到内容）
   4) 全站弹窗广告：每次打开/刷新必弹
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- 1. 移动端导航 ---------------- */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.style.display === 'flex';
      links.style.display = open ? '' : 'flex';
      links.style.position = 'absolute';
      links.style.top = '68px';
      links.style.left = '0';
      links.style.right = '0';
      links.style.flexDirection = 'column';
      links.style.background = '#fff';
      links.style.padding = '12px 16px';
      links.style.boxShadow = '0 16px 30px rgba(15,23,42,.12)';
      links.style.borderBottom = '1px solid #e2e8f0';
      toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  }

  /* ---------------- 2. 返回顶部 ---------------- */
  var toTop = document.getElementById('to-top');
  if (toTop) {
    var onScroll = function () {
      toTop.classList.toggle('show', window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------- 3. 当前年份 ---------------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ==========================================================================
     4. 全站弹窗广告 —— 每次打开页面都弹窗，刷新也是
     关键点：
       - 不像常见做法那样用 sessionStorage / localStorage / Cookie 记忆"已关闭"
       - 因此新导航、刷新、新标签页打开 → 一律重新弹出
       - 只做"当前这一个页面生命周期内"的关闭，避免用户点关闭后又反复弹出
     ========================================================================== */
  var popup = document.getElementById('popup-ad');

  if (popup) {
    var CLOSE_ATTR = 'data-ad-closed';
    var AUTO_DELAY = 1200; // 首屏渲染后再弹，避免干扰 LCP / CLS 与首屏体验
    var timer = null;

    function openPopup() {
      if (popup.hasAttribute(CLOSE_ATTR)) return; // 本次页面内已被用户关闭
      popup.classList.add('is-open');
      document.body.classList.add('popup-locked');
      popup.setAttribute('aria-hidden', 'false');
      var focusTarget = popup.querySelector('.popup-close');
      if (focusTarget) focusTarget.focus({ preventScroll: true });
    }

    function closePopup() {
      popup.classList.remove('is-open');
      document.body.classList.remove('popup-locked');
      popup.setAttribute('aria-hidden', 'true');
      popup.setAttribute(CLOSE_ATTR, '1');
      if (timer) { clearTimeout(timer); timer = null; }
    }

    /* 首屏加载完成后再弹（兼容性最好的写法） */
    function schedule() {
      timer = setTimeout(openPopup, AUTO_DELAY);
    }
    if (document.readyState === 'complete') {
      schedule();
    } else {
      window.addEventListener('load', schedule, { once: true });
    }

    /* 关闭按钮 */
    var closeBtn = popup.querySelector('.popup-close');
    if (closeBtn) closeBtn.addEventListener('click', closePopup);

    /* 点击遮罩关闭 */
    popup.addEventListener('click', function (e) {
      if (e.target === popup) closePopup();
    });

    /* ESC 关闭 */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && popup.classList.contains('is-open')) closePopup();
    });

    /* 点击广告链接后也关闭（避免遮罩挡住新标签页返回后的页面） */
    popup.querySelectorAll('a[target="_blank"]').forEach(function (a) {
      a.addEventListener('click', function () {
        setTimeout(closePopup, 120);
      });
    });
  }
})();
