# Palet Warna SaaS — Bootstrap CSS Variable Overrides

Pilih SATU palet per proyek dan override semua token Bootstrap di `:root`.
Jangan pernah campurkan dua palet berbeda.

---

## PALET 1 — Slate Dark Sidebar + Indigo (DevTools / Analytics)

Cocok untuk: platform developer, analytics, monitoring, internal tools.

```css
:root {
  /* Primary */
  --bs-primary: #6366F1;
  --bs-primary-rgb: 99, 102, 241;
  --bs-primary-text-emphasis: #312E81;
  --bs-primary-bg-subtle: #EEF2FF;
  --bs-primary-border-subtle: #C7D2FE;

  /* Body */
  --bs-body-bg: #F9FAFB;
  --bs-body-color: #111827;
  --bs-secondary-bg: #F3F4F6;
  --bs-tertiary-bg: #E5E7EB;
  --bs-secondary-color: #6B7280;
  --bs-tertiary-color: #9CA3AF;
  --bs-border-color: #E5E7EB;
  --bs-border-color-translucent: rgba(0,0,0,.07);

  /* Sidebar custom */
  --sidebar-bg: #111827;
  --sidebar-text: #D1D5DB;
  --sidebar-hover: rgba(255,255,255,.06);
  --sidebar-active: rgba(255,255,255,.1);
  --accent: #6366F1;

  /* Typography */
  --bs-font-sans-serif: 'IBM Plex Sans', sans-serif;
  --bs-heading-font: 'Syne', sans-serif;
  --bs-border-radius: 6px;
  --bs-border-radius-lg: 8px;
}

/* Google Fonts import */
/* @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700&family=IBM+Plex+Sans:wght@400;500&display=swap'); */
```

---

## PALET 2 — Warm Stone + Forest Green (Finance / HR / Legal)

Cocok untuk: aplikasi keuangan, HR, legal, productivity.

```css
:root {
  /* Primary */
  --bs-primary: #166534;
  --bs-primary-rgb: 22, 101, 52;
  --bs-primary-text-emphasis: #14532D;
  --bs-primary-bg-subtle: #F0FDF4;
  --bs-primary-border-subtle: #BBF7D0;

  /* Body — warm off-white */
  --bs-body-bg: #FAF9F7;
  --bs-body-color: #1C1917;
  --bs-secondary-bg: #F5F3EF;
  --bs-tertiary-bg: #EDE9E4;
  --bs-secondary-color: #78716C;
  --bs-tertiary-color: #A8A29E;
  --bs-border-color: #E7E2DC;
  --bs-border-color-translucent: rgba(28,25,23,.07);

  /* Sidebar custom */
  --sidebar-bg: #1C1917;
  --sidebar-text: #D6D3D1;
  --accent: #16A34A;

  /* Typography */
  --bs-font-sans-serif: 'Source Sans 3', sans-serif;
  --bs-heading-font: 'DM Serif Display', serif;
  --bs-border-radius: 5px;
  --bs-border-radius-lg: 7px;
}
/* @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Source+Sans+3:wght@400;500;600&display=swap'); */
```

---

## PALET 3 — Charcoal + Amber (E-commerce / Marketing)

Cocok untuk: marketing SaaS, e-commerce platform, creative tools.

```css
:root {
  /* Primary — Amber/Gold */
  --bs-primary: #B45309;
  --bs-primary-rgb: 180, 83, 9;
  --bs-primary-text-emphasis: #92400E;
  --bs-primary-bg-subtle: #FFFBEB;
  --bs-primary-border-subtle: #FDE68A;

  /* Body */
  --bs-body-bg: #FAFAF9;
  --bs-body-color: #171717;
  --bs-secondary-bg: #F5F5F4;
  --bs-tertiary-bg: #E7E5E4;
  --bs-secondary-color: #737373;
  --bs-tertiary-color: #A3A3A3;
  --bs-border-color: #E5E5E4;

  /* Sidebar custom */
  --sidebar-bg: #18181B;
  --sidebar-text: #D4D4D4;
  --accent: #D97706;

  /* Typography */
  --bs-font-sans-serif: 'Outfit', sans-serif;
  --bs-heading-font: 'Plus Jakarta Sans', sans-serif;
  --bs-border-radius: 8px;
  --bs-border-radius-lg: 10px;
}
/* @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Outfit:wght@400;500&display=swap'); */
```

