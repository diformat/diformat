# diformat.id — Landing Page

Landing page resmi **[diformat.id](https://diformat.id)** — ***"Dokumenmu udah diformat?"***

Dibangun mengikuti sistem desain resmi **Cobalt Fold V1.0** dari organisasi [`diformat`](https://github.com/diformat) (`diformat/.github` dan `diformat/dashboard`), menggunakan **SvelteKit 5** (runes mode), **Bun**, **Tailwind CSS v4**, dan **GSAP + ScrollTrigger** untuk koreografi *scroll reveal* serta efek *parallax* berlapis yang menghormati `prefers-reduced-motion`.

## Fitur Utama

- **Cobalt Fold V1.0 Light & Dark Mode** — Paper `#FAF9F6`, Ink `#0F172A`, Cobalt `#2563EB`, Fold Tint `#93C5FD`, dan Stabilo `#FEF08A` lengkap dengan script anti-FOUC (`localStorage` key `diformat_theme`).
- **Hero Multi-Layer Parallax** — komposisi dokumen `.docx` lipatan *dog-ear*, penggaris margin `4-4-3-3 cm`, penanda Stabilo `[PERLU KONFIRMASI KLIEN]`, dan lencana approval *Human-in-the-Loop*.
- **Transformasi Before–After** — perbandingan interaktif naskah mentah vs hasil `.docx` rapi (Heading native, Daftar Isi otomatis, dan *section break* Romawi `i, ii, iii` / Arab `1, 2, 3`).
- **Katalog Layanan & Alur 7 Tahap** — PKL/Prakerin, KKN, LPJ Kegiatan/Organisasi, serta laporan akademik dengan 4 gerbang persetujuan manusia.
- **Simulator Estimasi Harga Interaktif** — mengikuti rumus transparan `calculate_quote` dari [`diformat/dashboard`](https://github.com/diformat/dashboard) (Paket Rapi & Paket Lengkap).
- **Cek Status Order Non-PII** — terhubung langsung ke endpoint publik `POST /api/v1/public/orders/{order_code}` dengan verifikasi nomor WhatsApp (menampilkan progres persentase, skor QA, dan daftar bab tanpa membuka PII penuh), dilengkapi mode contoh `DF-261227-DEMO`.
- **SEO, Aksesibilitas & Performa Statis** — output *prerendered* (`@sveltejs/adapter-static`) siap deploy ke Cloudflare Workers Static Assets / Pages.

## Tech Stack

- **Framework:** SvelteKit (`@sveltejs/kit` v3) + Svelte 5 (Runes) + TypeScript
- **Runtime & Package Manager:** Bun
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animasi & Parallax:** GSAP + ScrollTrigger
- **Ikon:** `lucide-svelte`
- **Tipografi:** Plus Jakarta Sans & JetBrains Mono

## Menjalankan Secara Lokal

### Prasyarat
- **Bun** 1.2+

### Langkah
```bash
cp .env.example .env
bun install
bun run dev
```

Buka `http://localhost:5173`.

## Perintah Verifikasi

```bash
bun test          # Menjalankan unit test rumus estimasi & helper
bun run check     # svelte-kit sync + svelte-check TypeScript strict
bun run build     # Build static prerendered ke folder build/
bun run preview   # Preview hasil produksi build/
```

## Variabel Environment

| Variabel | Default | Keterangan |
| :--- | :--- | :--- |
| `PUBLIC_API_BASE_URL` | `https://api.diformat.id` | Base URL backend Axum (tanpa trailing slash) untuk cek status order publik. |
| `PUBLIC_ORDER_URL` | `https://dashboard.diformat.id/order` | URL form intake publik untuk membuat order baru. |

## Deploy (Cloudflare Workers Static Assets)

Output build statis berada di `build/` dan sudah dikonfigurasi di `wrangler.jsonc` (`not_found_handling: "404-page"`).

```bash
bun run build
npx wrangler deploy
```

## CI & GitHub Release Otomatis

Workflow [`.github/workflows/ci-release.yml`](.github/workflows/ci-release.yml) berjalan otomatis pada:
- **Push / PR ke `main`:** menjalankan guardrail konten, `bun test`, `bun run check`, dan `bun run build`.
- **Push tag versi (`v*`):** setelah CI lolos, workflow mengemas folder `build/` menjadi `diformat-landing-<tag>.tar.gz` beserta checksum `.sha256` dan menerbitkan **GitHub Release** otomatis dengan release notes.

Contoh rilis baru:
```bash
git tag -a v0.2.0 -m "Release v0.2.0"
git push origin v0.2.0
```

## Privasi & Tata Kelola

Repositori ini tidak menyimpan data pribadi klien (PII), dokumen asli klien, maupun rahasia API. Lihat panduan kontribusi, keamanan, dan dukungan di [`diformat/.github`](https://github.com/diformat/.github).
