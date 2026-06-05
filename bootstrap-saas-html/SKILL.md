---
name: bootstrap-saas-html
description: >
  Build production-grade SaaS application UIs using HTML + Bootstrap 5 as the base framework.
  Use this skill whenever the user wants to create a SaaS dashboard, admin panel, landing page,
  pricing page, onboarding flow, settings page, data table, or any web UI that should look and
  feel like a real professional software product. Triggers on: "buat tampilan SaaS", "bikin dashboard",
  "admin panel", "halaman pricing", "landing page SaaS", "HTML bootstrap", "bikin UI seperti aplikasi",
  or any request for a professional web interface using Bootstrap. Avoids generic AI-generated aesthetics
  and default Bootstrap blue — always produces distinctive, brand-intentional designs that feel like
  real software products built by a design-conscious team.
---

# Bootstrap SaaS HTML Skill

Skill ini menghasilkan antarmuka SaaS yang **benar-benar terlihat seperti produk nyata** — bukan template Bootstrap default, bukan AI slop. Setiap output harus terlihat seperti bikinan tim desain profesional.

## Proses Sebelum Menulis Kode

### 1. Tentukan Konteks Produk
Tanyakan atau inferensikan:
- **Jenis SaaS**: Analytics, CRM, DevTools, Finance, HR, Marketing, E-commerce, dll.
- **Layout utama**: Dashboard (sidebar nav), Landing page, Settings, Data table, Auth page
- **Tone brand**: Serius/enterprise, Modern/tech, Friendly/consumer, Minimal/editorial

