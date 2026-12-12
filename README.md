# MARVEL (marvel.scientaz.id)

Situs tiga bahasa (Indonesia, Inggris, Arab) untuk artikel penelitian pemantauan debit mata air secara real-time dengan LoRa, panel surya, dan ESP32 di KMI Pondok Modern Tazakka (sebelumnya "Spring Monitor Tazakka"). Berisi Beranda, Artikel (16 halaman + PDF), Tim Peneliti, Institusi, Galeri, Testimoni, dan Dashboard.

Situs statis (HTML, CSS, JavaScript) tanpa proses build. Dipublikasikan dengan GitHub Pages (branch `main`, folder root) di domain `marvel.scientaz.id` (lihat `CNAME`).

## Backend (Supabase)

Proyek Supabase: **Website science** (`rxfmwgubbmwlyxeefbdk`). Skema ada di `supabase/marvel.sql`. Situs memanggil REST API Supabase langsung dari `testi.js` memakai kunci *publishable* (publik, aman di browser). Jangan pernah memasukkan service_role / secret key ke repo ini.

| Tabel | Isi | Aturan akses publik |
|---|---|---|
| `marvel_testimoni` | Testimoni pengunjung (teks) | Kirim: boleh (status otomatis `menunggu`). Baca: hanya yang `disetujui`. Ubah/hapus: tidak. Maks. 20 kiriman per 10 menit. |

Kolom `peran`: 0 Pengunjung, 1 Santri, 2 Wali santri, 3 Guru / ustadz, 4 Alumni, 5 Tamu / juri.

Testimoni video dari versi lama (yang memakai penyimpanan artifact Claude) tidak dibawa; testimoni sekarang berupa teks.

### Moderasi

Supabase -> Table Editor -> `marvel_testimoni` -> ubah kolom `status` dari `menunggu` ke `disetujui` (atau `ditolak`).

## Mencoba di komputer

Jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.
