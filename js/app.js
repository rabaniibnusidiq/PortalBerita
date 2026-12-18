"use strict";
const KUNCI_SIMPAN = "portalKampus_kiriman";
const BATAS_HASIL = 5;
const MIN_ISI = 30;
const REGEX_NAMA = /^[A-Za-z.\s]+$/;
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const REGEX_TELEPON = /^(\+628|628|08)[0-9]+$/;

let daftarKiriman = [];

function validasiNama(nilai) {
  if (nilai === "") {
    return "Nama lengkap wajib diisi.";
  }
  if (nilai.length < 3) {
    return "Nama minimal 3 karakter.";
  }
  if (!REGEX_NAMA.test(nilai)) {
    return "Nama hanya boleh berisi huruf, spasi, dan titik.";
  }
  return "";
}

function validasiEmail(nilai) {
  if (nilai === "") {
    return "Email wajib diisi.";
  }
  if (!REGEX_EMAIL.test(nilai)) {
    return "Email tidak valid, contoh: nama@domain.com";
  }
  return "";
}

function validasiTelepon(nilai) {
  if (nilai === "") {
    return "Nomor telepon wajib diisi.";
  }
  if (!REGEX_TELEPON.test(nilai)) {
    return "Gunakan angka saja dengan awalan 08, 628, atau +628.";
  }
  const jumlahDigit = nilai.replace("+", "").length;
  if (jumlahDigit < 10 || jumlahDigit > 13) {
    return "Nomor telepon harus 10–13 digit.";
  }
  return "";
}

function validasiPilihan(nilai, label) {
  return nilai === "" ? label + " wajib dipilih." : "";
}

function validasiJudul(nilai) {
  if (nilai === "") {
    return "Judul wajib diisi.";
  }
  if (nilai.length < 10 || nilai.length > 100) {
    return "Judul harus 10–100 karakter (sekarang " + nilai.length + ").";
  }
  return "";
}

function validasiIsi(nilai) {
  if (nilai === "") {
    return "Isi ringkas wajib diisi.";
  }
  if (nilai.length < MIN_ISI) {
    return (
      "Isi minimal " +
      MIN_ISI +
      " karakter (kurang " +
      (MIN_ISI - nilai.length) +
      ")."
    );
  }
  return "";
}

function validasiTanggal(nilai) {
  return nilai === "" ? "Tanggal wajib diisi dengan lengkap." : "";
}
const aturan = {
  nama: validasiNama,
  email: validasiEmail,
  telepon: validasiTelepon,
  jenis: (v) => validasiPilihan(v, "Jenis publikasi"),
  kategori: (v) => validasiPilihan(v, "Kategori"),
  tanggal: validasiTanggal,
  judul: validasiJudul,
  isi: validasiIsi,
};

function periksaKolom(id) {
  const input = document.getElementById(id);
  const pesan = aturan[id](input.value.trim());
  document.getElementById("err-" + id).textContent = pesan;
  input.classList.toggle("salah", pesan !== "");
  input.classList.toggle("benar", pesan === "");
  input.setAttribute("aria-invalid", String(pesan !== ""));
  return pesan === "";
}

function perbaruiPenghitung() {
  const panjang = document.getElementById("isi").value.trim().length;
  const penghitung = document.getElementById("hitung-isi");
  penghitung.textContent = panjang + "/" + MIN_ISI + " min";
  penghitung.style.color =
    panjang >= MIN_ISI ? "var(--success-dark)" : "var(--muted)";
}

function muatData() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI_SIMPAN));
    daftarKiriman = Array.isArray(data)
      ? data.filter((d) => d && typeof d === "object")
      : [];
  } catch (galat) {
    daftarKiriman = [];
  }
}

function simpanData() {
  try {
    localStorage.setItem(KUNCI_SIMPAN, JSON.stringify(daftarKiriman));
    return true;
  } catch (galat) {
    return false;
  }
}

function tambahKiriman(data) {
  daftarKiriman.push(data);
  const tersimpan = simpanData();
  renderTabel();
  return tersimpan;
}

function hapusKiriman(id) {
  daftarKiriman = daftarKiriman.filter((item) => item.id !== id);
  simpanData();
  renderTabel();
}

function saringKiriman(kata, jenis) {
  const hasil = [];
  for (let i = 0; i < daftarKiriman.length; i++) {
    const item = daftarKiriman[i];
    if (jenis !== "Semua" && item.jenis !== jenis) {
      continue;
    }
    const teks = (item.judul + " " + item.nama).toLowerCase();
    if (kata !== "" && !teks.includes(kata)) {
      continue;
    }
    hasil.push(item);
    if (kata !== "" && hasil.length === BATAS_HASIL) {
      break;
    }
  }
  return hasil;
}

