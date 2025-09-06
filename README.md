# User Management (React + React Query + Tailwind)

Aplikasi contoh CRUD User menggunakan JSONPlaceholder (GET/POST/PUT/DELETE).

API: https://jsonplaceholder.typicode.com/

## Fitur

- Search: filter pengguna secara client-side berdasarkan nama.
- Pagination: navigasi halaman (custom dengan Tailwind).
- Loading & Error: spinner dan tampilan error dari React Query.
- CRUD: integrasi GET/POST/PUT/DELETE (write endpoints JSONPlaceholder bersifat dummy).
- Tabel Responsif: horizontal scroll pada layar sempit agar kolom Action tetap bisa diakses.
- React Query Devtools di mode development.

## Tech Stack

- React 18 + Vite + TypeScript
- Tailwind CSS 3
- @tanstack/react-query (+ devtools)

## Menjalankan

```bash
npm i
npm run dev
```

Build & preview:

```bash
npm run build
npm run preview
```

## Integrasi API & Data

- Base URL: JSONPlaceholder.
- Endpoint: GET `/users`, POST `/users`, PUT `/users/:id`, DELETE `/users/:id`.
- Catatan: operasi POST/PUT/DELETE tidak benar-benar menyimpan di server; UI memperbarui cache React Query agar perubahan terlihat dan melakukan `invalidateQueries(['users'])` setelah mutation untuk refetch.

## Struktur Proyek Singkat

- `src/services/apiClient.ts`: helper fetch ke JSONPlaceholder.
- `src/services/users.ts`: fungsi API Users.
- `src/hooks/useUsers.ts`: React Query hooks (`useQuery`, `useMutation`, update cache + invalidasi query).
- `src/pages/UsersPage.tsx`: komposisi halaman (search, pagination, table, modal).
- `src/components/*`: komponen UI (UsersTable, UserForm, Pagination, SearchInput, Spinner, Modal).
- `src/lib/queryClient.ts`: konfigurasi `QueryClient`.

## Catatan

- Karena write endpoints dummy, data tidak persisten setelah refresh penuh; refetch akan mengembalikan data asli dari JSONPlaceholder.
