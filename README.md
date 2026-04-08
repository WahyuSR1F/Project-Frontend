# Frontend Coding Test – Product App

Aplikasi frontend sederhana untuk menampilkan dan mengelola data produk menggunakan API dari Platzi.  
Dibangun menggunakan modern tech stack dengan fokus pada clean code, scalability, dan user experience.

---

## 🚀 Tech Stack

- Framework: React.js
- Styling: TailwindCSS
- Routing: React Router
- API: https://fakeapi.platzi.com/
- Containerization: Docker

---

## 📌 Fitur Utama

### 🔐 Authentication

- Form login (username & password)
- Validasi input:
  - Username: required
  - Password: required
- Protected route (middleware authentication)

---

### 📦 Daftar Produk

- Menampilkan data produk dari API `/products`
- Informasi:
  - Gambar produk
  - Nama produk
  - Harga
  - Kategori
- Fitur tambahan:
  - Search produk
  - Pagination

---

### ➕ Tambah Produk

- Form tambah produk:
  - title (required, max 150 karakter)
  - price (number)
  - description (optional)
  - categoryId (required)
  - images (optional)
- Validasi form
- Notifikasi sukses / error
- Update state tanpa reload
- Hanya bisa diakses setelah login

---

## 🐳 Cara Menjalankan (Docker)

```bash
git clone https://github.com/username/repo-name.git
cd repo-name
docker build -t product-app .
docker run -p 3000:3000 product-app
```

Buka:
http://localhost:3000

---

## ⚙️ Cara Menjalankan (Manual)

```bash
npm install
npm run dev
```

---

## 🔑 Login Dummy

- Username: admin
- Password: admin

---

## 📁 Struktur Project

```
src/
│── components/
│── pages/
│── services/
│── hooks/
│── routes/
│── context/
│── App.jsx
│── main.jsx
```

---

## 📌 Catatan

- Authentication menggunakan mock/local state
- Data dari public API
- Fokus pada clean code dan modular structure

---

## 👨‍💻 Author

Wahyu Sahri Rhamadhan
