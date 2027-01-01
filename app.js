(function () {
  'use strict';

  var toastTimer = null;
  var toastEl = document.getElementById('toast');

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-show');
    }, 3200);
  }

  /* Header state on scroll */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Reveal on scroll, with timeout fallback so content never stays hidden */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    var revealAll = function () {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    };

    if (!('IntersectionObserver' in window)) {
      revealAll();
    } else {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

      revealEls.forEach(function (el) { observer.observe(el); });
      /* Safety net: reveal anything still hidden after 2.2s */
      setTimeout(revealAll, 2200);
    }
  }

  /* Clipboard helper: works on HTTPS, falls back for plain HTTP mirrors and
     for browsers that deny the async clipboard API to synthetic clicks. */
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, text.length);
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error('copy failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  var copyBtn = document.getElementById('copy-sha256');
  var copyStatus = document.getElementById('copy-status');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var value = copyBtn.getAttribute('data-copy') || '';
      var label = copyBtn.querySelector('.icon-btn-label');
      copyText(value).then(function () {
        copyBtn.classList.add('is-copied');
        if (label) label.textContent = '已复制';
        if (copyStatus) copyStatus.textContent = 'SHA-256 校验值已复制到剪贴板。';
        setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          if (label) label.textContent = '复制';
          if (copyStatus) copyStatus.textContent = '';
        }, 2200);
      }).catch(function () {
        if (copyStatus) copyStatus.textContent = '复制失败，请手动选中上方校验值复制。';
      });
    });
  }

  /* Download feedback */
  Array.prototype.forEach.call(document.querySelectorAll('[data-download]'), function (link) {
    link.addEventListener('click', function () {
      showToast('已开始下载 Veser 6.3 Astra 安装包（约 86.6 MB）。下载完成后请核对 SHA-256。');
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-mirror]'), function (link) {
    link.addEventListener('click', function () {
      showToast('正在通过国内镜像线路下载，文件与主站完全相同，SHA-256 一致。');
    });
  });
})();
