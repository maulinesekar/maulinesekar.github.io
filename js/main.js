(function () {
  'use strict';
  var WA_NUMBER = '6282335517609'; // ganti dengan nomor WhatsApp (format 62xxxxxxxxxx)

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      menu.classList.remove('open'); toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Active nav link on scroll
  var links = Array.prototype.slice.call(menu.querySelectorAll('a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function setActive() {
    var y = window.scrollY + 120, idx = 0;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) idx = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === idx); });
  }
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  // Category filter
  var select = document.getElementById('kategori');
  var cards = document.querySelectorAll('.card');
  select.addEventListener('change', function () {
    cards.forEach(function (c) {
      c.classList.toggle('hide', select.value !== 'all' && c.dataset.cat !== select.value);
    });
  });

  // Modal
  var modal = document.getElementById('modal');
  var mTitle = document.getElementById('modalTitle');
  var mText = document.getElementById('modalText');
  var mWa = document.getElementById('modalWa');
  function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }
  document.querySelectorAll('.link-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      mTitle.textContent = b.dataset.title;
      mText.textContent = b.dataset.detail;
      mWa.href = 'https://wa.me/' + WA_NUMBER + '?text=' +
        encodeURIComponent('Halo Hana Wina Art, saya tertarik dengan ' + b.dataset.title + '.');
      modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    });
  });
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  modal.querySelector('.modal-close').addEventListener('click', closeModal);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  // WhatsApp CTA
  document.getElementById('waBtn').href = 'https://wa.me/' + WA_NUMBER +
    '?text=' + encodeURIComponent('Halo Hana Wina Art, saya ingin tahu lebih lanjut tentang koleksi.');

  // Scroll reveal
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
