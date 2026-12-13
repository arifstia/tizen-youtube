# YouTube for Tizen — ar_sep build

Fork/kustomisasi YouTube untuk **Samsung Smart TV berbasis Tizen**. Proyek ini menambahkan ad-blocking dan fitur komunitas ke aplikasi YouTube TV; ini bukan aplikasi resmi Google.

| Detail | Nilai |
| --- | --- |
| Versi | 1.7.1 |
| Target | Samsung Tizen 5.5+ |
| Lisensi | [GPL-3.0-only](LICENSE) |
| Pembuat build/kustomisasi | [arifstia](https://github.com/arifstia) |

Mendukung Tizen 5.0+ (build ini menargetkan 5.5+). Proyek ini berawal dari [SushyDev/tizen-youtube](https://github.com/SushyDev/tizen-youtube), dengan atribusi dan lisensi proyek upstream dijelaskan di [`docs/README.md`](docs/README.md).

## Perubahan build 1.7.1

- Menambahkan jam digital lokal di sudut kanan atas; dapat dimatikan melalui **Settings → Display → Digital clock**.
- Memulai penanganan aksi menu setelan khusus setelah command resolver YouTube tersedia, tanpa menunggu video diputar.
- Memperkuat pemfilteran adblock untuk beberapa variasi respons dan renderer iklan.
- Memperbarui ikon aplikasi dan menampilkan **“App by: ar_sep”** di panel About.

## Unduh dan pasang

Rilis menyediakan source code dan, setelah pemeriksaan GitHub Actions selesai, paket `.wgt` untuk Tizen 5.0 dan 5.5. Buka [halaman Releases](https://github.com/arifstia/tizen-youtube/releases) untuk mengunduhnya. Paket tidak ditandatangani; gunakan **Tizen Homebrew** atau sertifikat partner Samsung untuk memasang.

## Build dari source

Memerlukan Node.js 20 atau lebih baru:

```sh
npm ci
npm run package
```

Skrip menghasilkan paket widget untuk Tizen 5.0 dan 5.5+ di direktori `release/`.

## Pemeriksaan

Untuk menjalankan tes dan pemeriksaan lokal:

```sh
npm test
npm run lint
npm run typecheck
npm run package
```

Pengujian aktual pada TV tetap disarankan. Lihat [`docs/DEVELOP.md`](docs/DEVELOP.md) untuk panduan pengembangan.
