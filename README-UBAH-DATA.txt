PORTOFOLIO MICHAEL GOKMA TUA HUTAJULU · VERSI 4
Panduan penggunaan dan pembaruan · 20 Desember 2026

MEMBUKA SITUS
1. Pilih Ekstrak Semua pada ZIP, lalu buka index.html dari folder hasil ekstraksi.
   Pertahankan js/, images/ dan documents/ di sebelah index.html.
2. Gunakan browser modern dengan JavaScript aktif. Situs dapat dibuka tanpa
   server, npm, koneksi internet, kunci API atau proses build.
3. Halaman pertama kali terbuka dalam bahasa Inggris dan tema terang. Tekan
   EN untuk bahasa Indonesia, ID untuk bahasa Inggris, atau ikon bulan untuk
   tema gelap. Jika browser mengizinkan, pilihan akan disimpan secara lokal.
4. Unduh CV memakai bahasa aktif. Portofolio PDF tersedia di bagian proyek.
   Navigasi ke situs luar dan verifikasi penerbit memerlukan internet.
   Tulis email hanya menyiapkan draf di aplikasi email perangkat.

MENJELAJAHI VERSI 4
- Di beranda, geser objek ke samping untuk memutar. Pada komputer, klik objek
  atau fokuskan dengan Tab, lalu gunakan tombol panah. Home mengembalikan sudut.
  Panah di bawahnya mengganti salah satu dari tiga bentuk yang tersedia.
  Jika WebGL 2 tidak tersedia, situs menampilkan hasil render lokal. Penggantian
  bentuk tetap berfungsi. Rotasi manual hanya tersedia saat mode 3D aktif.
- Gunakan tombol jeda di sebelah lokasi untuk menghentikan gerak otomatis.
  Situs mengikuti preferensi pengurangan gerak pada perangkat. Bila aktif,
  tombol jeda disembunyikan dan navigasi tetap dapat digunakan.
- Tekan Ctrl+K di Windows atau Cmd+K di Mac untuk mencari proyek, bagian atau
  sertifikat. Pilih dengan panah dan Enter. Esc menutup dialog.
- Geser bagian cerita, pilih nama proyek atau tekan panah untuk berganti
  proyek. Pengunjung dapat mencoba alur pengembalian TingMo, alokasi HKBP,
  pencatatan CatatUangKu dan durasi sewa LAJURA. Semua angka bersifat ilustratif.
  Interaksi demo tidak terhubung ke sistem asli dan tidak mencatat transaksi.
- Klik Baca studi kasus untuk melihat peran, masalah, keputusan dan kontribusi.
  Setiap proyek bisa dibuka dengan tautan seperti #project/tingmo.
- Di daftar proyek pada desktop, arahkan kursor untuk melihat cuplikan.
  Pilih tampilan kartu untuk melihat banyak cuplikan sekaligus.
- Klik Lihat 10 proyek untuk langsung menuju arsip lengkap. Tombol di sisi
  judul mengubah tampilan daftar menjadi kartu dan sebaliknya. Tata letak
  pilihan tersimpan jika penyimpanan browser diizinkan.
- Coba Flutter di bagian teknologi. Empat hasil akan muncul. Tombol Semua
  menghapus pencarian dan kategori sekaligus sehingga tampil 10 proyek.
  Gunakan tombol silang di kolom pencarian untuk mempertahankan kategori.
- Sertifikat menampilkan 11 entri sejak awal. Ketuk gambar untuk memperbesar.
  Gunakan tombol panah atau geser ke samping saat gambar dalam ukuran normal.
  Navigasi mengikuti hasil pencarian atau kategori yang dipilih.
  Dua salinan PANDI berada di satu entri. Lencana AWS disertakan bersama PDF.

ALTERNATIF DI WINDOWS POWERSHELL
Buka PowerShell di folder tempat ZIP disimpan. Pilih folder tujuan baru.

Expand-Archive -LiteralPath '.\Michael_Portfolio_V4.zip' -DestinationPath '.\Michael-V4'
Start-Process '.\Michael-V4\index.html'

DOKUMEN
CV dan portofolio di documents/ memakai awalan Michael_Gokma_Tua_Hutajulu_.
- CV_EN.pdf dan CV_ID.pdf siap dikirim sesuai bahasa lamaran.
- CV_EN.docx dan CV_ID.docx adalah versi Word yang bisa disunting.
- CV_Academy.pdf memuat salinan CV Inggris terbaru agar tautan lama tetap hidup.
- Portfolio_EN.pdf dan Portfolio_ID.pdf masing-masing berisi delapan halaman.
  Empat studi kasus diikuti enam proyek lain dan sebelas entri galeri.
