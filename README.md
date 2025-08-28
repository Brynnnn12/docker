# Backend Todo App

Aplikasi RESTful API untuk Todo yang dibangun dengan Node.js, Express, MongoDB, dan Redis. Aplikasi ini memiliki fitur autentikasi pengguna dengan JWT dan Redis caching untuk performa yang lebih optimal.

## Fitur

- Autentikasi pengguna (Registrasi, Login, Logout)
- Autentikasi berbasis JWT dengan dukungan cookie
- Operasi CRUD untuk Todo
- Redis caching untuk optimasi performa
- Kontainerisasi dengan Docker
- MongoDB untuk penyimpanan data

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Cache**: Redis
- **Autentikasi**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Kontainerisasi**: Docker & Docker Compose

## Struktur Proyek

```
backend-pro/
├── app.js                 # File utama aplikasi
├── package.json           # Dependencies dan scripts
├── Dockerfile            # Konfigurasi Docker
├── .env                  # Variabel environment (lokal)
├── .env.production       # Variabel environment production
├── controllers/          # Handler untuk request
│   ├── todo.js          # Operasi Todo
│   └── user.js          # Autentikasi pengguna
├── db/
│   └── database.js      # Koneksi MongoDB
├── middleware/
│   └── isAuthenticated.js # Middleware autentikasi JWT
├── models/              # Schema Mongoose
│   ├── todo.js         # Model Todo
│   └── user.js         # Model User
├── routes/             # Definisi route API
│   ├── todo.js        # Route Todo
│   └── user.js        # Route User
└── utils/
    └── redis.js       # Konfigurasi Redis client
```

## Prasyarat

- Node.js (v18 atau lebih tinggi)
- Docker & Docker Compose
- MongoDB (jika menjalankan secara lokal)
- Redis (jika menjalankan secara lokal)

## Instalasi & Setup

### Opsi 1: Menggunakan Docker (Disarankan)

1. **Clone repository**

   ```bash
   git clone <repository-url>
   cd docker
   ```

2. **Buat file environment**

   ```bash
   cp backend-pro/.env.production backend-pro/.env
   ```

3. **Konfigurasi variabel environment**
   Edit file `backend-pro/.env` dengan nilai Anda:

   ```env
   PORT=8000
   MONGO_URL=mongodb://mongo:27017/todo-app
   JWT_SECRET=kunci-jwt-super-rahasia-anda
   REDIS_HOST=redis
   REDIS_PORT=6379
   ```

4. **Jalankan aplikasi**

   ```bash
   docker-compose up -d
   ```

5. **Akses aplikasi**
   - API: http://localhost:8000
   - MongoDB: localhost:27017
   - Redis: localhost:6379

### Opsi 2: Development Lokal

1. **Install dependencies**

   ```bash
   cd backend-pro
   npm install
   ```

2. **Setup variabel environment**
   Buat file `.env` di direktori `backend-pro/`:

   ```env
   PORT=3000
   MONGO_URL=mongodb://localhost:27017/todo-app
   JWT_SECRET=kunci-jwt-super-rahasia-anda
   REDIS_HOST=localhost
   REDIS_PORT=6379
   ```

3. **Jalankan MongoDB dan Redis**

   ```bash
   # Jalankan MongoDB
   mongod

   # Jalankan Redis
   redis-server
   ```

4. **Jalankan aplikasi**

   ```bash
   # Mode development
   npm run dev

   # Mode production
   npm start
   ```

## API Endpoints

### Route Autentikasi

#### Registrasi Pengguna

```http
POST /api/v1/user/register
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login Pengguna

```http
POST /api/v1/user/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Logout Pengguna

```http
POST /api/v1/user/logout
```

### Route Todo (Memerlukan Autentikasi)

#### Buat Todo

```http
POST /api/v1/todos
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Belajar Docker",
  "description": "Mempelajari kontainerisasi Docker"
}
```

