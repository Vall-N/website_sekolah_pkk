# Website SMKN 2 Mojokerto

Website statis sekolah yang berisi profil, kompetensi keahlian, berita, lokasi, dan halaman kontak.

## Struktur folder

```text
/
├── index.html
├── kontak.html
├── style.css
├── script.js
├── admin.css
├── admin.js
├── assets/
│   └── images/
├── berita/
├── dropdowninformasi/
├── dropdownjurusan/
└── dropdownprofilsekolah/
```

## Menjalankan secara lokal

```bash
python -m http.server 4173
```

Buka `http://localhost:4173`.

## Upload ke GitHub Pages

1. Buat repository baru di GitHub.
2. Upload seluruh isi folder repository ini ke branch `main`.
3. Buka **Settings > Pages**.
4. Pilih **Deploy from a branch**, branch `main`, dan folder `/ (root)`.
5. Buka URL GitHub Pages yang diberikan.

Fitur login admin saat ini menggunakan `localStorage` browser dan cocok untuk demo. Untuk penggunaan sekolah secara produksi, gunakan backend serta autentikasi server.
