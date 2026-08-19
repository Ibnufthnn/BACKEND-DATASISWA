# BACKEND-DATASISWA

REST API Backend untuk Aplikasi Data Siswa menggunakan Node.js, Express, MySQL, dan JWT Authentication.

## Fitur API
- **Autentikasi JWT**: Register & Login (/api/auth)
- **CRUD Siswa**: Manajemen Data Siswa (/api/siswa)
- **Kategori**: Manajemen Kategori (/api/categories)
- **CORS & Middleware Validation**: Keamanan dan validasi data input

## Cara Menjalankan
1. Clone repository:
   `ash
   git clone https://github.com/Ibnufthnn/BACKEND-DATASISWA.git
   cd BACKEND-DATASISWA
   `
2. Install dependencies:
   `ash
   npm install
   `
3. Konfigurasi file .env:
   `env
   DATABASE_URL=mysql://root:password@127.0.0.1:3306/siswa_db
   JWT_SECRET=superSECRET
   PORT=3000
   FRONTEND_URL=http://localhost:5173
   `
4. Jalankan server:
   `ash
   node server.js
   # atau
   npx nodemon server.js
   `
