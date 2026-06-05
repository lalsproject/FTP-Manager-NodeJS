# SaaS Layout Patterns

## 1. Dashboard Layout (Sidebar + Content)

Layout paling umum untuk SaaS app. Sidebar tetap di kiri, content area scrollable.

```html
<!-- WRAPPER -->
<div class="d-flex" style="min-height: 100vh;">

  <!-- SIDEBAR -->
  <nav id="sidebar" style="
    width: var(--sidebar-width);
    min-height: 100vh;
    background: #0F1117;
    color: #E5E7EB;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    position: sticky;
    top: 0;
    height: 100vh;
    overflow-y: auto;
  ">
    <!-- Logo / Brand -->
    <div class="px-4 py-4" style="border-bottom: 1px solid rgba(255,255,255,.08);">
      <div class="d-flex align-items-center gap-2">
        <div style="width:28px;height:28px;background:var(--accent);border-radius:6px;"></div>
        <span style="font-family:var(--bs-heading-font);font-weight:700;font-size:.95rem;color:#fff;">NamaProduk</span>
      </div>
    </div>
    
    <!-- Nav Items -->
    <div class="flex-grow-1 py-3">
      <div class="px-3 mb-1" style="font-size:.65rem;font-weight:600;letter-spacing:.08em;color:#6B7280;text-transform:uppercase;">Menu</div>
      <ul class="nav flex-column gap-1 px-2">
        <li class="nav-item">
          <a class="nav-link sidebar-link active d-flex align-items-center gap-2 py-2 px-3 rounded" href="#">
            <i class="bi bi-grid-1x2" style="font-size:.9rem;"></i>
            <span style="font-size:.875rem;">Dashboard</span>
          </a>
        </li>
        <li class="nav-item">
          <a class="nav-link sidebar-link d-flex align-items-center gap-2 py-2 px-3 rounded" href="#">
            <i class="bi bi-people" style="font-size:.9rem;"></i>
            <span style="font-size:.875rem;">Pelanggan</span>
          </a>
        </li>
        <li class="nav-item">
          <a class="nav-link sidebar-link d-flex align-items-center gap-2 py-2 px-3 rounded" href="#">
            <i class="bi bi-bar-chart" style="font-size:.9rem;"></i>
            <span style="font-size:.875rem;">Analitik</span>
          </a>
        </li>
        <!-- Divider group -->
        <li class="nav-item mt-2 mb-1">
          <div class="px-3" style="font-size:.65rem;font-weight:600;letter-spacing:.08em;color:#6B7280;text-transform:uppercase;">Pengaturan</div>
        </li>
        <li class="nav-item">
          <a class="nav-link sidebar-link d-flex align-items-center gap-2 py-2 px-3 rounded" href="#">
            <i class="bi bi-gear" style="font-size:.9rem;"></i>
            <span style="font-size:.875rem;">Pengaturan</span>
          </a>
        </li>
      </ul>
    </div>
    
    <!-- User Footer -->
    <div class="px-3 py-3" style="border-top:1px solid rgba(255,255,255,.08);">
      <div class="d-flex align-items-center gap-2">
        <div style="width:32px;height:32px;border-radius:50%;background:#4B5563;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:600;color:#fff;flex-shrink:0;">BU</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:.8rem;font-weight:600;color:#F9FAFB;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Budi User</div>
          <div style="font-size:.7rem;color:#9CA3AF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">budi@perusahaan.com</div>
        </div>
        <i class="bi bi-three-dots-vertical" style="color:#6B7280;cursor:pointer;"></i>
      </div>
    </div>
  </nav>

  <!-- MAIN CONTENT AREA -->
  <div style="flex:1;min-width:0;background:var(--bs-body-bg);">
    
    <!-- TOPBAR -->
    <header style="
      height: var(--topnav-height);
      background: var(--bs-body-bg);
      border-bottom: 1px solid var(--bs-border-color);
      display: flex;
      align-items: center;
      padding: 0 1.5rem;
      gap: 1rem;
      position: sticky;
      top: 0;
      z-index: 100;
    ">
      <!-- Breadcrumb / Page title -->
      <div style="flex:1;">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb mb-0" style="font-size:.8rem;">
            <li class="breadcrumb-item"><a href="#" style="color:var(--bs-secondary-color);text-decoration:none;">Beranda</a></li>
            <li class="breadcrumb-item active">Dashboard</li>
          </ol>
        </nav>
      </div>
      <!-- Actions -->
      <div class="d-flex align-items-center gap-2">
        <button class="btn btn-sm" style="background:transparent;border:1px solid var(--bs-border-color);">
          <i class="bi bi-bell" style="font-size:.85rem;"></i>
          <span class="badge bg-danger ms-1" style="font-size:.55rem;">3</span>
        </button>
        <button class="btn btn-sm btn-primary d-flex align-items-center gap-1">
          <i class="bi bi-plus"></i>
          Tambah Baru
        </button>
      </div>
    </header>
    
    <!-- PAGE CONTENT -->
    <main class="p-4">
      <!-- Masukkan konten halaman di sini -->
    </main>
  </div>
</div>

<!-- CSS untuk sidebar links -->
<style>
.sidebar-link { color: #9CA3AF; transition: background .15s, color .15s; }
.sidebar-link:hover { background: rgba(255,255,255,.07); color: #E5E7EB !important; }
.sidebar-link.active { background: rgba(255,255,255,.1); color: #FFFFFF !important; }
</style>
```

