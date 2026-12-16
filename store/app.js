/* صندوق store — tiny vanilla JS: menu, filters, search, lightbox, pay tabs. */
(function () {
  'use strict';

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- category filter + search ---------- */
  var grid = document.getElementById('grid');
  if (grid) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.card[data-cat]'));
    var bands = Array.prototype.slice.call(document.querySelectorAll('.grid-band'));
    var chips = Array.prototype.slice.call(document.querySelectorAll('#chips .chip'));
    var input = document.getElementById('q');
    var empty = document.getElementById('empty');
    var count = document.getElementById('count');
    var cat = 'all';
    var promo = document.getElementById('promo');

    function apply() {
      var term = (input ? input.value : '').trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var okCat = cat === 'all' || card.getAttribute('data-cat') === cat;
        var hay = (card.getAttribute('data-name') || '') + ' ' + card.textContent.toLowerCase();
        var okTerm = !term || hay.indexOf(term) !== -1;
        var show = okCat && okTerm;
        card.style.display = show ? '' : 'none';
        if (show) shown++;
      });
      bands.forEach(function (band) {
        var key = band.getAttribute('data-band');
        var any = cards.some(function (c) {
          return c.getAttribute('data-band') === key && c.style.display !== 'none';
        });
        band.style.display = any ? '' : 'none';
      });
      if (promo) promo.style.display = (cat === 'all' && !term) ? '' : 'none';
      if (empty) empty.classList.toggle('is-on', shown === 0);
      if (count) {
        var word = 'برنامج';
        if (shown === 1) word = 'برنامج واحد';
        else if (shown >= 2 && shown <= 10) word = 'برامج';
        count.textContent = shown === 1 ? word : shown + ' ' + word;
      }
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('is-on'); });
        chip.classList.add('is-on');
        cat = chip.getAttribute('data-cat');
        apply();
      });
    });

    if (input) input.addEventListener('input', apply);
    apply();
  }

  /* ---------- screenshot lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    var lbImg = lightbox.querySelector('img');
    document.querySelectorAll('.shot').forEach(function (shot) {
      shot.addEventListener('click', function () {
        var src = shot.getAttribute('data-full');
        if (!src) return;
        lbImg.src = src;
        lightbox.classList.add('is-on');
      });
    });
    lightbox.addEventListener('click', function () {
      lightbox.classList.remove('is-on');
      lbImg.removeAttribute('src');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') lightbox.classList.remove('is-on');
    });
  }

  /* ---------- payment tabs ---------- */
  var tabs = document.getElementById('tabs');
  if (tabs) {
    var buttons = Array.prototype.slice.call(tabs.querySelectorAll('.tab'));
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('is-on'); });
        btn.classList.add('is-on');
        var id = btn.getAttribute('data-tab');
        document.querySelectorAll('.panel').forEach(function (p) {
          p.classList.toggle('is-on', p.id === 'panel-' + id);
        });
      });
    });
  }

})();

/* video: مفيش أي تحميل للفيديو غير لما المستخدم يدوس */
document.querySelectorAll('.video-frame').forEach(function (frame) {
  var play = frame.querySelector('.video-play');
  if (!play) return;
  frame.addEventListener('click', function () {
    var v = document.createElement('video');
    v.src = frame.dataset.src;
    if (frame.dataset.poster) v.poster = frame.dataset.poster;
    v.controls = true;
    v.playsInline = true;
    v.autoplay = true;
    frame.innerHTML = '';
    frame.appendChild(v);
    frame.classList.add('is-playing');
  });
});

/* ---------- عدّاد البرامج: بيتحسب من الكروت الفعلية، مش رقم مكتوب ---------- */
(function () {
  var n = document.querySelectorAll('.card[data-cat]').length;
  if (!n) return;
  document.querySelectorAll('[data-progcount]').forEach(function (el) {
    el.textContent = String(n);
  });
})();

/* ---------- لينك الزيب الكبير: مكان واحد بس ---------- */
var SANDOUQ_ZIP = 'https://drive.google.com/uc?export=download&id=1qHa5_yVbfU6eAY8Z2AvjJ1QVtvQyJ9Et';
(function () {
  document.querySelectorAll('[data-zip]').forEach(function (a) {
    a.setAttribute('href', SANDOUQ_ZIP);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
  });
})();
