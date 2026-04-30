# 💍 Undangan Pernikahan Digital - Raka & Dinda

Website undangan pernikahan modern dengan desain elegan dan fitur lengkap, cocok untuk anak muda dan siap di-deploy ke GitHub Pages secara gratis.

## ✨ Fitur

- 📱 **Responsive Design** - Tampilan optimal di mobile, tablet, dan desktop
- 🎵 **Background Music** - Musik latar dengan tombol kontrol
- ⏰ **Countdown Timer** - Hitung mundur menuju hari pernikahan
- 📖 **Love Story Timeline** - Perjalanan cinta pasangan
- 📍 **Event Details** - Detail acara dengan Google Maps
- 🖼️ **Photo Gallery** - Galeri foto dengan lightbox
- 📝 **RSVP Online** - Form konfirmasi kehadiran via Formspree
- 💳 **Digital Gift** - Amplop digital dengan salin nomor rekening
- 🎨 **Modern Animations** - Animasi scroll dengan AOS library

## 🚀 Cara Deploy ke GitHub Pages

### 1. Buat Repository di GitHub

1. Login ke [GitHub](https://github.com)
2. Klik tombol **New Repository** (+)
3. Isi nama repository: `wedding-invitation` (atau nama lain)
4. Pilih **Public**
5. Klik **Create repository**

### 2. Upload File ke GitHub

**Cara 1: Via Web (Paling Mudah)**

1. Di halaman repository baru, klik **uploading an existing file**
2. Drag & drop semua file project ini (index.html, css/, js/)
3. Klik **Commit changes**

**Cara 2: Via Git Command Line**

```bash
# Inisialisasi git
git init

# Tambahkan semua file
git add .

# Commit
git commit -m "Initial commit"

# Tambahkan remote repository (ganti USERNAME dengan username GitHub Anda)
git remote add origin https://github.com/USERNAME/wedding-invitation.git

# Push ke GitHub
git branch -M main
git push -u origin main
```

### 3. Aktifkan GitHub Pages

1. Di repository GitHub, klik tab **Settings**
2. Scroll ke bawah ke bagian **Pages** (atau klik "Pages" di sidebar kiri)
3. Di bagian **Source**, pilih branch: **main**
4. Klik **Save**
5. Tunggu 1-2 menit, lalu akses link yang muncul (contoh: `https://username.github.io/wedding-invitation`)

## 📝 Cara Menyesuaikan Konten

### Ganti Nama Mempelai

Edit file `index.html`, cari teks:

- `Raka` → ganti dengan nama mempelai pria
- `Dinda` → ganti dengan nama mempelai wanita

### Ganti Tanggal Pernikahan

Edit file `js/main.js`, cari baris:

```javascript
const weddingDate = new Date("2025-02-15T08:00:00").getTime();
```

Ubah tanggal sesuai kebutuhan (format: YYYY-MM-DDTHH:MM:SS)

### Ganti Foto

Ganti URL foto di `index.html` dengan foto Anda sendiri. Upload foto ke hosting gambar (imgur, Google Photos, dll) dan ambil link direct-nya.

### Ganti Nomor Rekening

Edit di bagian **Digital Gift** di `index.html`:

- Ganti nomor rekening di `<p class="account-number">`
- Ganti nama pemilik rekening di `<p class="account-name">`

### Setup RSVP (Formspree)

1. Daftar di [Formspree.io](https://formspree.io) (gratis)
2. Buat form baru
3. Ganti `YOUR_FORM_ID` di `index.html` dengan ID form Anda:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST"></form>
```

### Ganti Background Music

Ganti URL audio di `index.html`:

```html
<audio id="bg-music" loop>
  <source src="URL_MUSIK_ANDA.mp3" type="audio/mpeg" />
</audio>
```

## 🎨 Kustomisasi Warna

Edit file `css/style.css`, ubah nilai CSS variables di bagian `:root`:

```css
:root {
  --primary: #c9a96e; /* Warna emas utama */
  --primary-dark: #b08d55; /* Warna emas gelap */
  --secondary: #2c3e50; /* Warna biru tua */
  --accent: #e8d5b7; /* Warna krem */
}
```

## 📂 Struktur File

```
wedding-invitation/
├── index.html          # Halaman utama
├── css/
│   └── style.css       # Stylesheet
├── js/
│   └── main.js         # JavaScript
└── README.md           # Dokumentasi ini
```

## 🛠️ Tech Stack

- HTML5
- CSS3 (Custom Properties, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- [AOS](https://michalsnik.github.io/aos/) - Animate On Scroll
- [FontAwesome](https://fontawesome.com/) - Icons
- [Google Fonts](https://fonts.google.com/) - Typography
- [Formspree](https://formspree.io/) - Form handling

## 📱 Preview

Buka file `index.html` di browser untuk melihat preview lokal.

## 💡 Tips

- Gunakan gambar dengan rasio 3:2 untuk gallery
- Foto couple idealnya 1:1 (square) untuk tampilan terbaik
- Optimasi gambar sebelum upload (compress dengan [TinyPNG](https://tinypng.com/))
- Test di berbagai device sebelum share ke tamu

## 📄 Lisensi

Free to use for personal wedding invitation. Not for commercial use.

---

Dibuat dengan ❤️ untuk pasangan Raka & Dinda
