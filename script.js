/* ==========================================================
   script.js - Perpustakaan UIN Syarif Hidayatullah Jakarta
   Fitur: jendela layanan (modal), lightbox galeri,
          fokus keyboard, menu aktif saat scroll
   ========================================================== */

(function () {
  'use strict';

  var tombolTerakhir = null;   // tombol yang membuka modal, untuk mengembalikan fokus

  /* ==========================================================
     1. MODAL LAYANAN
     ========================================================== */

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