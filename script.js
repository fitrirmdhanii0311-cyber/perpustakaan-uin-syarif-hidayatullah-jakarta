/* ==========================================================
   script.js - Perpustakaan UIN Syarif Hidayatullah Jakarta
   Fitur: gambar pengganti, jendela layanan (modal),
          lightbox galeri, menu aktif saat scroll
   ========================================================== */

(function () {
  'use strict';

  var tombolTerakhir = null;

  /* ==========================================================
     0. GAMBAR PENGGANTI (jika file foto belum ada / gagal dimuat)
     ========================================================== */

  function buatPengganti(teks) {
    var aman = String(teks).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#dfeae4"/><stop offset="1" stop-color="#c3d7cc"/>' +
      '</linearGradient></defs>' +
      '<rect width="800" height="600" fill="url(#g)"/>' +
      '<text x="400" y="290" font-size="90" text-anchor="middle"></text>' +
      '<text x="400" y="370" font-family="Segoe UI, Arial, sans-serif" font-size="36" ' +
      'font-weight="600" text-anchor="middle" fill="#2b4a3f">' + aman + '</text>' +
      '<text x="400" y="415" font-family="Segoe UI, Arial, sans-serif" font-size="22" ' +
      'text-anchor="middle" fill="#5f7a6d">Foto belum tersedia</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function pasangPengganti(img) {
    if (img.getAttribute('data-pengganti') === '1') return;
    img.setAttribute('data-pengganti', '1');
    img.src = buatPengganti(img.getAttribute('data-nama') || img.alt || 'Foto');
  }

  document.querySelectorAll('img[data-nama]').forEach(function (img) {
    img.addEventListener('error', function () { pasangPengganti(img); });
    // Jika gambar sudah gagal dimuat sebelum script berjalan
    if (img.complete && img.naturalWidth === 0) pasangPengganti(img);
  });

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

  document.querySelectorAll('[data-buka]').forEach(function (tombol) {
    tombol.addEventListener('click', function () {
      bukaModal(tombol.getAttribute('data-buka'), tombol);
    });
  });

  document.querySelectorAll('.modal [data-tutup]').forEach(function (el) {
    el.addEventListener('click', function () {
      tutupSemuaModal();
    });
  });

  document.querySelectorAll('.modal').forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) tutupSemuaModal();
    });
  });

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

  /* ==========================================================
     2. LIGHTBOX GALERI
     ========================================================== */

  var lightbox = document.getElementById('lightbox');
  var lbGambar = document.getElementById('lightboxGambar');
  var lbKet = document.getElementById('lightboxKet');

  function tutupLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lbGambar.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.galeri img').forEach(function (img) {
    img.addEventListener('click', function () {
      lbGambar.src = img.src;
      lbGambar.alt = img.alt;
      var ket = img.parentElement.querySelector('figcaption');
      lbKet.textContent = ket ? ket.textContent : '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) tutupLightbox();
    });
    document.getElementById('lightboxTutup').addEventListener('click', tutupLightbox);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) tutupLightbox();
    });
  }

  /* ==========================================================
     3. MENU AKTIF SAAT SCROLL
     ========================================================== */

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