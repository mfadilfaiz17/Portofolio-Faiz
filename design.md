# Design System - Neo-Brutalism Tenang

Panduan desain untuk portofolio Faiz. Tujuannya: tetap tegas ala neo-brutalism (border tebal, shadow keras, blok warna), tetapi warnanya lembut sehingga nyaman di mata, baik di tema terang maupun gelap.

---

## 1. Prinsip

1. **Border tebal, sudut tajam.** Border 3px, radius 0 (kecuali tombol bulat seperti toggle tema).
2. **Shadow keras tanpa blur.** Offset 4-6px, satu warna solid.
3. **Warna pastel hangat, bukan neon.** Saturasi diturunkan agar tidak melelahkan mata.
4. **Satu aksen utama** (terracotta) untuk judul, tautan, dan state aktif. Warna lain hanya untuk blok latar.
5. **Teks selalu kontras.** Teks gelap di atas blok pastel, teks krem di atas latar gelap.
6. **Semua komponen mengikuti tema.** Tidak ada warna yang di-hardcode (mis. `#ffffff`) di komponen. Gunakan variabel CSS.

---

## 2. Palet Warna

### Tema Terang

| Token | Hex | Pemakaian |
|---|---|---|
| `--bg-color` | `#f4f0ea` | Latar halaman (krem) |
| `--surface` | `#fffaf0` | Kartu, footer, input |
| `--text-color` | `#1a1a1a` | Teks utama |
| `--text-muted` | `#555555` | Teks sekunder |
| `--border-color` | `#1a1a1a` | Border dan shadow |
| `--primary-color` | `#e0653c` | Aksen utama (terracotta) |
| `--accent-butter` | `#f2d675` | Header, form, modal |
| `--accent-sage` | `#9fd3c7` | Marquee, tile, filter |
| `--accent-rose` | `#e8a6c8` | Frame foto, hover |
| `--accent-lime` | `#c9dc8a` | Tombol sosial, slider |

### Tema Gelap

| Token | Hex | Pemakaian |
|---|---|---|
| `--bg-color` | `#15140f` | Latar halaman (hitam hangat, bukan hitam murni) |
| `--surface` | `#1f1d17` | Footer, area gelap sekunder |
| `--text-color` | `#f5f2ea` | Teks utama (krem) |
| `--text-muted` | `#b8b3a6` | Teks sekunder |
| `--border-color` | `#f5f2ea` | Border pada elemen di atas latar gelap |
| `--shadow-c` | `#f5f2ea` | Shadow keras (krem agar terlihat) |
| `--primary-color` | `#e8875f` | Aksen utama, sedikit lebih terang |
| `--accent-butter` | `#e6c75c` | Header, form, modal |
| `--accent-sage` | `#7fc4b8` | Marquee, tile, filter |
| `--accent-rose` | `#d98fb8` | Frame foto, hover |
| `--accent-lime` | `#b5c96a` | Tombol sosial, slider |

Catatan: blok pastel di tema gelap tetap berteks `#14130e` (hampir hitam). Kombinasi ini memenuhi kontras WCAG AA (minimal 4.5:1).

### Contoh Variabel CSS

```css
:root {
    --bg-color: #f4f0ea;
    --surface: #fffaf0;
    --footer-bg: var(--surface);
    --text-color: #1a1a1a;
    --text-muted: #555555;
    --border-color: #1a1a1a;
    --shadow-c: #1a1a1a;
    --primary-color: #e0653c;
}

body.dark-mode {
    --bg-color: #15140f;
    --surface: #1f1d17;
    --footer-bg: #15140f;
    --text-color: #f5f2ea;
    --text-muted: #b8b3a6;
    --border-color: #f5f2ea;
    --shadow-c: #f5f2ea;
    --primary-color: #e8875f;
}
```

---

## 3. Tipografi

- Font: **Space Grotesk**, fallback `sans-serif`.
- Judul (h1-h3): bold 700, uppercase, `letter-spacing: 1px`.
- Teks isi: 400-500, `line-height: 1.6`.
- Ukuran dasar 16px. Jangan di bawah 14px untuk teks yang dibaca.
- Teks panjang dibatasi lebar sekitar 65-75 karakter per baris.

