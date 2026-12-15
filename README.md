
# Latihan Automasi CI/CD

Repository ini dibuat untuk memenuhi tugas mata kuliah **Standarisasi Coding** mengenai penerapan automasi Continuous Integration (CI) dan pengujian kualitas kode.

## 1. Tujuan Project

Membangun pipeline CI menggunakan GitHub Actions untuk memastikan kualitas kode diperiksa secara otomatis sebelum perubahan kode digabungkan ke branch utama (`main`).

Pemeriksaan yang dilakukan meliputi:
- Linting kode menggunakan ESLint.
- Pemeriksaan format kode menggunakan Prettier.
- Pengujian kode menggunakan Jest.
- Pemeriksaan batas minimum code coverage sebesar 80%.
- Integrasi laporan coverage menggunakan Codecov.

## 2. Teknologi dan Tools

| Teknologi | Kegunaan |
|---|---|
| JavaScript | Bahasa pemrograman |
| Node.js | Runtime JavaScript |
| npm | Package manager |
| ESLint | Pemeriksaan kualitas kode |
| Prettier | Konsistensi format kode |
| Jest | Automated testing |
| Husky | Pengelolaan Git hooks |
| lint-staged | Menjalankan pemeriksaan pada file yang diubah |
| GitHub Actions | Automasi pipeline CI |
| Codecov | Integrasi laporan code coverage |

## 3. Instalasi Project

Pastikan Node.js dan npm sudah terpasang.

Clone repository:

```bash
git clone https://github.com/agnesriskiyah/latihan-automasi-ci-cd_minggu12.git
```

Masuk ke direktori project:

```bash
cd latihan-automasi-ci-cd
```

Install dependencies:

```bash
npm install
```

## 4. Menjalankan Pemeriksaan Secara Lokal

### A. Linting

Menjalankan ESLint untuk memeriksa kualitas kode:

```bash
npm run lint
```

### B. Format Check

Memeriksa apakah format seluruh file sudah sesuai dengan Prettier:

```bash
npm run format:check
```

Untuk memperbaiki format secara otomatis:

```bash
npm run format
```

### C. Automated Testing

Menjalankan pengujian menggunakan Jest:

```bash
npm test
```

### D. Testing dengan Coverage

Menjalankan pengujian sekaligus menghasilkan laporan coverage:

```bash
npm test -- --coverage
```

Laporan coverage dapat ditemukan pada direktori `coverage/`.

## 5. Pre-commit Hook

Project menggunakan Husky dan lint-staged untuk menjalankan pemeriksaan kode secara otomatis sebelum commit.

Konfigurasi tersebut menjalankan:
- ESLint dengan opsi `--fix`.
- Prettier untuk merapikan format kode.

Dengan demikian, file JavaScript yang akan di-commit diperiksa terlebih dahulu agar kualitas dan konsistensi kode tetap terjaga.

## 6. Pipeline Continuous Integration (CI)

Pipeline CI dikonfigurasi pada:

`.github/workflows/ci.yml`

Pipeline menggunakan GitHub Actions dan dijalankan ketika:
- Terdapat push ke branch `main`.
- Terdapat Pull Request menuju branch `main`.

Tahapan pipeline:

1. **Checkout Repository**  
   Mengambil source code dari repository.

2. **Setup Node.js**  
   Menyiapkan lingkungan Node.js versi 20.

3. **Install Dependencies**  
   Menginstal dependencies menggunakan `npm ci`.

4. **Lint (ESLint)**  
   Memeriksa kualitas kode.

5. **Format Check (Prettier)**  
   Memastikan format kode sudah sesuai.

6. **Run Tests with Coverage**  
   Menjalankan Jest dan menghasilkan laporan coverage.

7. **Upload Coverage to Codecov**  
   Mengunggah laporan coverage ke Codecov.

## 7. Coverage Threshold

Project menetapkan batas minimum code coverage sebesar **80% untuk lines coverage**.

Pengaturan threshold terdapat pada `jest.config.js`:

```javascript
coverageThreshold: {
  global: {
    lines: 80,
  },
},
```

Apabila coverage berada di bawah batas minimum tersebut, proses pengujian akan gagal sehingga pipeline CI tidak dapat dinyatakan berhasil.

## 8. Branch Protection

Branch `main` menggunakan branch protection dengan ketentuan:
- Perubahan harus melalui Pull Request.
- Status check `quality` wajib berhasil sebelum merge.
- Perubahan yang gagal melewati pemeriksaan CI tidak dapat digabungkan ke branch utama.

## 9. Pull Request dan Pengujian CI

Pengujian Pull Request dilakukan untuk membuktikan bahwa pipeline CI dapat mendeteksi kesalahan format kode.

Tahapan pengujian:
1. Membuat branch baru untuk pengujian.
2. Mengubah format kode pada file workflow sehingga tidak sesuai dengan Prettier.
3. Membuat Pull Request menuju branch `main`.
4. Pipeline CI gagal pada tahap Format Check.
5. Memperbaiki format file menggunakan Prettier.
6. Menjalankan kembali pipeline CI hingga seluruh pemeriksaan berhasil.
7. Melakukan merge Pull Request setelah status check berhasil.

## 10. Kesimpulan

Penerapan automasi CI/CD membantu menjaga kualitas dan konsistensi kode melalui pemeriksaan otomatis sebelum perubahan digabungkan ke branch utama.

Dengan menggunakan ESLint, Prettier, Jest, Husky, GitHub Actions, dan Codecov, proses pemeriksaan kode menjadi lebih terstruktur. Penerapan coverage threshold minimal 80% serta branch protection juga membantu memastikan bahwa perubahan yang masuk ke branch `main` telah melewati pemeriksaan yang ditentukan.
