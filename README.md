# Bank Benih Komunitas

Prototype aplikasi web untuk PT Kreativa Inovasi: tempat warga mencatat, menukar, dan menghibahkan benih tanaman. Dibuat dengan HTML + Vanilla JavaScript (ES Modules), data disimpan in-memory (hilang saat halaman dimuat ulang).

## Cara menjalankan
ES Modules tidak bisa dibuka lewat `file://`. Gunakan static server:
- **VS Code**: pasang ekstensi *Live Server*, klik kanan `index.html` → *Open with Live Server*.
- **Terminal**: `npm start` (memakai `live-server`).

## Fitur
- Form dengan input text, select, number, date, email, radio, textarea + validasi dan pesan error per field.
- Daftar dinamis dengan Tambah, Edit, Hapus, pencarian nama, dan filter kategori.
- Simulasi async (`async/await`, `Promise`, `setTimeout`) saat memuat, menyimpan, dan menghapus data; error ditangani dengan `try...catch...finally`. Centang "Simulasikan gangguan jaringan" untuk menguji jalur error.
- Rendering memakai `createElement` + `textContent` (tanpa `innerHTML` dari input pengguna) untuk mencegah DOM-based XSS.

## Struktur
| Berkas | Peran |
|---|---|
| `src/data/state.js` | State manager (array of objects, CRUD, filter, ringkasan) |
| `src/utils/helpers.js` | Label, format tanggal, baca form, validasi |
| `src/utils/asyncSim.js` | `delay` dan `simulateRequest` (latency + kegagalan acak) |
| `src/ui/render.js` | Semua manipulasi DOM |
| `src/app.js` | Event handler yang menghubungkan semuanya |

## Konsep JavaScript yang dipakai
Arrow function, template literal, destructuring, spread operator, optional chaining, `push`, `map`, `filter`, `find`, `findIndex`, `forEach`, `reduce`.

## Rencana minggu depan
Fungsi di `simulateRequest` akan diganti pemanggilan `fetch` ke REST API backend.
