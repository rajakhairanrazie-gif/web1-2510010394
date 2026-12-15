# Temuan Bedah Kode AI Modul 3
Nomor baris mengacu pada file asli.

| No | Baris | Masalah | Perbaikan |
|----|-------|---------|-----------|
| 1 | 26 | `i <= produk.length` melewati batas array | `filter()` |
| 2 | 27 | Pencarian membedakan huruf besar/kecil | `toLowerCase()` |
| 3 | 37-39 | Validasi tidak menghentikan proses | `return` |
| 4 | 31, 40 | `innerHTML` untuk masukan pengguna (XSS) | `textContent` |
| 5 | 21-36 | Memakai `var` | `const` |
| 6 | 27, 37 | Memakai `!=` dan `==` | `===` dan `includes()` |
| 7 | 17, 23 | `onclick` dan `onkeyup` | `addEventListener` |
| 8 | 11-16 | Input tanpa `label` | Ditambah `label` |
| 9 | 38 | Pesan memakai `alert` | Pesan di halaman |
| 10 | 27-31 | Tidak ada pesan jika hasil kosong | "Produk tidak ditemukan." |
| 11 | 40-41 | Kolom tidak dikosongkan setelah kirim | `form.reset()` |
