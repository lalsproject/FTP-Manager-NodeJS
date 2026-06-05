# Komponen SaaS — Snippet Siap Pakai

## 1. Stat Cards (Metric Overview)

```html
<div class="row g-3 mb-4">
  <!-- Stat Card -->
  <div class="col-sm-6 col-xl-3">
    <div style="background:#fff;border:1px solid var(--bs-border-color);border-radius:8px;padding:1.25rem;">
      <div class="d-flex align-items-center justify-content-between mb-2">
        <span style="font-size:.8rem;font-weight:500;color:var(--bs-secondary-color);">Total Pendapatan</span>
        <div style="width:32px;height:32px;border-radius:6px;background:rgba(16,185,129,.1);display:flex;align-items:center;justify-content:center;">
          <i class="bi bi-currency-dollar" style="color:#10B981;font-size:.9rem;"></i>
        </div>
      </div>
      <div style="font-size:1.75rem;font-weight:700;font-family:var(--bs-heading-font);line-height:1;">Rp 48,2M</div>
      <div class="mt-1 d-flex align-items-center gap-1">
        <span style="font-size:.75rem;color:#10B981;font-weight:500;">
          <i class="bi bi-arrow-up-short"></i>+12%
        </span>
        <span style="font-size:.72rem;color:var(--bs-secondary-color);">vs bulan lalu</span>
      </div>
    </div>
  </div>
  <!-- Repeat untuk metrik lain -->
</div>
```

---

## 2. Data Table (Wajib Ada di SaaS)

```html
<div style="border:1px solid var(--bs-border-color);border-radius:8px;overflow:hidden;">
  <!-- Table header / toolbar -->
  <div class="d-flex align-items-center justify-content-between px-4 py-3" style="border-bottom:1px solid var(--bs-border-color);">
    <div>
      <h6 class="mb-0" style="font-family:var(--bs-heading-font);">Daftar Pelanggan</h6>
      <span style="font-size:.75rem;color:var(--bs-secondary-color);">247 total</span>
    </div>
    <div class="d-flex gap-2">
      <div class="input-group input-group-sm" style="width:200px;">
        <span class="input-group-text" style="background:transparent;border-color:var(--bs-border-color);">
          <i class="bi bi-search" style="font-size:.8rem;"></i>
        </span>
        <input type="text" class="form-control form-control-sm" placeholder="Cari..." style="border-color:var(--bs-border-color);">
      </div>
      <button class="btn btn-sm d-flex align-items-center gap-1" style="border:1px solid var(--bs-border-color);font-size:.8rem;">
        <i class="bi bi-funnel"></i> Filter
      </button>
      <button class="btn btn-sm d-flex align-items-center gap-1" style="border:1px solid var(--bs-border-color);font-size:.8rem;">
        <i class="bi bi-download"></i> Export
      </button>
    </div>
  </div>
  
  <!-- Table -->
  <div class="table-responsive">
    <table class="table table-hover mb-0" style="font-size:.875rem;">
      <thead>
        <tr style="background:var(--bs-secondary-bg);">
          <th style="font-weight:500;font-size:.75rem;color:var(--bs-secondary-color);text-transform:uppercase;letter-spacing:.04em;border-bottom-color:var(--bs-border-color);padding:.75rem 1rem;">
            <div class="d-flex align-items-center gap-1">
              <input type="checkbox" class="form-check-input form-check-input-sm" style="margin:0;">
            </div>
          </th>
          <th style="font-weight:500;font-size:.75rem;color:var(--bs-secondary-color);text-transform:uppercase;letter-spacing:.04em;border-bottom-color:var(--bs-border-color);padding:.75rem 1rem;">Nama</th>
          <th style="font-weight:500;font-size:.75rem;color:var(--bs-secondary-color);text-transform:uppercase;letter-spacing:.04em;border-bottom-color:var(--bs-border-color);padding:.75rem 1rem;">Status</th>
          <th style="font-weight:500;font-size:.75rem;color:var(--bs-secondary-color);text-transform:uppercase;letter-spacing:.04em;border-bottom-color:var(--bs-border-color);padding:.75rem 1rem;">Paket</th>
          <th style="font-weight:500;font-size:.75rem;color:var(--bs-secondary-color);text-transform:uppercase;letter-spacing:.04em;border-bottom-color:var(--bs-border-color);padding:.75rem 1rem;">Bergabung</th>
          <th style="font-weight:500;font-size:.75rem;color:var(--bs-secondary-color);text-transform:uppercase;letter-spacing:.04em;border-bottom-color:var(--bs-border-color);padding:.75rem 1rem;"></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="padding:.75rem 1rem;border-bottom-color:var(--bs-border-color);">
            <input type="checkbox" class="form-check-input">
          </td>
          <td style="padding:.75rem 1rem;border-bottom-color:var(--bs-border-color);">
            <div class="d-flex align-items-center gap-2">
              <div style="width:28px;height:28px;border-radius:50%;background:#4F46E5;display:flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:600;color:#fff;flex-shrink:0;">AS</div>
              <div>
                <div style="font-weight:500;">Andi Santoso</div>
                <div style="font-size:.75rem;color:var(--bs-secondary-color);">andi@startup.id</div>
              </div>
            </div>
          </td>
          <td style="padding:.75rem 1rem;border-bottom-color:var(--bs-border-color);">
            <span style="display:inline-flex;align-items:center;gap:4px;font-size:.72rem;font-weight:600;padding:2px 8px;border-radius:100px;background:rgba(16,185,129,.1);color:#059669;">
              <span style="width:5px;height:5px;border-radius:50%;background:#10B981;"></span>
              Aktif
            </span>
          </td>
          <td style="padding:.75rem 1rem;border-bottom-color:var(--bs-border-color);font-size:.8rem;">Pro</td>
          <td style="padding:.75rem 1rem;border-bottom-color:var(--bs-border-color);font-size:.8rem;color:var(--bs-secondary-color);">12 Jan 2025</td>
          <td style="padding:.75rem 1rem;border-bottom-color:var(--bs-border-color);">
            <div class="dropdown">
              <button class="btn btn-sm p-0" data-bs-toggle="dropdown" style="background:transparent;border:none;">
                <i class="bi bi-three-dots" style="color:var(--bs-secondary-color);"></i>
              </button>
              <ul class="dropdown-menu dropdown-menu-end shadow-sm" style="font-size:.8rem;border-color:var(--bs-border-color);">
                <li><a class="dropdown-item" href="#">Lihat Detail</a></li>
                <li><a class="dropdown-item" href="#">Edit</a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item text-danger" href="#">Hapus</a></li>
              </ul>
            </div>
          </td>
        </tr>
        <!-- Tambah baris lainnya -->
      </tbody>
    </table>
  </div>
  
  <!-- Pagination -->
  <div class="d-flex align-items-center justify-content-between px-4 py-3" style="border-top:1px solid var(--bs-border-color);">
    <span style="font-size:.78rem;color:var(--bs-secondary-color);">Menampilkan 1–10 dari 247 data</span>
    <div class="d-flex gap-1">
      <button class="btn btn-sm" style="border:1px solid var(--bs-border-color);font-size:.8rem;" disabled>
        <i class="bi bi-chevron-left"></i>
      </button>
      <button class="btn btn-sm btn-primary" style="font-size:.8rem;">1</button>
      <button class="btn btn-sm" style="border:1px solid var(--bs-border-color);font-size:.8rem;">2</button>
      <button class="btn btn-sm" style="border:1px solid var(--bs-border-color);font-size:.8rem;">3</button>
      <button class="btn btn-sm" style="border:1px solid var(--bs-border-color);font-size:.8rem;">
        <i class="bi bi-chevron-right"></i>
      </button>
    </div>
  </div>
</div>
```

