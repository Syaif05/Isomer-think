# ⬢ Isomer Think

> **"Second Brain" untuk Mahasiswa Modern.**
> Kelola kuliah, silabus, tugas, dan karir dalam satu aplikasi desktop yang estetik, tergamifikasi, dan *local-first*.

![Isomer Think Dashboard](https://via.placeholder.com/1200x600.png?text=Isomer+Think+Preview)
*(Ganti link gambar ini dengan screenshot asli aplikasi Anda nanti)*

## 🌟 Fitur Unggulan

Aplikasi ini dirancang untuk mengubah cara mahasiswa mengatur hidup akademik mereka:

### 🎓 Akademik & Silabus Pintar
- **Smart Schedule:** Atur tanggal mulai kuliah, dan aplikasi akan otomatis membuat jadwal 14 pertemuan untuk satu semester.
- **Syllabus Tracker:** Checklist pertemuan mingguan. Setiap ceklis menambah progress bar semester.
- **Materi & Tugas Terintegrasi:** Upload materi atau buat tugas langsung di dalam popup pertemuan spesifik (Misal: Tugas untuk Pertemuan 3).

### ⚡ Produktivitas & Gamifikasi
- **Focus Mode (Pomodoro):** Timer fokus bawaan. Setiap menit fokus dikonversi menjadi XP.
- **Flashcards (Hafalan):** Mode belajar kartu bolak-balik (Flip Card) untuk menghafal materi ujian.
- **Sistem Level:** Dapatkan XP dari menyelesaikan tugas, mencatat, atau fokus. Naikkan level dari "Novice" hingga "Expert".

### 🤝 Share & Kolaborasi Offline
- **Export Template (.istpl):** Bagikan struktur semester Anda (lengkap dengan materi dan catatan) ke teman sebagai satu file terenkripsi.
- **Smart Import:** Teman bisa mengimpor template tersebut. Sistem akan mendeteksi konflik dan menawarkan opsi "Gabungkan" atau "Buat Baru".

### 💼 Portofolio Karir
- **Project Tracker:** Manajemen proyek koding/freelance dengan status pengerjaan.

### 🛡️ Keamanan & Privasi
- **100% Local-First:** Database SQLite tersimpan aman di laptop Anda. Tidak ada data yang dikirim ke cloud.
- **Backup & Restore:** Fitur bawaan untuk mengamankan seluruh data ke file `.db`.
- **Secure Delete:** Menghapus data penting memerlukan konfirmasi kode OTP 6-digit.

---

## 🛠️ Teknologi (Tech Stack)

Dibangun dengan teknologi web modern yang dibungkus menjadi aplikasi desktop native performa tinggi:

- **Core:** [Electron](https://www.electronjs.org/) (Main Process)
- **Frontend:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS + Framer Motion (Animations)
- **Database:** SQLite + [Prisma ORM](https://www.prisma.io/)
- **State Management:** Zustand (Persisted Store)
- **Charts:** Recharts
- **Icons:** Lucide React

---

## 🚀 Cara Menjalankan (Development)

Pastikan Anda sudah menginstall **Node.js** dan **Git**.

1.  **Clone Repository**
    ```bash
    git clone [https://github.com/Syaif05/Isomer-think.git](https://github.com/Syaif05/Isomer-think.git)
    cd Isomer-think
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Setup Database**
    ```bash
    npx prisma generate
    npx prisma migrate dev --name init
    ```

4.  **Jalankan Aplikasi**
    ```bash
    npm run dev
    ```

---

## 📦 Cara Build Installer (.exe)

Untuk membuat file installer Windows yang siap didistribusikan:

1.  Pastikan tidak ada error di mode dev.
2.  Jalankan perintah build:
    ```bash
    npm run build
    ```
3.  Installer akan muncul di folder: `release/`

---

## 📝 Lisensi

Dibuat dengan ❤️ oleh **Syaifulloh**.
Project ini bersifat Open Source.