function buatSel(teks) {
  const sel = document.createElement("td");
  sel.textContent = teks;
  return sel;
}

function formatTanggal(iso) {
  const tanggal = new Date(iso + "T00:00:00");
  if (isNaN(tanggal.getTime())) {
    return "-";
  }
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function renderTabel() {
  const tbody = document.getElementById("tbodyKiriman");
  const kata = document
    .getElementById("cariKiriman")
    .value.trim()
    .toLowerCase();
  const jenis = document.getElementById("filterKiriman").value;
  const data = saringKiriman(kata, jenis);
  tbody.textContent = "";

  if (data.length === 0) {
    const baris = document.createElement("tr");
    const sel = buatSel(
      daftarKiriman.length === 0
        ? "Belum ada kiriman. Isi formulir di atas untuk menambahkan."
        : "Tidak ada kiriman yang cocok.",
    );
    sel.setAttribute("colspan", "7");
    sel.style.textAlign = "center";
    baris.appendChild(sel);
    tbody.appendChild(baris);
  }

  data.forEach((item, indeks) => {
    const baris = document.createElement("tr");
    [
      indeks + 1,
      formatTanggal(item.tanggal),
      item.jenis,
      item.kategori,
      item.judul,
      item.nama,
    ].forEach((nilai) => baris.appendChild(buatSel(nilai)));

    const tombol = document.createElement("button");
    tombol.setAttribute("type", "button");
    tombol.setAttribute("data-id", item.id);
    tombol.setAttribute("aria-label", "Hapus kiriman " + item.judul);
    tombol.className = "btn btn-hapus";
    tombol.textContent = "Hapus";
    const aksi = document.createElement("td");
    aksi.appendChild(tombol);
    baris.appendChild(aksi);
    tbody.appendChild(baris);
  });

  document.getElementById("hapusSemua").disabled = daftarKiriman.length === 0;
  renderStatistik();
}

function renderStatistik() {
  let berita = 0;
  let artikel = 0;
  let pengumuman = 0;
  for (const item of daftarKiriman) {
    switch (item.jenis) {
      case "Berita":
        berita++;
        break;
      case "Artikel":
        artikel++;
        break;
      case "Pengumuman":
        pengumuman++;
        break;
    }
  }
  const total = berita + artikel + pengumuman;
  document.getElementById("statistik").textContent =
    total === 0
      ? "Total kiriman: 0"
      : "Total kiriman: " +
        total +
        " · Berita: " +
        berita +
        " · Artikel: " +
        artikel +
        " · Pengumuman: " +
        pengumuman;
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formKirim");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let kolomSalah = null;
    for (const id in aturan) {
      if (!periksaKolom(id) && kolomSalah === null) {
        kolomSalah = id;
      }
    }
    if (kolomSalah !== null) {
      document.getElementById(kolomSalah).focus();
      tampilkanNotif("Periksa kembali kolom yang ditandai merah.", "gagal");
      return;
    }

    const data = { id: Date.now() };
    [
      "nama",
      "email",
      "telepon",
      "jenis",
      "kategori",
      "judul",
      "isi",
      "tanggal",
      "keterangan",
    ].forEach((id) => {
      data[id] = document.getElementById(id).value.trim();
    });
    data.waktuKirim = new Date().toISOString();
    document.getElementById("cariKiriman").value = "";
    document.getElementById("filterKiriman").value = "Semua";

    const tersimpan = tambahKiriman(data);
    form.reset();
    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.classList.remove("benar", "salah");
      el.removeAttribute("aria-invalid");
    });
    perbaruiPenghitung();
    tampilkanNotif(
      tersimpan
        ? "Publikasi berhasil dikirim!"
        : "Terkirim, tetapi browser tidak dapat menyimpan data.",
      tersimpan ? "sukses" : "gagal",
    );
  });
  Object.keys(aturan).forEach((id) => {
    const input = document.getElementById(id);
    input.addEventListener("blur", () => periksaKolom(id));
    input.addEventListener("input", () => {
      if (input.classList.contains("salah")) {
        periksaKolom(id);
      }
    });
    input.addEventListener("change", () => periksaKolom(id));
  });

  document.getElementById("isi").addEventListener("input", perbaruiPenghitung);
  document.getElementById("cariKiriman").addEventListener("input", renderTabel);
  document
    .getElementById("filterKiriman")
    .addEventListener("change", renderTabel);

  document.getElementById("hapusSemua").addEventListener("click", () => {
    if (daftarKiriman.length > 0 && window.confirm("Hapus semua kiriman?")) {
      daftarKiriman = [];
      simpanData();
      renderTabel();
      tampilkanNotif("Semua kiriman dihapus.", "sukses");
    }
  });

  muatData();
  renderTabel();
});