---

## 3. Status Badge Variants

```html
<!-- Aktif / Sukses -->
<span class="saas-badge saas-badge-success">Aktif</span>

<!-- Pending / Warning -->
<span class="saas-badge saas-badge-warning">Pending</span>

<!-- Error / Gagal -->
<span class="saas-badge saas-badge-danger">Gagal</span>

<!-- Info / Netral -->
<span class="saas-badge saas-badge-info">Draft</span>

<!-- Nonaktif / Abu -->
<span class="saas-badge saas-badge-neutral">Nonaktif</span>

<style>
.saas-badge {
  display: inline-flex; align-items: center; gap: 4px;
  font-size: .7rem; font-weight: 600; padding: 2px 8px;
  border-radius: 100px; white-space: nowrap;
}
.saas-badge::before {
  content:''; width:5px; height:5px;
  border-radius:50%; display:inline-block; flex-shrink:0;
}
.saas-badge-success  { background:rgba(16,185,129,.1); color:#065F46; }
.saas-badge-success::before  { background:#10B981; }
.saas-badge-warning  { background:rgba(245,158,11,.1); color:#92400E; }
.saas-badge-warning::before  { background:#F59E0B; }
.saas-badge-danger   { background:rgba(239,68,68,.1);  color:#991B1B; }
.saas-badge-danger::before   { background:#EF4444; }
.saas-badge-info     { background:rgba(99,102,241,.1); color:#3730A3; }
.saas-badge-info::before     { background:#6366F1; }
.saas-badge-neutral  { background:rgba(107,114,128,.1); color:#374151; }
.saas-badge-neutral::before  { background:#9CA3AF; }
</style>
```

---

## 4. Empty State (Sering Lupa, Tapi Penting)