---

## 2. Landing Page SaaS

Untuk halaman pemasaran/marketing SaaS. Bukan semua whitespace — buat dense dan impactful.

```html
<!-- TOPNAV -->
<nav class="navbar sticky-top" style="background:rgba(255,255,255,.9);backdrop-filter:blur(12px);border-bottom:1px solid var(--bs-border-color);padding:.75rem 0;">
  <div class="container-xl d-flex align-items-center justify-content-between">
    <a class="navbar-brand d-flex align-items-center gap-2 text-decoration-none" href="#">
      <div style="width:24px;height:24px;background:var(--accent);border-radius:5px;"></div>
      <span style="font-family:var(--bs-heading-font);font-weight:700;color:var(--bs-body-color);font-size:.95rem;">NamaProduk</span>
    </a>
    <div class="d-flex align-items-center gap-2">
      <a href="#" class="btn btn-sm" style="color:var(--bs-secondary-color);text-decoration:none;font-size:.85rem;">Fitur</a>
      <a href="#" class="btn btn-sm" style="color:var(--bs-secondary-color);text-decoration:none;font-size:.85rem;">Harga</a>
      <a href="#" class="btn btn-sm" style="color:var(--bs-secondary-color);text-decoration:none;font-size:.85rem;">Blog</a>
      <a href="#" class="btn btn-sm" style="border:1px solid var(--bs-border-color);font-size:.85rem;">Masuk</a>
      <a href="#" class="btn btn-sm btn-primary">Mulai Gratis</a>
    </div>
  </div>
</nav>

<!-- HERO SECTION — JANGAN pakai ilustrasi kanan-kiri yang generik -->
<section style="padding:6rem 0 5rem;background:linear-gradient(180deg, var(--bs-body-bg) 0%, var(--bs-secondary-bg) 100%);">
  <div class="container-xl">
    <div class="row justify-content-center text-center">
      <div class="col-lg-8">
        <!-- Eyebrow label -->
        <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-4" style="background:var(--bs-tertiary-bg);border:1px solid var(--bs-border-color);font-size:.78rem;font-weight:500;">
          <span style="width:6px;height:6px;border-radius:50%;background:var(--accent);display:inline-block;"></span>
          Baru: Fitur X tersedia sekarang
        </div>
        <h1 style="font-family:var(--bs-heading-font);font-weight:700;font-size:clamp(2rem,5vw,3.5rem);line-height:1.1;margin-bottom:1.25rem;">
          Tagline Produk<br>
          <span style="color:var(--accent);">yang Berkesan</span>
        </h1>
        <p class="lead mb-4" style="color:var(--bs-secondary-color);font-size:1.1rem;max-width:540px;margin:0 auto 2rem;">
          Deskripsi singkat produk yang langsung ke manfaat nyata, bukan deskripsi fitur teknis.
        </p>
        <div class="d-flex justify-content-center gap-3">
          <a href="#" class="btn btn-primary px-4 py-2">Coba Gratis 14 Hari</a>
          <a href="#" class="btn d-flex align-items-center gap-2" style="border:1px solid var(--bs-border-color);">
            <i class="bi bi-play-circle"></i> Lihat Demo
          </a>
        </div>
        <p class="mt-3" style="font-size:.78rem;color:var(--bs-secondary-color);">Tanpa kartu kredit · Batal kapan saja</p>
      </div>
    </div>
    <!-- Screenshot/preview produk — pakai kotak placeholder atau screenshot nyata -->
    <div class="row justify-content-center mt-5">
      <div class="col-lg-10">
        <div style="background:var(--bs-tertiary-bg);border:1px solid var(--bs-border-color);border-radius:12px;height:400px;display:flex;align-items:center;justify-content:center;color:var(--bs-secondary-color);">
          Screenshot / Preview Produk
        </div>
      </div>
    </div>
  </div>
</section>
```

---

## 3. Settings / Profile Layout

