// R-365 site: reveal-on-scroll and the latest release (version, date, size, direct download links).
(function () {
  document.documentElement.classList.add('js');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  var api = 'https://api.github.com/repos/Jeonghyeon-Ryu/r365-releases/releases/latest';
  fetch(api, { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then(function (rel) {
      var version = String(rel.tag_name || '').replace(/^v/, '');
      var setup = null, zip = null;
      (rel.assets || []).forEach(function (a) {
        if (/^R365Setup-.*\.exe$/.test(a.name)) setup = a;
        if (/portable\.zip$/.test(a.name)) zip = a;
      });
      if (setup) document.querySelectorAll('[data-download]').forEach(function (el) { el.href = setup.browser_download_url; });
      if (zip) document.querySelectorAll('[data-portable]').forEach(function (el) { el.href = zip.browser_download_url; });
      var line = document.querySelector('[data-release-line]');
      if (line && version) {
        var d = rel.published_at ? new Date(rel.published_at) : null;
        var date = d ? d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일' : '';
        var size = setup ? (setup.size / 1048576).toFixed(1) + ' MB' : '';
        line.textContent = '최신 버전 ' + version + (date ? ', ' + date : '') + (size ? '. 설치 파일 ' + size : '');
      }
    })
    .catch(function () { /* keep the links to the latest release page */ });
})();