```html
<div class="text-center py-5" style="color:var(--bs-secondary-color);">
  <div style="width:56px;height:56px;border-radius:12px;background:var(--bs-secondary-bg);border:1px solid var(--bs-border-color);display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;">
    <i class="bi bi-inbox" style="font-size:1.5rem;color:var(--bs-tertiary-color);"></i>
  </div>
  <h6 style="font-family:var(--bs-heading-font);">Belum ada data</h6>
  <p style="font-size:.85rem;max-width:280px;margin:0 auto .75rem .25rem;">Mulai dengan menambahkan item pertama Anda.</p>
  <button class="btn btn-sm btn-primary d-inline-flex align-items-center gap-1">
    <i class="bi bi-plus"></i> Tambah Item
  </button>
</div>
```

---

## 5. Page Header dengan Action Buttons

```html
<div class="d-flex align-items-start justify-content-between mb-4">
  <div>
    <h5 class="mb-1" style="font-family:var(--bs-heading-font);">Judul Halaman</h5>
    <p class="mb-0 text-body-secondary" style="font-size:.85rem;">Deskripsi singkat halaman ini dan apa yang bisa dilakukan.</p>
  </div>
  <div class="d-flex gap-2 flex-shrink-0 ms-3">
    <button class="btn btn-sm d-flex align-items-center gap-1" style="border:1px solid var(--bs-border-color);font-size:.85rem;">
      <i class="bi bi-download"></i> Export
    </button>
    <button class="btn btn-sm btn-primary d-flex align-items-center gap-1">
      <i class="bi bi-plus"></i> Tambah
    </button>
  </div>
</div>
```

---

## 6. Tab Navigation (Untuk Sub-halaman)

```html
<ul class="nav mb-4" style="border-bottom:1px solid var(--bs-border-color);gap:.25rem;">
  <li class="nav-item">
    <a class="nav-link saas-tab active px-3 py-2" href="#">Overview</a>
  </li>
  <li class="nav-item">
    <a class="nav-link saas-tab px-3 py-2" href="#">Anggota</a>
  </li>
  <li class="nav-item">
    <a class="nav-link saas-tab px-3 py-2" href="#">Pengaturan</a>
  </li>
</ul>

<style>
.saas-tab {
  font-size: .875rem; color: var(--bs-secondary-color);
  border-bottom: 2px solid transparent; border-radius: 0;
  margin-bottom: -1px; padding-bottom: calc(.5rem - 2px);
  text-decoration: none; transition: color .15s, border-color .15s;
}
.saas-tab:hover { color: var(--bs-body-color); }
.saas-tab.active {
  color: var(--bs-primary);
  border-bottom-color: var(--bs-primary);
  font-weight: 500;
}
</style>
```

---

## 7. Alert / Notification Bar

```html
<!-- Info alert — untuk announcement atau tips -->
<div class="d-flex align-items-start gap-3 p-3 mb-4 rounded" style="background:rgba(99,102,241,.06);border:1px solid rgba(99,102,241,.2);">
  <i class="bi bi-info-circle-fill mt-1" style="color:#6366F1;flex-shrink:0;"></i>
  <div style="flex:1;">
    <div style="font-size:.85rem;font-weight:500;">Judul notifikasi</div>
    <div style="font-size:.8rem;color:var(--bs-secondary-color);">Deskripsi lebih panjang dari notifikasi ini jika diperlukan.</div>
  </div>
  <button class="btn-close btn-sm" style="flex-shrink:0;"></button>
</div>

<!-- Warning alert -->
<div class="d-flex align-items-start gap-3 p-3 mb-4 rounded" style="background:rgba(245,158,11,.06);border:1px solid rgba(245,158,11,.2);">
  <i class="bi bi-exclamation-triangle-fill mt-1" style="color:#F59E0B;flex-shrink:0;"></i>
  <div style="flex:1;">
    <div style="font-size:.85rem;font-weight:500;">Perhatian</div>
    <div style="font-size:.8rem;color:var(--bs-secondary-color);">Akun Anda akan kedaluwarsa dalam 3 hari.</div>
  </div>
</div>
```

---

## 8. Form Section (Settings-style)

