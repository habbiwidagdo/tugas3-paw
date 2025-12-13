# Product Review Analyzer

> Tugas Mata Kuliah: Pengembangan Aplikasi Web  
> **Dibuat oleh:** Habbi Widagdo
> **NIM:** 123140204

Aplikasi Full-Stack berbasis Web yang mengintegrasikan kecerdasan buatan (AI) untuk menganalisis ulasan produk secara otomatis. Aplikasi ini dapat menentukan sentimen (Positif/Negatif/Netral) dan merangkum poin-poin penting dari ulasan yang panjang.

---

## Fitur Utama

1.  **Analisis Sentimen Otomatis**: Menggunakan model AI dari Hugging Face (*Twitter-RoBERTa*) untuk mendeteksi emosi pelanggan.
2.  **Peringkas Ulasan (Key Points)**: Menggunakan Google Gemini AI untuk mengekstrak poin-poin penting dari teks ulasan.
3.  **Riwayat Analisis**: Semua hasil analisis disimpan ke dalam database PostgreSQL dan dapat dilihat kembali.
4.  **Modern UI/UX**: Tampilan antarmuka yang responsif dan estetis menggunakan React + Vite.

---

## Tech Stack

Aplikasi ini dibangun menggunakan teknologi berikut:

### **Frontend (Client-Side)**
* **React JS** (via Vite): Framework UI yang cepat dan reaktif.
* **CSS3**: Custom styling dengan desain modern dan responsif.
* **Fetch API**: Untuk komunikasi data dengan Backend.

### **Backend (Server-Side)**
* **Python Pyramid**: Web framework yang fleksibel dan skalabel.
* **SQLAlchemy**: ORM untuk interaksi database yang aman.
* **Alembic**: Tool untuk migrasi database.

### **Database & AI**
* **PostgreSQL**: Penyimpanan data relasional.
* **Hugging Face API**: Model `cardiffnlp/twitter-roberta-base-sentiment-latest`.
* **Google Gemini API**: Model `gemini-1.5-flash`.

---

## Cara Instalasi & Menjalankan (Local Setup)

Pastikan di komputer Anda sudah terinstall:
* Python 3.8+
* Node.js & npm
* PostgreSQL
* Git

### 1. Clone Repository
```bash
git clone [https://github.com/username-anda/nama-repo.git](https://github.com/username-anda/nama-repo.git)
cd nama-repo
```

---

### 2. Setup Backend (Pyramid)
Buka terminal dan arahkan ke folder backend:
```bash
cd backend

# Buat Virtual Environment
python -m venv venv

# Aktifkan Virtual Environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install Dependensi
pip install -e .
pip install psycopg2-binary requests google-generativeai python-dotenv
```

Konfigurasi Database:
1. **Buat database kosong di PostgreSQL bernama product_review_db.**
2. **Edit file development.ini di baris sqlalchemy.url:**
```bash
sqlalchemy.url = postgresql://username:password@localhost:5432/product_review_db
```

Konfigurasi API Key (.env): Buat file .env di dalam folder backend/, lalu isi dengan API Key Anda:
```bash
HF_API_KEY=hf_xxxxxxxxx
GEMINI_API_KEY=AIzaSyxxxxxxxxx
```

Migrasi Database:
```bash
alembic -c development.ini upgrade head
```

Jalankan Server Backend:
```bash
pserve development.ini --reload
```
Server akan berjalan di http://localhost:6543

---

### 3. Setup Frontend (React)
Buka terminal baru, arahkan ke folder frontend:
```bash
cd frontend

# Install Dependensi
npm install

# Jalankan Server Frontend
npm run dev
```
Aplikasi akan berjalan di http://localhost:5173

---

Dokumentasi API
Backend menyediakan endpoint berikut:
| Method | Endpoint | Deskripsi |
| --- | --- | --- |
| `GET` | `/api/reviews` | Mengambil semua riwayat ulasan dari database. |
| `POST` | `/api/analyze-review` | Menganalisis teks ulasan baru (Sentimen + Rangkuman). |

Contoh Payload POST:
```bash
{
  "review_text": "Barangnya bagus banget, tapi pengiriman agak lama."
}
```

---

## Catatan Penting
* Jika mengalami error 429 (Too Many Requests), itu berarti limit API gratis sedang habis. Tunggu beberapa saat sebelum mencoba lagi.
* File `.env` tidak disertakan dalam repository ini demi keamanan data (tercantum di `.gitignore`).

---

## Screenshot Aplikasi Website
![Aplikasih Website Product Review Analyzer](tangkapanlayar.png)