"use strict";

let semuaPublikasi = [];
let jenisAktif = "Semua";
let kategoriAktif = "Semua";
const komentar = {};
let pemicuModal = null;
let waktuNotif = null;

function tampilkanNotif(pesan, tipe) {
  clearTimeout(waktuNotif);
  $("#notif")
    .stop(true, true)
    .hide()
    .removeClass("sukses gagal")
    .addClass(tipe)
    .text(pesan)
    .fadeIn(200);
  waktuNotif = setTimeout(() => $("#notif").fadeOut(400), 3000);
}

function kelasBadge(jenis) {
  switch (jenis) {
    case "Berita":
      return "badge-berita";
    case "Artikel":
      return "badge-artikel";
    default:
      return "badge-pengumuman";
  }
}

function buatKartu(p) {
  const $kartu = $('<article class="kartu"></article>').attr("data-id", p.id);
  $('<img loading="lazy" width="960" height="540">')
    .attr({ src: p.gambar, alt: "Ilustrasi: " + p.judul })
    .appendTo($kartu);
  const $isi = $('<div class="kartu-isi"></div>').appendTo($kartu);
  const $meta = $('<div class="meta"></div>').appendTo($isi);
  $('<span class="badge"></span>')
    .addClass(kelasBadge(p.jenis))
    .text(p.jenis)
    .appendTo($meta);
  $("<span></span>")
    .text(p.kategori + " · " + formatTanggal(p.tanggal))
    .appendTo($meta);
  $("<h3></h3>").text(p.judul).appendTo($isi);
  $("<p></p>").text(p.ringkasan).appendTo($isi);
  $(
    '<button type="button" class="btn btn-baca">Baca selengkapnya</button>',
  ).appendTo($isi);
  return $kartu;
}

function renderKartu() {
  const kata = $("#inputCari").val().trim().toLowerCase();
  const cocok = semuaPublikasi
    .filter(
      (p) =>
        (jenisAktif === "Semua" || p.jenis === jenisAktif) &&
        (kategoriAktif === "Semua" || p.kategori === kategoriAktif) &&
        (p.judul + " " + p.ringkasan + " " + p.isi)
          .toLowerCase()
          .includes(kata),
    )
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  const $daftar = $("#daftarPublikasi");
  $daftar.children().remove();
  cocok.forEach((p) => $daftar.append(buatKartu(p)));
  $daftar.stop(true, true).hide().fadeIn(300);
  $("#pesanKosong").prop(
    "hidden",
    cocok.length > 0 || semuaPublikasi.length === 0,
  );
  $("#judulDaftar").text(
    jenisAktif === "Semua" ? "Publikasi Terbaru" : "Daftar " + jenisAktif,
  );
}

function renderAccordion() {
  const data = semuaPublikasi
    .filter((p) => p.jenis === "Pengumuman")
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
    .slice(0, 4);
  const $acc = $("#accordion").empty();
  data.forEach((p) => {
    const $item = $("<div></div>");
    $('<button type="button" class="acc-judul" aria-expanded="false"></button>')
      .text("▸ " + p.judul)
      .appendTo($item);
    const $isi = $('<div class="acc-isi"></div>').appendTo($item);
    $('<p class="redup"></p>').text(formatTanggal(p.tanggal)).appendTo($isi);
    $("<p></p>").text(p.ringkasan).appendTo($isi);
    $('<button type="button" class="tautan btn-detail">Lihat detail</button>')
      .attr("data-id", p.id)
      .appendTo($isi);
    $acc.append($item);
  });
}

function tampilkanLoader() {
  $("#statusAjax").html(
    '<div class="loader"><span class="spinner"></span> Memuat data...</div>',
  );
}

function tampilkanStatus(pesan, berhasil, cobaLagi) {
  const $banner = $('<div class="banner"></div>').addClass(
    berhasil ? "banner-sukses" : "banner-gagal",
  );
  $("<span></span>").text(pesan).appendTo($banner);
  if (cobaLagi) {
    $('<button type="button" class="btn btn-aksen">Coba Lagi</button>')
      .on("click", cobaLagi)
      .appendTo($banner);
  }
  $("#statusAjax").empty().append($banner);
}

function ambilData(url) {
  tampilkanLoader();
  return $.ajax({ url: url, method: "GET", dataType: "json", timeout: 10000 });
}

function muatPublikasi() {
  ambilData("data/publikasi.json")
    .done((respon) => {
      semuaPublikasi = respon.publikasi;
      renderKartu();
      renderAccordion();
      tampilkanStatus(
        semuaPublikasi.length + " publikasi berhasil dimuat.",
        true,
      );
    })
    .fail((xhr) => {
      tampilkanStatus(
        "Gagal memuat publikasi (status " +
          xhr.status +
          "). Jalankan lewat Live Server atau GitHub Pages.",
        false,
        muatPublikasi,
      );
    });
}

function renderKomentar(id) {
  const $daftar = $("#daftarKomentar").empty();
  (komentar[id] || []).forEach((teks, i) => {
    const $li = $("<li></li>").text(teks + " ");
    $('<button type="button" class="tautan hapus-komentar">hapus</button>')
      .attr("data-indeks", i)
      .appendTo($li);
    $daftar.append($li);
  });
}