```html
<div style="border:1px solid var(--bs-border-color);border-radius:8px;overflow:hidden;margin-bottom:1.5rem;">
  <!-- Section header -->
  <div class="px-4 py-3 d-flex align-items-center justify-content-between" style="border-bottom:1px solid var(--bs-border-color);">
    <div>
      <h6 class="mb-0" style="font-family:var(--bs-heading-font);font-size:.9rem;">Informasi Dasar</h6>
      <span style="font-size:.75rem;color:var(--bs-secondary-color);">Digunakan di profil publik Anda</span>
    </div>
  </div>
  <!-- Form rows — setiap row = satu setting -->
  <div class="px-4 py-3" style="border-bottom:1px solid var(--bs-border-color);">
    <div class="row align-items-start g-3">
      <div class="col-md-4">
        <label style="font-size:.85rem;font-weight:500;color:var(--bs-body-color);">Nama Lengkap</label>
        <div style="font-size:.78rem;color:var(--bs-secondary-color);">Ditampilkan di profil dan invoiice.</div>
      </div>
      <div class="col-md-8">
        <input type="text" class="form-control form-control-sm" value="Budi Santoso" style="max-width:360px;">
      </div>
    </div>
  </div>
  <div class="px-4 py-3" style="border-bottom:1px solid var(--bs-border-color);">
    <div class="row align-items-start g-3">
      <div class="col-md-4">
        <label style="font-size:.85rem;font-weight:500;color:var(--bs-body-color);">Alamat Email</label>
        <div style="font-size:.78rem;color:var(--bs-secondary-color);">Untuk login dan notifikasi.</div>
      </div>
      <div class="col-md-8">
        <input type="email" class="form-control form-control-sm" value="budi@perusahaan.com" style="max-width:360px;">
      </div>
    </div>
  </div>
  <!-- Footer actions -->
  <div class="px-4 py-3 d-flex justify-content-end gap-2" style="background:var(--bs-secondary-bg);">
    <button class="btn btn-sm" style="border:1px solid var(--bs-border-color);">Batal</button>
    <button class="btn btn-sm btn-primary">Simpan Perubahan</button>
  </div>
</div>
```

---

## 9. Pricing Table (Anti-Generik)

```html
<div class="row g-4 justify-content-center">
  <!-- Plan Free -->
  <div class="col-md-4">
    <div style="border:1px solid var(--bs-border-color);border-radius:10px;padding:1.75rem;height:100%;">
      <div style="font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--bs-secondary-color);margin-bottom:.75rem;">Gratis</div>
      <div style="font-family:var(--bs-heading-font);font-size:2rem;font-weight:700;line-height:1;">Rp 0</div>
      <div style="font-size:.8rem;color:var(--bs-secondary-color);margin:.25rem 0 1.25rem;">Selamanya</div>
      <div style="height:1px;background:var(--bs-border-color);margin:1.25rem 0;"></div>
      <ul style="list-style:none;padding:0;margin:0 0 1.5rem;display:flex;flex-direction:column;gap:.6rem;">
        <li class="d-flex align-items-center gap-2" style="font-size:.85rem;">
          <i class="bi bi-check2" style="color:#10B981;flex-shrink:0;"></i> 3 proyek aktif
        </li>
        <li class="d-flex align-items-center gap-2" style="font-size:.85rem;">
          <i class="bi bi-check2" style="color:#10B981;flex-shrink:0;"></i> 5 anggota tim
        </li>
        <li class="d-flex align-items-center gap-2" style="font-size:.85rem;color:var(--bs-secondary-color);">
          <i class="bi bi-x" style="flex-shrink:0;"></i> API access
        </li>
      </ul>
      <button class="btn w-100" style="border:1px solid var(--bs-border-color);font-size:.875rem;">Mulai Gratis</button>
    </div>
  </div>
  
  <!-- Plan Pro (Recommended) -->
  <div class="col-md-4">
    <div style="border:2px solid var(--accent);border-radius:10px;padding:1.75rem;height:100%;position:relative;">
      <div style="position:absolute;top:-1px;right:1.5rem;background:var(--accent);color:#fff;font-size:.65rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 10px;border-radius:0 0 6px 6px;">Populer</div>
      <div style="font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);margin-bottom:.75rem;">Pro</div>
      <div style="font-family:var(--bs-heading-font);font-size:2rem;font-weight:700;line-height:1;">Rp 299K</div>
      <div style="font-size:.8rem;color:var(--bs-secondary-color);margin:.25rem 0 1.25rem;">/bulan per pengguna</div>
      <div style="height:1px;background:var(--bs-border-color);margin:1.25rem 0;"></div>
      <ul style="list-style:none;padding:0;margin:0 0 1.5rem;display:flex;flex-direction:column;gap:.6rem;">
        <li class="d-flex align-items-center gap-2" style="font-size:.85rem;">
          <i class="bi bi-check2" style="color:#10B981;flex-shrink:0;"></i> Proyek tak terbatas
        </li>
        <li class="d-flex align-items-center gap-2" style="font-size:.85rem;">
          <i class="bi bi-check2" style="color:#10B981;flex-shrink:0;"></i> 50 anggota tim
        </li>
        <li class="d-flex align-items-center gap-2" style="font-size:.85rem;">
          <i class="bi bi-check2" style="color:#10B981;flex-shrink:0;"></i> API access penuh
        </li>
      </ul>
      <button class="btn w-100 btn-primary" style="font-size:.875rem;">Mulai Pro</button>
    </div>
  </div>
</div>
```
