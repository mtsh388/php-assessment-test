# Airline Voucher System

Sistem manajemen pembuatan voucher kursi untuk kru maskapai penerbangan. Proyek ini dibangun sebagai solusi **full-stack** untuk mengotomatisasi penugasan kursi kru, memastikan integritas data, dan mencegah duplikasi voucher pada penerbangan yang sama.

## 🚀 Fitur Utama

- **Validasi Komposit Unik:** Mencegah pembuatan voucher ganda untuk nomor penerbangan dan tanggal yang sama di sisi **backend** menggunakan **database unique constraint**.
- **Validasi Tanggal:** Mencegah pengguna memilih tanggal di masa lalu, baik pada sisi **frontend** maupun **backend**.
- **Antarmuka Modern:** Dibangun menggunakan **Tailwind CSS** dengan notifikasi interaktif dari **SweetAlert2**.
- **Kalender Interaktif:** Menggunakan **react-day-picker** untuk memberikan pengalaman pemilihan tanggal yang intuitif.
- **REST API:** Backend Laravel menyediakan API yang terpisah dari frontend React.

## 🛠 Teknologi yang Digunakan

### Backend

- Laravel (PHP)
- MySQL

### Frontend

- React
- Vite

### Styling

- Tailwind CSS
- PostCSS

### Library

- sweetalert2
- react-day-picker
- date-fns
- axios

## 📋 Panduan Instalasi

### 1. Setup Backend

Masuk ke direktori backend:

```bash
cd backend
```

Salin file environment:

```bash
cp .env.example .env
```

Install dependency:

```bash
composer install
```

Generate application key:

```bash
php artisan key:generate
```

Jalankan migrasi database:

```bash
php artisan migrate
```

Jalankan server Laravel:

```bash
php artisan serve
```

---

### 2. Setup Frontend

Masuk ke direktori frontend:

```bash
cd ../frontend
```

Install dependency:

```bash
npm install
```

Jalankan development server:

```bash
npm run dev
```

## 🔐 Logika Validasi

Proyek ini mengimplementasikan validasi ketat melalui **StoreVoucherRequest**.

### Validasi Nomor Penerbangan

Nomor penerbangan harus unik berdasarkan kombinasi:

- `flight_number`
- `flight_date`

Sehingga satu nomor penerbangan tidak dapat memiliki lebih dari satu voucher pada tanggal yang sama.

### Validasi Tanggal

Tanggal penerbangan menggunakan aturan:

```php
after_or_equal:today
```

Aturan ini memastikan pengguna tidak dapat membuat voucher dengan tanggal yang sudah berlalu.

## 📁 Struktur Proyek

```
airline-voucher-system/
├── backend/          # Laravel API
└── frontend/         # React + Vite
```

## 👨‍💻 Author

**Taufiq**