---

## PALET 4 — Full Dark (Developer / Monitoring / Terminal-like)

Cocok untuk: DevOps, monitoring, database tools, API management.

```css
:root {
  /* Primary — Teal/Cyan */
  --bs-primary: #0D9488;
  --bs-primary-rgb: 13, 148, 136;
  --bs-primary-text-emphasis: #0F766E;
  --bs-primary-bg-subtle: #F0FDFA;
  --bs-primary-border-subtle: #99F6E4;

  /* Body — full dark */
  --bs-body-bg: #0A0A0A;
  --bs-body-color: #E5E5E5;
  --bs-secondary-bg: #141414;
  --bs-tertiary-bg: #1F1F1F;
  --bs-secondary-color: #737373;
  --bs-tertiary-color: #525252;
  --bs-border-color: #262626;
  --bs-border-color-translucent: rgba(255,255,255,.06);

  /* Sidebar */
  --sidebar-bg: #111111;
  --sidebar-text: #A3A3A3;
  --accent: #14B8A6;

  /* Typography */
  --bs-font-sans-serif: 'IBM Plex Mono', monospace;
  --bs-heading-font: 'JetBrains Mono', monospace;
  --bs-border-radius: 4px;
  --bs-border-radius-lg: 6px;
}
/* @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@600;700&family=IBM+Plex+Mono:wght@400;500&display=swap'); */
```

---

## PALET 5 — Cloud Blue + Slate (Enterprise B2B / CRM)

Cocok untuk: CRM, enterprise tools, project management, ticketing.

```css
:root {
  /* Primary — Blue yang tidak terlalu Bootstrap */
  --bs-primary: #1D4ED8;
  --bs-primary-rgb: 29, 78, 216;
  --bs-primary-text-emphasis: #1E3A8A;
  --bs-primary-bg-subtle: #EFF6FF;
  --bs-primary-border-subtle: #BFDBFE;

  /* Body — Cool white */
  --bs-body-bg: #F8FAFC;
  --bs-body-color: #0F172A;
  --bs-secondary-bg: #F1F5F9;
  --bs-tertiary-bg: #E2E8F0;
  --bs-secondary-color: #64748B;
  --bs-tertiary-color: #94A3B8;
  --bs-border-color: #E2E8F0;
  --bs-border-color-translucent: rgba(15,23,42,.06);

  /* Sidebar */
  --sidebar-bg: #0F172A;
  --sidebar-text: #CBD5E1;
  --accent: #2563EB;

  /* Typography */
  --bs-font-sans-serif: 'DM Sans', sans-serif;
  --bs-heading-font: 'DM Sans', sans-serif;
  --bs-border-radius: 6px;
  --bs-border-radius-lg: 8px;
}
/* @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap'); */
```

---

## Override Bootstrap Components — Tambahkan Selalu

Setelah memilih palet, tambahkan CSS ini untuk make Bootstrap components mengikuti sistem warna:

```css
/* Buttons */
.btn-primary {
  background-color: var(--accent);
  border-color: var(--accent);
  color: #fff;
}
.btn-primary:hover {
  filter: brightness(.92);
  background-color: var(--accent);
  border-color: var(--accent);
}

/* Form controls */
.form-control, .form-select {
  border-color: var(--bs-border-color);
  background-color: #fff;
  color: var(--bs-body-color);
  font-size: .875rem;
}
.form-control:focus, .form-select:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(var(--bs-primary-rgb), .12);
}

/* Dropdown */
.dropdown-menu {
  border-color: var(--bs-border-color);
  font-size: .85rem;
  padding: .25rem;
}
.dropdown-item {
  border-radius: 4px;
  padding: .4rem .75rem;
  font-size: .85rem;
}

/* Card — hanya gunakan jika benar-benar perlu */
.card {
  border-color: var(--bs-border-color);
  box-shadow: none;
}

/* Table */
.table {
  --bs-table-border-color: var(--bs-border-color);
  --bs-table-hover-bg: var(--bs-secondary-bg);
}
.table thead th {
  background: var(--bs-secondary-bg);
  font-size: .73rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .04em;
  color: var(--bs-secondary-color);
  border-bottom-width: 1px;
}
```
