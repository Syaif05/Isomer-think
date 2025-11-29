# Isomer Think 🧠

> **"Meja Belajar Digital" untuk Mahasiswa Modern.**
> Kelola kuliah, tugas, materi, dan karir dalam satu aplikasi desktop yang estetik dan tergamifikasi.

![Isomer Think Banner](https://via.placeholder.com/1200x400.png?text=Isomer+Think+Preview)
*(Ganti link gambar di atas dengan screenshot aplikasi asli Anda nanti)*

## 🌟 Fitur Utama

Aplikasi ini dibangun dengan filosofi **Local-First** (data tersimpan aman di laptop Anda) dan **Gamified Productivity**.

### 🎓 Manajemen Akademik
- **Sistem Semester & Mata Kuliah:** Organisasi rapi per semester.
- **Silabus Pintar:** Jadwal pertemuan otomatis (+7 hari), checklist materi, dan integrasi tugas per pertemuan.
- **File Vault:** Simpan materi (PDF/PPT) terorganisir per mata kuliah.
- **Manajemen Tugas:** To-do list dengan deadline, prioritas, dan lampiran file.

### ⚡ Produktivitas & Belajar Aktif
- **Focus Mode (Pomodoro):** Timer fokus dengan preset (25m, 50m) atau manual. Terintegrasi dengan XP.
- **Flashcards (Hafalan):** Metode *Active Recall* dengan mode belajar kartu bolak-balik (Flip Card) dan sistem pengacakan (Shuffle).
- **Catatan (Notes):** Editor teks simpel untuk merangkum materi kuliah.

### 🎮 Gamifikasi (Level Up!)
- Dapatkan **XP (Experience Points)** setiap kali menyelesaikan tugas, sesi fokus, atau membuat catatan.
- Naik level dan pantau progres belajar melalui Dashboard yang interaktif.

### 💼 Portofolio Karir
- Lacak proyek koding/freelance Anda.
- Simpan status pengerjaan dan Tech Stack yang digunakan.

### 🛡️ Keamanan Data
- **Offline & Private:** Menggunakan database SQLite lokal.
- **Backup & Restore:** Fitur bawaan untuk mengamankan seluruh data ke file `.db` dan mengembalikannya kapan saja.

---

## 🛠️ Teknologi (Tech Stack)

Aplikasi ini dibangun menggunakan teknologi web modern yang dibungkus menjadi aplikasi desktop native:

- **Core:** [Electron](https://www.electronjs.org/) (Main Process)
- **Frontend:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** SQLite + [Prisma ORM](https://www.prisma.io/)
- **State Management:** Zustand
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
Project ini bersifat Open Source di bawah lisensi MIT.