/* ==========================================================
   script.js - Perpustakaan UIN Syarif Hidayatullah Jakarta
   Fitur: jendela layanan (modal), fokus keyboard, menu aktif
   ========================================================== */

(function () {
  'use strict';

  var tombolTerakhir = null; // tombol yang membuka modal, untuk mengembalikan fokus

  /* ---------- MODAL ---------- */

  function bukaModal(id, pemicu) {
    var modal = document.getElementById(id);
    if (!modal) return;

    tutupSemuaModal(true);
    tombolTerakhir = pemicu || null;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    var tutup = modal.querySelector('.modal-tutup');
    if (tutup) tutup.focus();
  }

  function tutupSemuaModal(tanpaFokus) {
    var adaYangTerbuka = false;

    document.querySelectorAll('.modal').forEach(function (m) {
      if (!m.hidden) adaYangTerbuka = true;
      m.hidden = true;
    });

    document.body.style.overflow = '';

    if (adaYangTerbuka && !tanpaFokus && tombolTerakhir) {
      tombolTerakhir.focus();
      tombolTerakhir = null;
    }
  }

  // Tombol pembuka: <button data-buka="idModal">
  document.querySelectorAll('[data-buka]').forEach(function (tombol) {
    tombol.addEventListener('click', function () {
      bukaModal(tombol.getAttribute('data-buka'), tombol);
    });
  });

  // Tombol penutup: elemen dengan atribut data-tutup
  document.querySelectorAll('[data-tutup]').forEach(function (el) {
    el.addEventListener('click', function () {
      tutupSemuaModal();
    });
  });

  // Klik area gelap di luar kotak modal
  document.querySelectorAll('.modal').forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) tutupSemuaModal();
    });
  });

  // Keyboard: Esc menutup, Tab dikunci di dalam modal yang terbuka
  document.addEventListener('keydown', function (e) {
    var modalAktif = document.querySelector('.modal:not([hidden])');
    if (!modalAktif) return;

    if (e.key === 'Escape') {
      tutupSemuaModal();
      return;
    }

    if (e.key === 'Tab') {
      var fokusable = modalAktif.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!fokusable.length) return;

      var pertama = fokusable[0];
      var terakhir = fokusable[fokusable.length - 1];

      if (e.shiftKey && document.activeElement === pertama) {
        e.preventDefault();
        terakhir.focus();
      } else if (!e.shiftKey && document.activeElement === terakhir) {
        e.preventDefault();
        pertama.focus();
      }
    }
  });

  /* ---------- MENU AKTIF SAAT SCROLL ---------- */

  var linkMenu = document.querySelectorAll('nav a[href^="#"]');
  var bagian = [];

  linkMenu.forEach(function (link) {
    var target = document.querySelector(link.getAttribute('href'));
    if (target) bagian.push({ link: link, el: target });
  });

  function tandaiMenuAktif() {
    var posisi = window.scrollY + 120;
    var aktif = null;

    bagian.forEach(function (b) {
      if (b.el.offsetTop <= posisi) aktif = b;
    });

    linkMenu.forEach(function (l) { l.classList.remove('aktif'); });
    if (aktif) aktif.link.classList.add('aktif');
  }

  window.addEventListener('scroll', tandaiMenuAktif, { passive: true });
  window.addEventListener('load', tandaiMenuAktif);
})();