---

## 4. Komponen

### Border dan Shadow
- Border: `3px solid var(--border-color)`.
- Shadow: `6px 6px 0 var(--shadow-c)`. Di mobile 3-4px.
- Hover: geser `translate(-2px, -2px)` dan perbesar shadow ke 8-10px.
- Active: kembali ke posisi awal (kesan ditekan).

### Tombol
- Padding minimal `12px 20px`, tinggi sentuh minimal 44px.
- Teks bold uppercase, kontras tinggi.
- Hover memakai warna aksen lain, bukan hanya perubahan shadow.

### Kartu Portofolio
- Warna selang-seling: butter, rose, sage, lime.
- Tag memakai latar surface agar terbaca.

### Footer
- Latar mengikuti tema (`--footer-bg`), border atas `3px`.
- Ikon sosial dan tautan memakai `--text-color`, hover memakai `--primary-color`.
- Teks hak cipta memakai `--text-muted`.
- Di mobile diberi `padding-bottom` ekstra (110px) agar tidak tertutup tombol melayang.

### Tombol Melayang (Tema dan Zora)
- Tombol tema: kiri bawah. Tombol Zora: kanan bawah.
- Keduanya `position: fixed` dengan `z-index` tinggi, jadi konten halaman harus memberi ruang di bawah (lihat Footer).
- Jangan menutupi tautan atau teks penting.

---

## 5. Aturan UI Web

### Aksesibilitas
1. **Kontras:** teks normal minimal 4.5:1, teks besar dan ikon minimal 3:1.
2. **Fokus terlihat:** semua elemen interaktif punya `:focus-visible` yang jelas, misalnya `outline: 3px solid var(--primary-color); outline-offset: 3px;`.
3. **Target sentuh:** minimal 44x44px.
4. **Semantik HTML:** gunakan `header`, `nav`, `main`, `section`, `footer`; satu `h1` per halaman; urutan heading berurutan.
5. **Teks alternatif:** semua `img` punya `alt` bermakna; ikon dekoratif diberi `aria-hidden="true"`.
6. **Tombol ikon** (tema, tutup, sosial) wajib punya `aria-label`.
7. **Bahasa:** atribut `lang` pada `html` mengikuti bahasa aktif.
8. **Jangan mengandalkan warna saja** untuk menyampaikan informasi.

### Tema
1. Tema awal mengikuti `prefers-color-scheme`, lalu pilihan pengguna disimpan di `localStorage`.
2. Terapkan kelas tema sebelum render pertama agar tidak berkedip (flash putih).
3. Peralihan tema memakai `transition: background-color .3s, color .3s`.
4. Tidak ada warna hardcode di komponen; semua lewat variabel.

### Responsif
1. Pendekatan mobile-friendly dengan breakpoint utama 768px dan 480px.
2. Tidak ada scroll horizontal (`overflow-x: hidden` hanya sebagai pengaman, bukan solusi).
3. Gambar: `max-width: 100%`, tentukan `width` dan `height` atau `aspect-ratio` untuk mencegah layout shift.
4. Grid kartu: 1 kolom di layar kecil, 2 di tablet, 3-4 di desktop.

### Gerak
1. Animasi singkat (0.2-0.3 detik).
2. Hormati `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
```

### Performa
1. Gambar memakai `loading="lazy"` kecuali yang di atas lipatan.
2. Kompres gambar (WebP/AVIF bila memungkinkan).
3. Muat font dengan `display=swap`.

---

## 6. Daftar Periksa Sebelum Rilis

- [ ] Tidak ada elemen yang tetap putih atau terang di tema gelap.
- [ ] Semua teks lolos kontras 4.5:1 di kedua tema.
- [ ] Footer, modal, form, dan chatbot terlihat benar di kedua tema.
- [ ] Tombol melayang tidak menutupi teks di mobile (320px, 375px, 414px).
- [ ] Navigasi keyboard (Tab) berfungsi dan fokus terlihat.
- [ ] Tombol ikon punya `aria-label`.
- [ ] Tidak ada scroll horizontal.
- [ ] Peralihan tema halus tanpa kedipan.
