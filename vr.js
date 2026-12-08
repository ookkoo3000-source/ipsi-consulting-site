/* 방문 보고(텔레그램): 페이지 주소·유입 경로·무작위 방문자 번호만 보냅니다. 이름·연락처 같은 입력 내용은 보내지 않습니다. */
(function () {
  var EP = 'https://visit-report.ookkoo12.workers.dev/e';
  if (window.__vr || navigator.webdriver || !/^https?:$/.test(location.protocol) || /^(localhost|127\.|\[::1\])|\.github\.io$/.test(location.hostname)) return;
  window.__vr = 1;
  function send(t) {
    try {
      var v = localStorage.getItem('vr_id');
      if (!v) { v = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); localStorage.setItem('vr_id', v); }
      if (!sessionStorage.getItem('vr_l')) { sessionStorage.setItem('vr_l', location.href); sessionStorage.setItem('vr_r', document.referrer || ''); }
      var b = JSON.stringify({ t: t, p: location.pathname, l: sessionStorage.getItem('vr_l'), r: sessionStorage.getItem('vr_r'), v: v });
      if (!(navigator.sendBeacon && navigator.sendBeacon(EP, b))) fetch(EP, { method: 'POST', body: b, keepalive: true, mode: 'no-cors' }).catch(function () {});
    } catch (e) {}
  }
  var first = false;
  try { first = !sessionStorage.getItem('vr_l'); } catch (e) {}
  send('pageview');
  if (!first && /\/thanks(\.html)?\/?$/.test(location.pathname)) send('form_submit_success');
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/^tel:/i.test(h)) send('tel_click');
    else if (/^sms:/i.test(h)) send('sms_click');
    else if (/kakao\.com/i.test(h)) send('kakao_click');
  }, true);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.getAttribute) return;
    var act = (f.getAttribute('action') || '') + (f.getAttribute('data-endpoint') || '');
    if (!/formsubmit|script\.google/i.test(act) && f.id !== 'leadForm') return;
    var nx = f.querySelector('input[name="_next"]');
    if (nx && /thanks/.test(nx.value)) return;
    if (!f.checkValidity || f.checkValidity()) send('form_submit');
  }, true);
  window.addEventListener('load', function () {
    try { if (typeof window.ChannelIO === 'function') window.ChannelIO('onShowMessenger', function () { send('chat_click'); }); } catch (e) {}
  });
})();

/* 방문 통계(site-stats): 통계 화면용 스크립트를 불러옵니다. 입력 내용·이름·연락처는 보내지 않습니다. */
(function () { try { if (window.__va) return; window.__va = 1; var s = document.createElement('script'); s.async = true;
  s.src = 'https://site-stats.ookkoo12.workers.dev/v.js';
  document.head.appendChild(s); } catch (e) {} })();