#### Ambil Semua Todo

```http
GET /api/v1/todos
Authorization: Bearer <token>
```

#### Update Todo

```http
PUT /api/v1/todos/:todoId
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Belajar Docker & Kubernetes",
  "description": "Mempelajari orkestrasi kontainer"
}
```

#### Hapus Todo

```http
DELETE /api/v1/todos/:todoId
Authorization: Bearer <token>
```

## Autentikasi

API menggunakan JWT token untuk autentikasi. Token dapat diberikan dengan dua cara:

1. **Cookie** (otomatis untuk web browser)
2. **Authorization Header**: `Authorization: Bearer <token>`

## Caching

Aplikasi menggunakan Redis untuk caching data todo:

- Cache TTL: 5 menit (300 detik)
- Cache dibatalkan saat operasi create, update, atau delete
- Response menyertakan field `source` yang menunjukkan apakah data berasal dari cache atau database

## Variabel Environment

| Variabel     | Deskripsi              | Default   |
| ------------ | ---------------------- | --------- |
| `PORT`       | Port server            | 3000      |
| `MONGO_URL`  | String koneksi MongoDB | -         |
| `JWT_SECRET` | Kunci rahasia JWT      | -         |
| `REDIS_HOST` | Host Redis             | localhost |
| `REDIS_PORT` | Port Redis             | 6379      |

## Perintah Docker

```bash
# Jalankan semua services
docker-compose up -d

# Lihat logs
docker-compose logs backend

# Hentikan semua services
docker-compose down

# Rebuild service backend
docker-compose build backend

# Akses container backend
docker exec -it backend-todo-app-backend-1 sh
```

## Development

### Script yang Tersedia

- `npm start` - Jalankan server production
- `npm run dev` - Jalankan server development dengan nodemon
- `npm test` - Jalankan test (belum diimplementasi)

### Hot Reload

Setup development menyertakan hot reload menggunakan nodemon. Setiap perubahan pada source code akan otomatis restart server.

## Error Handling

API menyertakan error handling yang komprehensif:

- **400**: Bad Request (field wajib tidak ada)
- **401**: Unauthorized (token tidak valid/expired)
- **404**: Not Found (user/todo tidak ditemukan)
- **409**: Conflict (user/todo sudah ada)
- **500**: Internal Server Error

## Kontribusi

1. Fork repository
2. Buat feature branch
3. Lakukan perubahan
4. Test perubahan Anda
5. Submit pull request

## Lisensi

Proyek ini dilisensikan di bawah ISC License.

## Troubleshooting

### Masalah Umum

1. **Port sudah digunakan**

   ```bash
   # Cek port yang digunakan
   netstat -ano | findstr :8000
   # Atau ubah port di .env
   ```

2. **MongoDB connection error**

   ```bash
   # Pastikan MongoDB berjalan
   docker-compose logs mongo
   ```

3. **Redis connection error**

   ```bash
   # Pastikan Redis berjalan
   docker-compose logs redis
   ```

4. **Permission denied saat build**
   ```bash
   # Jalankan sebagai administrator
   # Atau periksa permission file Dockerfile
   ```

## Tips Development

1. **Monitoring logs secara real-time**

   ```bash
   docker-compose logs -f backend
   ```

2. **Restart hanya service backend**

   ```bash
   docker-compose restart backend
   ```

3. **Akses database MongoDB**

   ```bash
   docker exec -it mongodb mongosh
   ```

4. **Akses Redis CLI**
   ```bash
   docker exec -it redis-server redis-cli
   ```

## API Testing dengan Postman/Insomnia

Import collection berikut untuk testing API:

```json
{
  "info": {
    "name": "Backend Todo API",
    "description": "Collection untuk testing Backend Todo API"
  },
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:8000"
    }
  ]
}
```

Atau gunakan curl commands yang tersedia di dokumentasi endpoint di atas.
