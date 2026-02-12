# Sistem Manajemen Fasilitas Kampus Cerdas

Sistem manajemen fasilitas berbasis web yang komprehensif untuk lingkungan kampus, memungkinkan mahasiswa dan staf untuk melaporkan masalah fasilitas dan melacak status penyelesaiannya secara real-time.

## Fitur

### Untuk Mahasiswa & Dosen
- **Laporkan Masalah Fasilitas** - Kirim laporan detail dengan foto untuk masalah listrik, pipa, mebel, AC, dan masalah fasilitas lainnya
- **Lacak Status Laporan** - Pantau perkembangan laporan yang dikirim (Dilaporkan → Sedang Diproses → Selesai)
- **Lihat Bukti Penyelesaian** - Lihat bukti foto saat staf fasilitas menyelesaikan perbaikan
- **Riwayat Laporan** - Akses riwayat lengkap semua laporan yang dikirim

### Untuk Staf Fasilitas
- **Dashboard Ringkasan** - Statistik real-time dan grafik yang menampilkan tren laporan
- **Manajemen Laporan** - Lihat semua laporan fasilitas dengan pencarian dan filter lanjutan
- **Update Status** - Ubah status laporan dan unggah foto bukti penyelesaian
- **Tampilan Detail Laporan** - Akses informasi lengkap tentang setiap laporan
- **Grafik Analitik** - Grafik interaktif menampilkan tren laporan mingguan, bulanan, dan tahunan

### Fitur Umum
- **Autentikasi Pengguna** - Login dan registrasi aman berbasis JWT
- **Akses Berbasis Role** - Interface berbeda untuk Mahasiswa, Dosen, dan Staf Fasilitas
- **Mode Gelap** - Dukungan penuh tema gelap/terang
- **Desain Responsif** - Bekerja mulus di desktop dan perangkat mobile
- **Update Real-time** - Update status dan notifikasi instan
- **Upload Gambar** - Dukungan untuk mengunggah foto masalah fasilitas dan penyelesaian

## Tech Stack

### Frontend
- **React** (v18.3.1) - Library UI
- **Vite** (v6.0.5) - Build tool dan dev server
- **React Router DOM** (v7.1.1) - Routing sisi klien
- **Axios** - HTTP client untuk request API
- **Tailwind CSS** (v3.4.17) - Framework CSS utility-first
- **shadcn/ui** - Komponen React berkualitas tinggi
  - Radix UI primitives
  - Lucide React icons
- **Recharts** (v2.15.0) - Grafik interaktif dan visualisasi data
- **date-fns** (v4.1.0) - Manipulasi tanggal

### Backend
- **Node.js** - Runtime environment
- **Express.js** (v4.21.2) - Web framework
- **MySQL** - Database relasional
- **Sequelize** (v6.37.5) - ORM untuk operasi database
- **JWT** (jsonwebtoken v9.0.2) - Autentikasi
- **bcryptjs** (v2.4.3) - Hashing password
- **Multer** (v1.4.5-lts.1) - Penanganan upload file
- **CORS** - Cross-origin resource sharing
- **dotenv** (v16.4.7) - Manajemen environment variable

## Struktur Proyek

```
unsia/
├── client/                 # Aplikasi React Frontend
│   ├── src/
│   │   ├── components/    # Komponen UI yang dapat digunakan kembali
│   │   │   ├── ui/       # Komponen shadcn/ui
│   │   │   ├── ReportsChart.jsx
│   │   │   ├── ReportDetailDialog.jsx
│   │   │   └── ResolveReportDialog.jsx
│   │   ├── pages/        # Komponen halaman
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── StaffDashboard.jsx
│   │   │   ├── MyReports.jsx
│   │   │   └── CreateReport.jsx
│   │   ├── context/      # React context providers
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeProvider.jsx
│   │   └── App.jsx       # Komponen aplikasi utama
│   └── package.json
│
├── server/                # Aplikasi Express Backend
│   ├── config/           # File konfigurasi
│   │   └── db.js        # Koneksi database
│   ├── controllers/      # Route controllers
│   │   ├── authController.js
│   │   └── reportController.js
│   ├── models/          # Model Sequelize
│   │   ├── User.js
│   │   └── Report.js
│   ├── routes/          # Route API
│   │   ├── authRoutes.js
│   │   └── reportRoutes.js
│   ├── middleware/      # Custom middleware
│   │   ├── authMiddleware.js
│   │   └── uploadMiddleware.js
│   └── index.js         # Entry point server
│
└── uploads/             # Penyimpanan gambar yang diunggah
```

