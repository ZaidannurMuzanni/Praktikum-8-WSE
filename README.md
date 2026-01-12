# Praktikum 8 – Secure Articles API

RESTful API untuk manajemen artikel dengan fitur keamanan menggunakan JWT Authentication, Rate Limiting, dan Validation.  
Project ini dibuat untuk memenuhi **Praktikum 8 Web Service Engineering (WSE)**.

---

## 👤 Identitas
- **Nama**: Zaidannur Muzanni
  - **NIM**: 230104040225
- **Mata Kuliah**: Web Service Engineering  
- **Praktikum**: 8 – Secure Articles  
- **Tech Stack**: Node.js, Express.js, MongoDB  

---

## 🎯 Tujuan Praktikum
- Membangun REST API menggunakan Express.js
- Mengimplementasikan CRUD Articles
- Menerapkan Authentication menggunakan JWT
- Menambahkan Rate Limit dan Validation
- Melakukan pengujian API menggunakan Postman

---

## 🛠️ Teknologi yang Digunakan
- Node.js
- Express.js
- MongoDB (Local)
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- Joi (Validation)
- express-rate-limit
- cors & helmet
- Postman

---

## 📁 Struktur Folder
src/
├── app.js
├── server.js
├── config/
│ ├── db.js
│ └── env.js
├── controllers/
│ ├── articles.controller.js
│ └── auth.controller.js
├── middlewares/
│ ├── auth.middleware.js
│ ├── role.middleware.js
│ ├── rateLimit.middleware.js
│ ├── correlationId.middleware.js
│ ├── notFound.middleware.js
│ └── error.middleware.js
├── repositories/
│ ├── articles.repo.js
│ └── users.repo.js
├── routes/
│ ├── articles.routes.js
│ ├── auth.routes.js
│ └── system.routes.js
├── services/
│ ├── articles.service.js
│ └── auth.service.js
├── utils/
│ ├── logger.js
│ └── jwt.js
└── validators/
└── articles.schema.js


---

## ⚙️ Konfigurasi Environment
Buat file `.env` di root project:

```env
NODE_ENV=development
PORT=3000

DB_URI=mongodb://127.0.0.1:27017/wse_p8_secure_articles

JWT_ACCESS_SECRET=supersecret_access_123
JWT_ACCESS_EXPIRES=15m

CORS_ORIGIN=http://localhost:3000
LOG_LEVEL=info

🚀 Cara Menjalankan Project

Install dependencies

npm install


Jalankan server

npm run dev


Server berjalan di:

http://localhost:3000

🔗 Daftar Endpoint API
🔹 Health Check
Method	Endpoint	Deskripsi
GET	/health	Cek status server
🔐 Authentication
Method	Endpoint	Deskripsi
POST	/api/auth/register	Register user
POST	/api/auth/login	Login & dapat JWT
Contoh Register
{
  "name": "Zaidan",
  "email": "zaidan@test.com",
  "password": "password123"
}

📰 Articles

Semua endpoint di bawah WAJIB Authorization Bearer Token

Method	Endpoint	Deskripsi
GET	/api/articles	Ambil semua artikel
GET	/api/articles/:id	Ambil artikel by ID
POST	/api/articles	Buat artikel
PUT	/api/articles/:id	Update artikel
DELETE	/api/articles/:id	Hapus artikel
Header Authorization
Authorization: Bearer <JWT_TOKEN>

Contoh Create Article
{
  "title": "Artikel Pertama",
  "content": "Ini isi artikel pertama",
  "status": "published"
}

🛡️ Fitur Keamanan

JWT Authentication

Rate Limit: 100 request / 15 menit

Input Validation dengan Joi

CORS & Helmet

Correlation ID untuk logging

🧪 Pengujian

Pengujian dilakukan menggunakan Postman, meliputi:

Health check

Register & Login

CRUD Articles

Unauthorized access (tanpa token)

Rate limit (spam request)

✅ Kesimpulan

API Secure Articles berhasil dibuat dengan:

Struktur clean & modular

Keamanan JWT berjalan dengan baik

CRUD Articles berfungsi normal

Validasi dan rate limit diterapkan

Project ini telah memenuhi seluruh kebutuhan Praktikum 8 Web Service Engineering.

📌 Catatan

Project menggunakan MongoDB lokal untuk stabilitas selama pengembangan.