```html
<div class="container-lg py-4">
  <!-- Page header -->
  <div class="d-flex align-items-center justify-content-between mb-4">
    <div>
      <h4 class="mb-0" style="font-family:var(--bs-heading-font);">Pengaturan Akun</h4>
      <p class="text-body-secondary mb-0" style="font-size:.85rem;">Kelola profil dan preferensi akun Anda</p>
    </div>
  </div>
  
  <div class="row g-4">
    <!-- Settings sidebar nav -->
    <div class="col-md-3">
      <div class="list-group list-group-flush" style="border:1px solid var(--bs-border-color);border-radius:8px;overflow:hidden;">
        <a href="#" class="list-group-item list-group-item-action d-flex align-items-center gap-2 active py-2" style="font-size:.875rem;">
          <i class="bi bi-person"></i> Profil
        </a>
        <a href="#" class="list-group-item list-group-item-action d-flex align-items-center gap-2 py-2" style="font-size:.875rem;">
          <i class="bi bi-shield-lock"></i> Keamanan
        </a>
        <a href="#" class="list-group-item list-group-item-action d-flex align-items-center gap-2 py-2" style="font-size:.875rem;">
          <i class="bi bi-bell"></i> Notifikasi
        </a>
        <a href="#" class="list-group-item list-group-item-action d-flex align-items-center gap-2 py-2" style="font-size:.875rem;">
          <i class="bi bi-credit-card"></i> Billing
        </a>
        <a href="#" class="list-group-item list-group-item-action d-flex align-items-center gap-2 py-2" style="font-size:.875rem;">
          <i class="bi bi-people"></i> Tim
        </a>
      </div>
    </div>
    
    <!-- Settings content -->
    <div class="col-md-9">
      <div style="border:1px solid var(--bs-border-color);border-radius:8px;overflow:hidden;">
        <div class="px-4 py-3" style="border-bottom:1px solid var(--bs-border-color);">
          <h6 class="mb-0" style="font-family:var(--bs-heading-font);">Informasi Profil</h6>
        </div>
        <div class="p-4">
          <!-- Form settings -->
        </div>
        <div class="px-4 py-3 d-flex justify-content-end gap-2" style="border-top:1px solid var(--bs-border-color);background:var(--bs-secondary-bg);">
          <button class="btn btn-sm" style="border:1px solid var(--bs-border-color);">Batal</button>
          <button class="btn btn-sm btn-primary">Simpan Perubahan</button>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

## 4. Auth Page (Login/Register)

```html
<div class="d-flex" style="min-height:100vh;">
  <!-- Left: Branding panel (untuk desktop) -->
  <div class="d-none d-lg-flex flex-column justify-content-between p-5 col-lg-5" style="background:#0F1117;color:#fff;">
    <div>
      <div class="d-flex align-items-center gap-2">
        <div style="width:24px;height:24px;background:var(--accent);border-radius:5px;"></div>
        <span style="font-family:var(--bs-heading-font);font-weight:700;">NamaProduk</span>
      </div>
    </div>
    <blockquote class="blockquote">
      <p style="font-size:1.25rem;line-height:1.5;color:#E5E7EB;">"Testimoni singkat pelanggan yang memberikan kesan kepercayaan."</p>
      <footer class="blockquote-footer mt-3" style="color:#9CA3AF;">
        <strong style="color:#D1D5DB;">Nama Pelanggan</strong> — Jabatan, Perusahaan
      </footer>
    </blockquote>
    <div style="font-size:.75rem;color:#6B7280;">© 2025 NamaProduk · Privasi · Syarat</div>
  </div>
  
  <!-- Right: Form -->
  <div class="flex-grow-1 d-flex align-items-center justify-content-center p-4" style="background:var(--bs-body-bg);">
    <div style="width:100%;max-width:400px;">
      <h4 class="mb-1" style="font-family:var(--bs-heading-font);">Masuk ke akun Anda</h4>
      <p class="text-body-secondary mb-4" style="font-size:.875rem;">Belum punya akun? <a href="#" style="color:var(--accent);">Daftar gratis</a></p>
      <!-- Form fields -->
      <div class="mb-3">
        <label class="form-label" style="font-size:.85rem;font-weight:500;">Email</label>
        <input type="email" class="form-control" placeholder="nama@perusahaan.com">
      </div>
      <div class="mb-4">
        <div class="d-flex justify-content-between">
          <label class="form-label" style="font-size:.85rem;font-weight:500;">Password</label>
          <a href="#" style="font-size:.8rem;color:var(--accent);">Lupa password?</a>
        </div>
        <input type="password" class="form-control">
      </div>
      <button class="btn btn-primary w-100">Masuk</button>
    </div>
  </div>
</div>
```
