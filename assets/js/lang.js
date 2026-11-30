window.RafychLang = (function () {
  var SUPPORTED = ['en', 'ru'];

  function norm(code) {
    return code ? String(code).toLowerCase().split('-')[0] : '';
  }

  function detect(fallback) {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      if (SUPPORTED.indexOf(norm(list[i])) !== -1) return norm(list[i]);
    }
    return SUPPORTED.indexOf(norm(fallback)) !== -1 ? norm(fallback) : 'en';
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatDate(val, lang) {
    if (!val) return '';
    var sep = lang === 'en' ? '/' : '.';
    var m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(String(val));
    if (m) return m[1] + sep + m[2] + sep + m[3];
    var d = new Date(val);
    if (isNaN(d.getTime())) return '';
    return pad2(d.getDate()) + sep + pad2(d.getMonth() + 1) + sep + d.getFullYear();
  }

  function apply(dict, lang) {
    document.documentElement.setAttribute('lang', lang);
    if (dict.title) document.title = dict.title;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) nodes[i].textContent = dict[key];
    }
    nodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < nodes.length; j++) {
      var pk = nodes[j].getAttribute('data-i18n-placeholder');
      if (dict[pk] !== undefined) nodes[j].setAttribute('placeholder', dict[pk]);
    }
    nodes = document.querySelectorAll('[data-date]');
    for (var k = 0; k < nodes.length; k++) {
      var formatted = formatDate(nodes[k].getAttribute('data-date'), lang);
      if (formatted) nodes[k].textContent = formatted;
    }
  }

  return { SUPPORTED_LANGS: SUPPORTED, detect: detect, apply: apply, formatDate: formatDate };
})();
