/* 부자연구소 — 공통 스크립트 (메뉴 토글, 숫자 포맷, 결과 복사) */
(function () {
  'use strict';

  /* 모바일 메뉴 */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '닫기' : '메뉴';
    });
  }

  /* 숫자 포맷 유틸 */
  function won(n) {
    n = Math.round(Number(n) || 0);
    return n.toLocaleString('ko-KR');
  }
  function wonUnit(n) {
    return won(n) + '원';
  }
  window.MN = window.MN || {};
  window.MN.won = won;
  window.MN.wonUnit = wonUnit;

  /* 입력값에 천 단위 콤마 표시 */
  window.MN.bindComma = function (input) {
    if (!input) return;
    input.addEventListener('input', function () {
      var raw = input.value.replace(/[^0-9]/g, '');
      if (raw === '') { return; }
      input.value = Number(raw).toLocaleString('ko-KR');
    });
  };
  window.MN.rawNumber = function (input) {
    if (!input) return 0;
    return Number(String(input.value).replace(/[^0-9]/g, '')) || 0;
  };

  /* 토스트 */
  var toastEl = document.createElement('div');
  toastEl.className = 'toast';
  toastEl.setAttribute('role', 'status');
  document.body.appendChild(toastEl);
  var toastTimer = null;
  window.MN.toast = function (msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-show'); }, 2200);
  };

  /* 결과 복사 */
  window.MN.copy = function (text, okMsg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); window.MN.toast(okMsg || '복사했어요'); }
      catch (e) { window.MN.toast('복사가 안 됐어요. 길게 눌러 복사해 주세요.'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text)
        .then(function () { window.MN.toast(okMsg || '복사했어요'); })
        .catch(fallback);
    } else {
      fallback();
    }
  };
})();
