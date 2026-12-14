# Gadget Store (independent storefront)

Website toko gadget independen dengan katalog hasil pengumpulan metadata produk, terhubung ke Supabase.

## Fitur yang tersedia
- Katalog 896 produk, pencarian, filter kategori/brand, dan halaman detail.
- Akun pelanggan: daftar, login, dan daftar pesanan.
- Keranjang lokal dan checkout ke database.
- Dashboard Admin di `/admin.html`: kelola produk, harga, stok, foto, banner, pesanan, dan identitas toko.
- Foto produk dapat diunggah ke Supabase Storage bucket `store-assets`.
- Akses admin divalidasi di database melalui `public.store_admins` dan kebijakan RLS; bukan sekadar menyembunyikan menu.
- Seluruh tautan katalog tetap di domain website independen.

## Backend
Project Supabase: `qqzksuioessohwiykoyr` (region Singapore).
Frontend memakai Supabase publishable key di `config.js`. Tidak ada service-role key di frontend.

Tabel terpisah berawalan `store_` digunakan agar data aplikasi lain di project Supabase tidak diubah:
`store_admins`, `store_customer_profiles`, `store_categories`, `store_products`, `store_banners`, `store_settings`, `store_orders`, `store_order_items`.

RLS aktif pada seluruh tabel toko. Admin hanya bisa mengelola data setelah UID mereka dimasukkan ke `store_admins`. Pelanggan hanya dapat melihat pesanan miliknya. Pembuatan pesanan memakai RPC yang menghitung ulang harga dari database dan trigger stok yang berjalan di schema non-exposed.

## Aktivasi Admin pertama
1. Buka `/account.html` dan daftar menggunakan email pemilik toko.
2. Verifikasi email jika Supabase meminta verifikasi.
3. Kirim alamat email yang digunakan kepada pengelola proyek untuk diberikan hak Admin satu kali.
4. Setelah diaktifkan, masuk ke `/admin.html` dengan email dan password yang sama.

SQL aktivasi yang dijalankan pemilik proyek setelah email diketahui:
```sql
insert into public.store_admins(user_id)
select id from auth.users where lower(email)=lower('EMAIL_PEMILIK')
on conflict (user_id) do nothing;
```
Jangan memberikan hak Admin lewat metadata pendaftaran yang dapat diubah pengguna.

## Catatan data katalog
896 produk diimpor dari crawl metadata. Data sumber tidak memiliki harga maupun stok. Karena itu seluruh produk dimulai dengan harga Rp0 dan stok 0; produk tidak dapat di-checkout sebelum Admin mengisi harga dan stok yang benar. Foto saat ini masih merujuk CDN gambar sumber dan dapat diganti lewat Dashboard Admin. Tidak ada harga atau stok yang dikarang.

## Deploy
Repository: https://github.com/1boutt/erafone-site
Branch: `main`. Jika Cloudflare Pages terhubung ke repository dan branch tersebut, commit baru akan memicu deployment otomatis. Status deployment publik perlu dikonfirmasi dari dashboard Cloudflare Pages.
