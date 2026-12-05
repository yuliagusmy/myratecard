# Panduan Deploy MyRateCard ke VPS (myratecard.web.id)

Panduan ini menyiapkan `myratecard.web.id` secara self-hosted di VPS dengan **PostgreSQL 16**, **Better Auth (Google OAuth)**, penyimpanan foto lokal persisten, dan **HTTPS otomatis**.

## 1. Arahkan DNS Domain `myratecard.web.id`

Di panel DNS registrar domain kamu (mis. Cloudflare / Niagahoster / DomaiNesia):
- Tambah `A Record` untuk `@` -> `IP_VPS_KAMU`
- Tambah `A Record` untuk `www` -> `IP_VPS_KAMU`

## 2. Buat Kredensial Google OAuth (Gratis)

1. Buka [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
2. Buat project baru (mis. `MyRateCard`).
3. Masuk ke **Google Auth Platform / OAuth consent screen**:
   - App name: `MyRateCard`
   - User type: `External`
   - Authorized domain: `myratecard.web.id`
   - Privacy Policy URL: `https://myratecard.web.id/privacy`
   - Terms of Service URL: `https://myratecard.web.id/terms`
   - Publish App ke status **In production** supaya semua akun Google teman-temanmu bisa login.
4. Masuk ke **Credentials -> Create Credentials -> OAuth client ID**:
   - Application type: **Web application**
   - Authorized JavaScript origins:
     - `https://myratecard.web.id`
     - `http://localhost:3000` (opsional untuk tes lokal)
   - Authorized redirect URIs:
     - `https://myratecard.web.id/api/auth/callback/google`
     - `http://localhost:3000/api/auth/callback/google` (opsional untuk tes lokal)
5. Salin **Client ID** dan **Client Secret**.

## 3. Siapkan `.env` di VPS

Clone repo ke VPS lalu buat file `.env`:

```bash
cp .env.example .env
nano .env
```

Isi dengan nilai produksi:

```env
POSTGRES_USER=myratecard
POSTGRES_PASSWORD=ganti_password_db_yang_panjang_dan_kuat
POSTGRES_DB=myratecard

BETTER_AUTH_SECRET=hasil_dari_openssl_rand_base64_32
BETTER_AUTH_URL=https://myratecard.web.id
NEXT_PUBLIC_APP_URL=https://myratecard.web.id

GOOGLE_CLIENT_ID=xxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxx
```

> Generate `BETTER_AUTH_SECRET` cepat di terminal VPS:
> ```bash
> openssl rand -base64 32
> ```

## 4. Jalankan dengan Docker Compose

### Opsi A: VPS belum menjalankan Nginx/Apache di port 80/443 (Paling Cepat - HTTPS Otomatis via Caddy)

```bash
docker compose --profile with-caddy up -d --build
```

Caddy otomatis mengurus sertifikat SSL Let's Encrypt untuk `https://myratecard.web.id`, dan PostgreSQL otomatis menjalankan `sql/init.sql` saat pertama kali nyala.

### Opsi B: VPS sudah menjalankan Nginx / Reverse Proxy lain

Jalankan hanya `postgres` dan `app` (port `127.0.0.1:3000`):

```bash
docker compose up -d --build
```

Lalu tambahkan server block Nginx berikut:

```nginx
server {
    listen 80;
    server_name myratecard.web.id www.myratecard.web.id;

    client_max_body_size 5M;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Pasang SSL dengan Certbot:

```bash
sudo certbot --nginx -d myratecard.web.id -d www.myratecard.web.id
```

## 5. Cek Kesehatan Server

Setelah jalan, verifikasi dua endpoint berikut:
- `https://myratecard.web.id/api/health` -> harus mengembalikan `{"status":"ok","database":"connected"}`
- `https://myratecard.web.id/api/auth/ok` -> harus mengembalikan `{"ok":true}`
- `https://myratecard.web.id/demo` -> halaman demo interaktif dengan 6 tema KOL