### 2. Pilih Arah Visual (WAJIB UNIK per generasi)
Jangan pernah default ke Bootstrap biru (#0d6efd) + putih. Pilih satu palet dari referensi `references/palettes.md`, atau rancang sendiri:
- Contoh: Slate dark + Electric indigo accent
- Contoh: Off-white + Deep forest green
- Contoh: Warm stone + Brass/amber accent
- Contoh: Charcoal + Coral/salmon accent

### 3. Struktur File
Semua output adalah **satu file HTML** yang sudah include Bootstrap via CDN, dengan `<style>` block untuk override CSS variables dan custom styles.

---

## Aturan Desain Anti-AI-Slop

### ❌ JANGAN PERNAH:
- Pakai warna Bootstrap default tanpa override (`#0d6efd`, `#198754`, dll.)
- Pakai font generic: Inter, Roboto, Arial, system-ui sebagai satu-satunya pilihan
- Semua konten dalam card dengan shadow — itu tanda AI slop
- Purple/violet gradient di atas putih — cliché
- Setiap section pakai `.container` dengan padding simetris sempurna
- Badge hijau "✓ Feature" di grid 3-kolom untuk pricing — terlalu generik
- Hero section dengan ilustrasi SVG abstrak di sebelah kanan
- Terlalu banyak rounded corners (`border-radius: 20px` di mana-mana)

### ✅ SELALU LAKUKAN:
- Override **semua** Bootstrap CSS variables di `:root` dan `[data-bs-theme="..."]`
- Pair dua font berbeda: satu display/heading, satu body (gunakan Google Fonts)
- Gunakan **density yang tepat** — SaaS app padat info, bukan banyak whitespace
- Buat sidebar atau topnav yang **fungsional dan ada kontennya**
- Data table harus ada (SaaS = data), jangan semua jadi card
- Gunakan warna sebagai **sistem** (surface, border, text-muted, accent) bukan acak
- State aktif, hover, dan focus yang jelas dan konsisten
- Micro-detail: divider, separator, breadcrumb, indicator kecil yang memberi kesan "real product"

---

## Struktur HTML Wajib

### Template Dasar (semua output wajib ikuti ini)
```html
<!DOCTYPE html>
<html lang="id" data-bs-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nama Produk</title>
  
  <!-- Bootstrap CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <!-- Bootstrap Icons -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <!-- Google Fonts: PILIH SESUAI BRAND -->
  <link href="https://fonts.googleapis.com/css2?family=FONT_HEADING:wght@400;600;700&family=FONT_BODY:wght@400;500&display=swap" rel="stylesheet">
  
  <style>
    /* 1. OVERRIDE BOOTSTRAP CSS VARIABLES */
    :root {
      /* — Warna brand utama — */
      --bs-primary: #PILIH_WARNA;
      --bs-primary-rgb: R,G,B;
      
      /* — Surface & background — */
      --bs-body-bg: #F8F7F5;           /* Jangan putih bersih */
      --bs-body-color: #1A1A1A;
      --bs-secondary-bg: #EFEDE8;
      --bs-tertiary-bg: #E5E2DC;
      
      /* — Border — */
      --bs-border-color: #D9D5CE;
      --bs-border-color-translucent: rgba(0,0,0,.08);
      
      /* — Tipografi — */
      --bs-font-sans-serif: 'FONT_BODY', sans-serif;
      --bs-heading-font: 'FONT_HEADING', sans-serif;
      
      /* — Border radius (kurangi jika enterprise, tambah jika friendly) — */
      --bs-border-radius: 6px;
      --bs-border-radius-lg: 8px;
      --bs-border-radius-sm: 4px;
      
      /* — Custom tokens — */
      --sidebar-width: 240px;
      --topnav-height: 56px;
      --accent: #PILIH_ACCENT;
    }
    
    /* 2. BASE STYLES */
    body { font-family: var(--bs-font-sans-serif); }
    h1,h2,h3,h4,h5,h6 { font-family: var(--bs-heading-font); }
    
    /* 3. COMPONENT OVERRIDES — lihat references/components.md */
    /* 4. LAYOUT — lihat references/layouts.md */
  </style>
</head>
<body>
  <!-- KONTEN -->
  
  <!-- Bootstrap JS Bundle -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <!-- Tambah JS interaktivitas ringan di sini -->
</body>
</html>
```

---

## Jenis Layout — Pilih Sesuai Permintaan

| Permintaan | Layout yang digunakan |
|---|---|
| Dashboard, Admin panel | Sidebar + Main content area |
| Landing page SaaS | Full-width sections (hero, features, pricing, CTA) |
| Settings, Profile | Sidebar nav + Form content |
| Auth (login/register) | Split-screen atau centered card |
| Data/Analytics | Topnav + Content grid dengan charts/tables |
| Onboarding | Step wizard centered |

Lihat `references/layouts.md` untuk markup lengkap setiap layout.

---

## Tipografi — Pasangan Font Rekomendasi

Pilih SATU pasangan per proyek. JANGAN gunakan pasangan yang sama dua kali.

| Karakter Brand | Heading | Body |
|---|---|---|
| Enterprise/B2B | DM Serif Display | DM Sans |
| Modern Tech | Syne | Outfit |
| Developer/Tool | JetBrains Mono | IBM Plex Sans |
| Finance/Data | Playfair Display | Source Sans 3 |
| Friendly/Consumer | Plus Jakarta Sans | Nunito |
| Editorial/Minimal | Cormorant Garamond | Lato |
| Startup/Bold | Clash Display | General Sans |

---

## Palet Warna — Referensi Cepat

Lihat `references/palettes.md` untuk token warna lengkap. Ringkasan:

**Dark Sidebar (paling SaaS-like):**
- Sidebar: `#0F1117` atau `#111827`
- Main bg: `#F9FAFB`
- Accent: pilih satu warna cerah yang kontras

**Light Modern:**
- Body bg: `#F5F4F0` atau `#FAF9F7`
- Card/surface: `#FFFFFF`
- Border: `#E5E0D8`

**Full Dark (DevTools, Analytics):**
- Body bg: `#0D0D0D` atau `#111`
- Surface: `#1A1A1A`
- Border: `#2A2A2A`

---

## Komponen Bootstrap yang Sering Dipakai di SaaS

Lihat `references/components.md` untuk snippet siap pakai. Ringkasan yang WAJIB ada:

- **Stat card**: Metric besar + label + perubahan (trend up/down)
- **Data table**: Striped, hoverable, dengan action buttons
- **Sidebar nav**: Active state, icon + label, group dividers
- **Topbar**: Logo, search, notifikasi, avatar user
- **Badge & pill**: Status indicator (Active/Pending/Error)
- **Form**: Input dengan label floating atau stacked, validation states
- **Alert/Toast**: Feedback aksi user
- **Breadcrumb + page header**: Orientasi navigasi

---

## Aturan Interaktivitas

Tambahkan JavaScript ringan (vanilla JS) untuk:
- Toggle sidebar collapse/expand
- Dark mode switcher (toggle `data-bs-theme`)
- Tab navigation aktif
- Dropdown dan modal dari Bootstrap JS
- Tooltip pada icon-only buttons

JANGAN gunakan library JS eksternal selain Bootstrap bundle. Semua harus bisa berjalan offline dengan hanya CDN Bootstrap.

---

## Checklist Sebelum Output

Sebelum output kode final, verifikasi:
- [ ] CSS variables di-override, bukan pakai default Bootstrap
- [ ] Font dari Google Fonts sudah di-import
- [ ] Layout menggunakan pola dari `references/layouts.md`
- [ ] Ada minimal satu data table atau list view (bukan semua card)
- [ ] Sidebar/nav punya active state yang jelas
- [ ] Warna konsisten sebagai sistem, bukan acak
- [ ] Tidak ada purple gradient di hero
- [ ] Responsive (cek breakpoint md dan lg)
- [ ] Bootstrap Icons digunakan, bukan emoji atau teks

---

## Referensi

- `references/layouts.md` — Markup lengkap untuk setiap jenis layout SaaS
- `references/components.md` — Snippet komponen siap pakai (stat card, table, sidebar, dll.)
- `references/palettes.md` — Token warna lengkap per tema
