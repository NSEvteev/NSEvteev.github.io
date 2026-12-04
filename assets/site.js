// Появление блоков при прокрутке и запуск шкалы «За 7 секунд».
// Без скрипта страница показывает всё сразу: класс js на <html> ставит строка в <head>
// и сама снимает его, если этот файл не загрузился.
(function () {
  window.siteReady = true;

  var root = document.documentElement;
  var blocks = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var seven = document.querySelector('.seven');
  var sevenHead = document.querySelector('.seven-head');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || still) {
    blocks.forEach(function (el) { el.classList.add('in'); });
    if (seven) { seven.classList.add('run'); }
    return;
  }

  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) { return; }
      entry.target.classList.add('in');
      reveal.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  blocks.forEach(function (el) { reveal.observe(el); });

  if (seven && sevenHead) {
    var start = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) { return; }
      seven.classList.add('run');
      start.disconnect();
    }, { threshold: 0.9 });
    start.observe(sevenHead);
  }

  root.classList.add('js');
})();
