# Product Requirements Document (PRD): Sistem Pengelola Keuangan Pribadi

## 1. Ikhtisar Proyek

Aplikasi berbasis web untuk manajemen keuangan pribadi yang memungkinkan pengguna mencatat, mengkategorikan, dan menganalisis arus kas (pemasukan dan pengeluaran). Sistem ini dirancang dengan antarmuka yang modern, performa tinggi, dan keamanan tipe data (*type-safe*) yang ketat di seluruh *stack*.

## 2. Spesifikasi Teknis & Infrastruktur

* **Framework Utama:** Next.js (App Router).
* **Bahasa:** TypeScript (Konfigurasi *Strict Mode*, larangan absolut untuk penggunaan `any` atau `unknown` via ESLint).
* **Database & Auth:** Supabase (PostgreSQL).
* **ORM:** Prisma.
* **Styling & UI Components:** Tailwind CSS, shadcn/ui.
* **Deployment & CI/CD:** Vercel.
* **Format Penamaan File:** `kebab-case` secara menyeluruh.

## 3. Fitur Utama (Core Features)

### 3.1. Manajemen Transaksi (Pemasukan & Pengeluaran)

* **Pencatatan Baru:** Formulir untuk menambah transaksi dengan detail:
* Jenis (Pemasukan / Pengeluaran).
* Jumlah / Nominal.
* Kategori (Makanan, Tagihan, Gaji, dll.) pastikan semua detail kategori. dan disimpan di database sebagai relation.
* Tanggal & Waktu.
* Catatan/Deskripsi opsional.


* **Manajemen Data:** Fungsionalitas CRUD (Create, Read, Update, Delete) untuk setiap transaksi.

### 3.2. Laporan & Analitik Keuangan

* **Filter Waktu:** Pengguna dapat melihat laporan berdasarkan rentang waktu: Hari Ini, Pekan Ini, Bulan Ini, atau Kustom (Date Picker).
* **Filter Jenis:** Tampilan dapat difilter hanya untuk "Pemasukan", "Pengeluaran", atau "Keduanya" (Arus Kas Bersih).
* **Visualisasi (Opsional/Fase 2):** Grafik ringkasan menggunakan pustaka *chart* seperti Recharts yang diintegrasikan dengan komponen shadcn.

### 3.3. Dashboard Ringkasan

* Menampilkan total saldo saat ini.
* Menampilkan persentase perbandingan pengeluaran/pemasukan bulan ini vs bulan lalu.
* Daftar transaksi terbaru (5-10 transaksi terakhir).

## 4. Struktur Direktori (Feature-Based & Kebab-Case)

Untuk menjaga agar kode mudah dipelihara (maintainable) dan dipisahkan berdasarkan fungsinya (*feature-sliced*), berikut adalah rancangan struktur foldernya:

```text
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── transactions/
│   │   │   └── page.tsx
│   │   └── reports/
│   │       └── page.tsx
│   ├── api/
│   │   └── trpc/[trpc]/  <-- (Jika menggunakan tRPC untuk strict API typing, opsional)
│   ├── layout.tsx
│   └── page.tsx
├── features/
│   ├── transactions/
│   │   ├── components/
│   │   │   ├── transaction-form.tsx
│   │   │   ├── transaction-list.tsx
│   │   │   └── transaction-item.tsx
│   │   ├── actions/
│   │   │   └── transaction-actions.ts  <-- (Next.js Server Actions, full strict typing)
│   │   ├── types/
│   │   │   └── transaction-types.ts    <-- (Zod schemas & Prisma derived types)
│   │   └── utils/
│   │       └── transaction-helpers.ts
│   └── reports/
│       ├── components/
│       │   ├── report-summary.tsx
│       │   └── report-filters.tsx
│       └── utils/
│           └── report-calculations.ts
├── components/
│   ├── ui/                             <-- (Komponen shadcn/ui di-generate di sini)
│   │   ├── button.tsx
│   │   └── date-picker.tsx
│   └── shared/
│       ├── main-nav.tsx
│       └── user-nav.tsx
├── lib/
│   ├── prisma-client.ts
│   ├── supabase-client.ts
│   └── utils.ts                        <-- (Tailwind merge utils dll)
└── prisma/
    └── schema.prisma

```

## 5. Implementasi Strict TypeScript (Aturan)

* **ESLint Configuration:** Tambahkan aturan ketat pada `.eslintrc.json` untuk mencegah bypass tipe.
```json
"@typescript-eslint/no-explicit-any": "error",
"@typescript-eslint/explicit-function-return-type": "warn",
"@typescript-eslint/strict-boolean-expressions": "error"

```


* **Data Validation:** Menggunakan **Zod** untuk memvalidasi *payload* dari *client* sebelum masuk ke *Server Actions* atau API Route, memastikan tipe data cocok dengan model Prisma di tingkat *runtime* maupun *compile-time*.

## 6. Draf Prisma Schema (`schema.prisma`)

Mendefinisikan tipe data dan relasi dasar:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

enum TransactionType {
  INCOME
  EXPENSE
}

model User {
  id           String        @id @default(uuid())
  email        String        @unique
  name         String?
  phone        String?
  transactions Transaction[]
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
}

model Transaction {
  id          String          @id @default(uuid())
  userId      String
  user        User            @relation(fields: [userId], references: [id], onDelete: Cascade)
  type        TransactionType
  amount      Decimal         @db.Decimal(12, 2)
  categoryId  String
  category    Category        @relation(fields: [categoryId], references: [id])
  date        DateTime
  description String?
  createdAt   DateTime        @default(now())
  updatedAt   DateTime        @updatedAt

  @@index([userId, date])
}

model Category {
  id           String        @id @default(uuid())
  name         String
  type         TransactionType
  transactions Transaction[]
  createdAt    DateTime      @default(now())
}

```