## Memulai

### Prasyarat
- Node.js (v16 atau lebih tinggi)
- MySQL (v8.0 atau lebih tinggi)
- npm atau yarn

### Instalasi

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd unsia
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   ```

3. **Konfigurasi Environment Variables**
   
   Buat file `.env` di direktori `server`:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=password_anda
   DB_NAME=smart_campus_db
   JWT_SECRET=kunci_rahasia_jwt_anda
   ```

4. **Setup Database**
   
   Buat database MySQL:
   ```sql
   CREATE DATABASE smart_campus_db;
   ```

5. **Setup Frontend**
   ```bash
   cd ../client
   npm install
   ```

6. **Konfigurasi API Frontend**
   
   Buat `client/vite.config.js` dengan pengaturan proxy:
   ```javascript
   export default {
     server: {
       proxy: {
         '/api': 'http://localhost:5000'
       }
     }
   }
   ```

### Menjalankan Aplikasi

1. **Jalankan Server Backend**
   ```bash
   cd server
   npm run dev
   ```
   Server berjalan di `http://localhost:5000`

2. **Jalankan Development Server Frontend**
   ```bash
   cd client
   npm run dev
   ```
   Client berjalan di `http://localhost:5173`

3. **Akses Aplikasi**
   
   Buka browser dan navigasi ke `http://localhost:5173`

## Role Pengguna

### Mahasiswa
- Kirim laporan fasilitas
- Lihat laporan sendiri
- Lacak status laporan
- Lihat bukti penyelesaian

### Dosen
- Sama dengan role Mahasiswa
- Lihat semua laporan yang dikirim

### Staf Fasilitas
- Lihat semua laporan
- Update status laporan
- Upload bukti penyelesaian
- Akses dashboard analitik

## Skema Database

### Tabel Users
- `id` (UUID, Primary Key)
- `username` (String, Unique)
- `email` (String, Unique)
- `password` (String, Hashed)
- `role` (Enum: Student, Lecturer, FacilitiesStaff)
- `createdAt`, `updatedAt` (Timestamps)

### Tabel Reports
- `id` (UUID, Primary Key)
- `reporter_id` (UUID, Foreign Key → Users)
- `title` (String)
- `description` (Text)
- `category` (String: Electrical, Plumbing, Furniture, AC, Other)
- `location` (String)
- `image_url` (String, Opsional)
- `status` (Enum: Reported, In Progress, Resolved, Pending)
- `resolution_image_url` (String, Opsional)
- `resolved_at` (DateTime, Opsional)
- `resolved_by` (UUID, Opsional)
- `createdAt`, `updatedAt` (Timestamps)

## API Endpoints

### Autentikasi
- `POST /api/auth/register` - Registrasi pengguna baru
- `POST /api/auth/login` - Login pengguna

### Laporan
- `POST /api/reports` - Buat laporan baru (dengan upload gambar)
- `GET /api/reports/my-reports` - Dapatkan laporan pengguna
- `GET /api/reports/all` - Dapatkan semua laporan (Khusus Staf)
- `PATCH /api/reports/:id/status` - Update status laporan (Khusus Staf, dengan gambar penyelesaian)

## Komponen UI

Dibangun dengan **shadcn/ui** untuk desain yang konsisten dan accessible:
- Dialog - Dialog modal untuk detail laporan dan penyelesaian
- Select - Menu dropdown dengan pencarian
- Table - Tabel data dengan sorting dan pagination
- Button - Berbagai style dan varian tombol
- Input - Input form dengan validasi
- Badge - Indikator status
- Card - Container konten
- Chart - Visualisasi data interaktif

## Lisensi

Proyek ini dibuat untuk tujuan edukasi sebagai bagian dari mata kuliah Manajemen Proyek Sistem Informasi.

## Pengembangan

Dibangun dengan teknologi web modern dan best practices:
- Arsitektur berbasis komponen
- Desain API RESTful
- Autentikasi JWT
- Penanganan upload file
- Update data real-time
- Desain responsif
- Dukungan mode gelap
- Fitur aksesibilitas

---

**Versi:** 1.0.0  
**Terakhir Diperbarui:** Februari 2026