Saat merevisi CV di Word, periksa halaman, ekspor ke PDF dengan nama yang sama
dan perbarui juga salinan CV_Academy.pdf. Perubahan web tidak otomatis mengubah PDF.

SEBELUM PUBLIKASI
- Tinjau kembali email, nomor telepon, WhatsApp, IPK 3,21, ketersediaan magang,
  target kelulusan 2028, dan pernyataan kontribusi dalam proyek tim.
- Berkas yang ada di repositori publik dapat dibaca siapa pun, termasuk Word.
  Simpan salinan Word di komputer jika hanya ingin membagikan PDF.
- NIM pada sertifikat magang dan seminar serta NIP pada sertifikat magang
  telah ditutupi pada salinan untuk web. Simpan dokumen asli secara pribadi.
  Nama, nomor sertifikat, tanda tangan dan sebagian kode QR masih dapat terlihat.
- Konfirmasi izin penggunaan gambar dan uraian proyek. Gunakan contoh yang bebas
  data sensitif. Simulasi di sini sepenuhnya lokal dan tidak menyimpan transaksi.

MEMPERBARUI GITHUB PAGES
1. Cadangkan repositori lama. Uji folder hasil ekstraksi lebih dulu.
2. Salin isi folder ke lokasi publikasi lama. index.html berada di akar
   bersama base.css, sections.css, js/, images/ dan documents/. Hindari satu
   lapis folder tambahan. Pertahankan folder .git dan konfigurasi Pages milikmu.
3. Tinjau perubahan di GitHub Desktop atau git diff, lalu commit dan push
   ke branch yang dipakai Pages. Paket ini tidak mengunggah apa pun.
4. Setelah deployment selesai, buka alamat lama dan lakukan hard refresh.
   https://michaelhutajulu.github.io/Portofolio-Michael-Gokma-Tua-Hutajulu/
5. Uji #project/hkbp, filter, tema, bahasa, tombol unduh dan tautan sertifikat.
   Jika alamat berubah, perbarui canonical, og:url, og:image, JSON-LD di
   index.html dan tautan portofolio yang tersimpan dalam dokumen.

MENGUBAH ISI
- index.html berisi navigasi, profil dan metadata. Terjemahan ada di atribut
  data-id. Tempatkan terjemahan pada elemen teks tanpa elemen anak.
- js/projects.js menyimpan daftar proyek dengan teks Inggris dan Indonesia.
  Untuk menambah proyek biasa, duplikasi entri bergambar dan ganti seluruh
  isinya. Pastikan id unik tanpa spasi dan gambar ada di images/. Tag yang
  didukung adalah mobile, backend, web, data dan team.
- Empat entri pertama memiliki simulasi khusus. Bila mengganti id atau proyek
  pilihan, sesuaikan stories, interactive(), illustration(), example() dan
  setupExample() di js/main.js serta tautan pada bagian keahlian dan catatan.
  js/main.js juga mengelola navigasi, filter, pengalaman dan kontak.
- js/credentials.js menyimpan satu entri untuk setiap kegiatan. Gunakan key
  unik. Letakkan img dan extra di images/, doc di documents/. Hanya gunakan
  verify bila penerbit memberikan tautan verifikasi. Bila mengganti key, cek
  data-award pada js/main.js. Gunakan konten tepercaya karena kartu memakai HTML.
- js/sculpture.js memuat geometri, shader WebGL 2, pencahayaan, interaksi dan
  gambar cadangan form-0.webp hingga form-2.webp. js/lake.js menggambar
  garis gelombang pada bagian kontak.
- base.css mengatur font, warna, navigasi dan tombol. sections.css mengatur
  setiap bagian halaman, animasi, layout seluler dan dialog. Masker foto
  disesuaikan untuk images/Michael.jpg. Sesuaikan clip-path jika foto berubah.
  Perbarui images/social.jpg juga jika masih menggunakan alamat situs lama.
- images/ mempertahankan nama alternatif gambar dari versi sebelumnya untuk
  kompatibilitas. Pertahankan lisensi font dan ikon yang disertakan.
- FILE-LIST.txt berisi inventaris. perbaikan.md merangkum perubahan dan uji.

Jika tidak ada aplikasi email bawaan, gunakan tombol salin lalu tempel ke
Gmail. Bila clipboard dibatasi, salin alamat secara manual.