function bukaModal(id, pemicu) {
  const p = semuaPublikasi.find((item) => item.id === id);
  if (!p) {
    return;
  }
  pemicuModal = pemicu;
  $("#modal").data("id", id);
  $("#modalGambar").attr({ src: p.gambar, alt: "Ilustrasi: " + p.judul });
  $("#modalBadge")
    .attr("class", "badge " + kelasBadge(p.jenis))
    .text(p.jenis);
  $("#modalInfo").text(p.kategori + " · " + formatTanggal(p.tanggal));
  $("#modalJudul").text(p.judul);
  $("#modalPenulis").text("Oleh: " + p.penulis);
  const $teks = $("#modalTeks").empty();
  p.isi
    .split("\n\n")
    .forEach((alinea) => $teks.append($("<p></p>").text(alinea)));
  $("#inputKomentar").val("");
  renderKomentar(id);
  $("body").addClass("modal-terbuka");
  $("#modal").prop("hidden", false).hide().fadeIn(200);
  $(".modal-kotak").scrollTop(0);
  $("#tutupModal").trigger("focus");
}

function tutupModal() {
  $("#modal").fadeOut(200, function () {
    $(this).prop("hidden", true);
    $("body").removeClass("modal-terbuka");
    if (pemicuModal) {
      $(pemicuModal).trigger("focus");
    }
  });
}

function pilihJenis(jenis) {
  jenisAktif = jenis;
  $(".chip-jenis")
    .removeClass("aktif")
    .attr("aria-pressed", "false")
    .filter('[data-jenis="' + jenis + '"]')
    .addClass("aktif")
    .attr("aria-pressed", "true");
  renderKartu();
}

$(function () {
  $("#tombolMenu").click(function () {
    const buka = $(this).attr("aria-expanded") !== "true";
    $(this).attr("aria-expanded", String(buka));
    $("#menu").stop(true, true).slideToggle(200);
  });
  $(".nav-link").click(function () {
    $(".nav-link").removeClass("aktif");
    $(this).addClass("aktif");
    const jenis = $(this).data("jenis");
    const href = $(this).attr("href");
    if (jenis) {
      pilihJenis(jenis);
    } else if (href === "#beranda") {
      pilihJenis("Semua");
    }
    if ($("#tombolMenu").is(":visible")) {
      $("#menu").slideUp(200);
      $("#tombolMenu").attr("aria-expanded", "false");
    }
  });
  $(".chip-jenis").click(function () {
    pilihJenis($(this).data("jenis"));
  });
  $(".chip-kategori").click(function () {
    kategoriAktif = $(this).data("kategori");
    $(".chip-kategori").removeClass("aktif").attr("aria-pressed", "false");
    $(this).addClass("aktif").attr("aria-pressed", "true");
    renderKartu();
  });
  $("#inputCari").on("keyup search", renderKartu);
  $("#formCari").on("submit", function (e) {
    e.preventDefault();
    renderKartu();
    document.getElementById("publikasi").scrollIntoView();
  });
  $("#inputCari")
    .focus(function () {
      $("#formCari").css("transform", "scale(1.01)");
    })
    .blur(function () {
      $("#formCari").css("transform", "none");
    });
  $("#daftarPublikasi")
    .on("mouseenter", ".kartu", function () {
      $(this).addClass("sorot");
    })
    .on("mouseleave", ".kartu", function () {
      $(this).removeClass("sorot");
    })
    .on("click", ".kartu", function () {
      bukaModal(Number($(this).attr("data-id")), $(this).find(".btn-baca")[0]);
    });

  $("#accordion")
    .on("click", ".acc-judul", function () {
      const buka = $(this).attr("aria-expanded") !== "true";
      $(this)
        .attr("aria-expanded", String(buka))
        .next(".acc-isi")
        .stop(true, true)
        .slideToggle(200);
    })
    .on("click", ".btn-detail", function () {
      bukaModal(Number($(this).attr("data-id")), this);
    });

  $("#tbodyKiriman").on("click", ".btn-hapus", function () {
    const id = Number($(this).attr("data-id"));
    if (window.confirm("Hapus kiriman ini?")) {
      $(this)
        .closest("tr")
        .fadeOut(250, function () {
          $(this).remove();
          hapusKiriman(id);
          tampilkanNotif("Kiriman berhasil dihapus.", "sukses");
        });
    }
  });
  $("#tutupModal").click(tutupModal);
  $("#modal").click(function (e) {
    if (e.target === this) {
      tutupModal();
    }
  });
  document.addEventListener("keydown", (e) => {
    if ($("#modal").prop("hidden")) {
      return;
    }
    if (e.key === "Escape") {
      tutupModal();
    }
    if (e.key === "Tab") {
      const $fokus = $("#modal").find("button, input");
      const awal = $fokus.first()[0];
      const akhir = $fokus.last()[0];
      if (e.shiftKey && document.activeElement === awal) {
        e.preventDefault();
        akhir.focus();
      } else if (!e.shiftKey && document.activeElement === akhir) {
        e.preventDefault();
        awal.focus();
      }
    }
  });
  $("#formKomentar").on("submit", function (e) {
    e.preventDefault();
    const teks = $("#inputKomentar").val().trim();
    if (teks === "") {
      tampilkanNotif("Komentar masih kosong.", "gagal");
      return;
    }
    const id = $("#modal").data("id");
    komentar[id] = komentar[id] || [];
    komentar[id].push(teks);
    renderKomentar(id);
    $("#inputKomentar").val("");
  });
  $("#daftarKomentar").on("click", ".hapus-komentar", function () {
    const id = $("#modal").data("id");
    komentar[id].splice(Number($(this).attr("data-indeks")), 1);
    renderKomentar(id);
  });

  muatPublikasi();
});
