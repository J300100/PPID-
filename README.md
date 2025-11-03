# Website PPID Kantor Wilayah Kementerian Agama Provinsi Aceh

Website resmi Pejabat Pengelola Informasi dan Dokumentasi (PPID) Kanwil Kemenag Aceh yang dibangun sesuai dengan standar Keterbukaan Informasi Publik (KIP) berdasarkan UU No. 14 Tahun 2008, Perki No. 1 Tahun 2021, dan pedoman Pemeringkatan Badan Publik Tahun 2025.

## 📋 Fitur Utama

### 1. **Halaman Beranda**
- Hero banner dengan tagline PPID
- Statistik layanan informasi
- Berita terkini
- Fitur layanan unggulan

### 2. **Profil PPID**
- Visi & Misi
- Struktur Organisasi
- Tugas dan Fungsi
- Dasar Hukum Pembentukan
- Daftar Petugas Layanan

### 3. **Informasi Publik** (Sistem Tab)
- **Informasi Berkala**: Informasi yang wajib diumumkan secara berkala
- **Informasi Serta Merta**: Informasi penting yang harus segera diumumkan
- **Informasi Setiap Saat**: Informasi yang tersedia dan dapat diakses kapan saja

### 4. **Regulasi**
- Daftar peraturan perundangan terkait KIP
- Penjelasan detail setiap regulasi
- Download dokumen regulasi

### 5. **Layanan Informasi Publik**
- Formulir permohonan informasi online
- Alur layanan permohonan
- Ketentuan dan biaya layanan
- Prosedur pengajuan keberatan

### 6. **Kontak**
- Informasi kontak lengkap
- Google Maps lokasi kantor
- Formulir saran dan masukan
- Link media sosial
- FAQ

### 7. **Penilaian PPID**
- Indikator penilaian KIP
- Subindikator per aspek
- Capaian dan target
- Laporan layanan informasi

## 🗂️ Struktur Folder

```
ppid-kemenag-aceh/
├── server.js                 # Server Express.js
├── package.json              # Dependencies
├── README.md                 # Dokumentasi
├── public/                   # Frontend files
│   ├── index.html           # Halaman beranda
│   ├── profil.html          # Halaman profil
│   ├── informasi.html       # Halaman informasi publik
│   ├── regulasi.html        # Halaman regulasi
│   ├── layanan.html         # Halaman layanan
│   ├── kontak.html          # Halaman kontak
│   ├── penilaian.html       # Halaman penilaian
│   ├── style.css            # Stylesheet
│   └── script.js            # JavaScript frontend
├── routes/                   # Route handlers (opsional)
│   ├── berita.js
│   └── permohonan.js
└── data/                     # Data JSON
    ├── berita.json
    ├── regulasi.json
    ├── informasi-berkala.json
    ├── informasi-serta-merta.json
    ├── informasi-setiap-saat.json
    └── indikator-penilaian.json
```

## 🚀 Instalasi dan Penggunaan

### Prasyarat
- Node.js versi 14 atau lebih baru
- npm (Node Package Manager)

### Langkah Instalasi

1. **Ekstrak atau clone project ini**
```bash
cd ppid-kemenag-aceh
```

2. **Install dependencies**
```bash
npm install
```

3. **Jalankan server**
```bash
npm start
```

atau untuk development dengan auto-reload:
```bash
npm run dev
```

4. **Akses website**
Buka browser dan akses:
```
http://localhost:3000
```

## 🎨 Identitas Visual

- **Warna Utama**: 
  - Hijau: `#1E7B36`
  - Putih: `#FFFFFF`
  - Emas: `#C9A227`
- **Font**: Poppins (Google Fonts)
- **Desain**: Modern, responsif, dan formal

## 📡 API Endpoints

Server menyediakan endpoint berikut:

- `GET /api/berita` - Mengambil data berita
- `GET /api/regulasi` - Mengambil data regulasi
- `GET /api/informasi/berkala` - Informasi berkala
- `GET /api/informasi/serta-merta` - Informasi serta merta
- `GET /api/informasi/setiap-saat` - Informasi setiap saat
- `GET /api/penilaian` - Indikator penilaian
- `POST /api/permohonan` - Submit permohonan informasi
- `POST /api/saran` - Submit saran/masukan

## 📝 Customisasi

### Mengubah Data

Edit file JSON di folder `data/`:
- `berita.json` - Berita terkini
- `regulasi.json` - Daftar regulasi
- `informasi-berkala.json` - Data informasi berkala
- `informasi-serta-merta.json` - Data informasi serta merta
- `informasi-setiap-saat.json` - Data informasi setiap saat
- `indikator-penilaian.json` - Indikator penilaian KIP

### Mengubah Konten Halaman

Edit file HTML di folder `public/`:
- `index.html` - Beranda
- `profil.html` - Profil PPID
- `informasi.html` - Informasi Publik
- `regulasi.html` - Regulasi
- `layanan.html` - Layanan
- `kontak.html` - Kontak
- `penilaian.html` - Penilaian

### Mengubah Styling

Edit file `public/style.css` untuk mengubah tampilan visual.

### Mengubah Fungsi JavaScript

Edit file `public/script.js` untuk mengubah behavior frontend.

## 🔒 Keamanan

- Formulir menggunakan validasi client-side dan server-side
- Data sensitif tidak disimpan di browser
- HTTPS direkomendasikan untuk production

## 📱 Responsif

Website dirancang responsif untuk:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎯 Standar Keterbukaan Informasi Publik

Website ini memenuhi indikator penilaian:

1. **Pengelolaan Informasi dan Dokumentasi (25%)**
   - ✅ SK Penetapan PPID
   - ✅ Struktur Organisasi
   - ✅ SOP dan Alur Layanan

2. **Penyediaan dan Pelayanan Informasi (40%)**
   - ✅ Informasi Berkala, Serta Merta, Setiap Saat
   - ✅ Layanan Permohonan Online
   - ✅ Mekanisme Keberatan

3. **Inovasi dan Digitalisasi (20%)**
   - ✅ Website Responsif
   - ✅ Download Langsung
   - ✅ Database Digital

4. **Komitmen dan Penguatan (15%)**
   - ✅ Laporan Tahunan
   - ✅ Evaluasi Berkala


© 2025 PPID Kanwil Kemenag Aceh. Hak Cipta Dilindungi.

## 🔧 Troubleshooting

### Port sudah digunakan
Jika port 3000 sudah digunakan, edit `server.js` dan ubah PORT:
```javascript
const PORT = 3001; // Ganti dengan port yang tersedia
```

### Data tidak muncul
Pastikan semua file JSON di folder `data/` sudah ada dan formatnya benar.

### CSS tidak terbaca
Pastikan file `style.css` berada di folder `public/` dan path-nya benar di HTML.

## 🚀 Deployment

Untuk production:

1. Gunakan process manager seperti PM2
2. Setup HTTPS dengan SSL certificate
3. Gunakan reverse proxy (Nginx/Apache)
4. Setup database untuk data dinamis (opsional)
5. Implementasi backup otomatis

## 📈 Pengembangan Lanjutan

Fitur yang dapat ditambahkan:
- Database MySQL/PostgreSQL 
- Sistem autentikasi admin 
- Dashboard admin untuk manage konten 
- Notifikasi email otomatis 
- Integrasi WhatsApp API
- Analytics dan reporting
- Sistem tracking permohonan

---
