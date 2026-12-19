(function () {
  var p = new URLSearchParams(location.search).get('p') || 'index';
  if (!/^[a-z]+$/.test(p)) p = 'index';
  function fallback() {
    return fetch('default.html').then(function (r) { return r.text(); });
  }
  var path = p === 'index' ? 'default.html' : 'www/html/' + p + '.html';
  fetch(path)
    .then(function (r) { if (!r.ok) throw 0; return r.text(); })
    .catch(fallback)
    .then(function (html) {
      document.getElementById('content').innerHTML = html;
    });
})();
