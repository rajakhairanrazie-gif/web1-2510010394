# Temuan Bedah Kode AI Modul 4
Nomor baris mengacu pada `modul-4-masjid.js` asli.

| No | Baris | Masalah | Perbaikan |
|----|-------|---------|-----------|
| 1 | 4, 28 | Kunci API berbayar tertulis di front-end | Dihapus |
| 2 | 8 | Memakai `http://` | Ganti `https://` |
| 3 | 8 | Tanggal ditulis tetap | Tanggal dihitung otomatis |
| 4 | 14 | Data dipakai sebelum fetch selesai | `async`/`await` |
| 5 | 20 | `res.json()` tanpa `await` | Ditunggu dengan `await` |
| 6 | 8, 19, 28 | Tidak memeriksa `respons.ok` | Diperiksa |
| 7 | 6-31 | Tidak ada penanganan galat dan pesan memuat/gagal | `try/catch` dan pesan status |
| 8 | 14, 22 | `innerHTML` untuk data luar (XSS) | `textContent` |
| 9 | 36 | Memanggil API tiap 1 detik | `setInterval` dihapus |

## Jika kunci asli telanjur masuk GitHub publik
1. Cabut (revoke) kunci di dasbor penyedia dan buat kunci baru.
2. Simpan kunci baru di server, bukan di kode front-end.
3. Hapus dari kode dan riwayat commit, lalu periksa apakah kunci sempat disalahgunakan.
