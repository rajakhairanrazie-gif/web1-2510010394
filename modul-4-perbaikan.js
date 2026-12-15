// dibantu AI: Claude, lihat LOG-AI.md no. 2
// Kunci API dan muatPeta() dihapus: kunci berbayar tidak boleh ada di front-end.

// Tanggal hari ini, format YYYY-MM-DD
function tanggalHariIni() {
  const sekarang = new Date();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
  const tanggal = String(sekarang.getDate()).padStart(2, "0");
  return `${sekarang.getFullYear()}-${bulan}-${tanggal}`;
}

// Ambil berkas JSON, lempar galat jika server menjawab selain 2xx
async function ambilJson(url) {
  const respons = await fetch(url);
  if (!respons.ok) {
    throw new Error(`HTTP ${respons.status}`);
  }
  return respons.json();
}

async function tampilkanJadwal() {
  const kotak = document.querySelector("#jadwal");
  try {
    const hasil = await ambilJson(
      `https://api.myquran.com/v2/sholat/jadwal/2113/${tanggalHariIni()}`
    );
    if (!hasil.status) {
      throw new Error("Data jadwal tidak tersedia");
    }
    const { subuh, maghrib } = hasil.data.jadwal;
    kotak.textContent = `Subuh: ${subuh} · Magrib: ${maghrib}`;
  } catch (galat) {
    console.error(galat);
    kotak.textContent = "Jadwal salat belum dapat dimuat. Periksa koneksi lalu muat ulang.";
  }
}

async function muatKajian() {
  const status = document.querySelector("#status-kajian");
  const daftar = document.querySelector("#daftar-kajian");
  try {
    const kajian = await ambilJson("data/kajian.json");
    if (kajian.length === 0) {
      status.textContent = "Belum ada jadwal kajian.";
      return;
    }
    kajian.forEach((k) => {
      const item = document.createElement("li");
      // textContent: isi data tampil sebagai teks, tidak dijalankan sebagai HTML
      item.textContent = `${k.judul} - ${k.ustadz} (${k.hari})`;
      daftar.append(item);
    });
    status.textContent = "";
  } catch (galat) {
    console.error(galat);
    status.textContent = "Jadwal kajian belum dapat dimuat. Muat ulang halaman.";
  }
}

tampilkanJadwal();
muatKajian();
