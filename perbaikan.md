# Portofolio Michael Hutajulu V6

23 Desember 2026 · Paket lengkap untuk GitHub Pages dan penggunaan lokal

## Perubahan sejak V5

- [x] Desain ulang beranda dengan ilustrasi komputer retro, robot piksel dan monogram MH. Jalur utama pengunjung tetap menuju proyek dan unduhan CV.
- [x] Pixel Lab dengan orbit 3D, dua variasi bentuk, permainan 25 detik dan navigasi lewat robot.
- [x] Empat demo dengan contoh data lokal. TingMo menampilkan proses pengembalian, HKBP menampilkan pembagian penerimaan, CatatUangKu menghitung saldo dan LAJURA menghitung biaya sewa.
- [x] Sepuluh proyek dapat ditemukan melalui pencarian, pilihan teknologi, kategori, daftar atau galeri. Lihat semua menghapus filter. Semua studi kasus dapat dibuka lewat tautan langsung.
- [x] Foto profil, keahlian yang terhubung ke proyek, catatan teknis dan enam pengalaman. Pada layar lebar, ilustrasi mengikuti posisi baca.
- [x] Sebelas entri sertifikat dengan mode daftar, galeri, zoom dan navigasi. Dua salinan untuk kegiatan PANDI ditampilkan dalam satu entri. Lencana AWS mengikuti sertifikat pelatihannya.
- [x] Lanskap Danau Toba bergaya piksel di bagian kontak serta gambar pratinjau tautan yang baru.
- [x] CV, portofolio PDF dan bukti sertifikat di folder documents sama dengan paket V5. Seluruh jalur berkas lama dipertahankan untuk kompatibilitas.

## Cara memeriksa hasil secara mandiri

1. Ekstrak semua file, buka index.html dan gunakan tombol EN atau ID. Unduh CV dan cek bahasa dokumen.
2. Buka Pixel Lab, putar bentuk, mainkan satu ronde lalu tutup. Coba juga jeda animasi di baris teknologi.
3. Pada TingMo, minta pengembalian lalu konfirmasi sebagai petugas. Stok bertambah setelah konfirmasi. Periksa dua mode tampilan di keempat demo.
4. Pilih Flutter. Hasilnya empat proyek. Tekan Lihat semua untuk kembali ke sepuluh proyek. Uji pencarian cepat dengan Ctrl+K atau Cmd+K.
5. Buka satu sertifikat, coba perbesar, lalu kembalikan ukuran dan pindah ke sertifikat berikutnya.
6. Tinjau profil, dokumen dan informasi kontak sebelum publikasi. Baca README-UBAH-DATA.txt untuk petunjuk mengubah isi.

## Lingkup pengujian

Pengujian memakai Chromium, dokumen lokal dan HTTP dalam subfolder. Pemeriksaan ukuran halaman dilakukan pada 35 kombinasi lebar dan tinggi, dari 320 hingga 2560 piksel, dalam dua bahasa. Uji lain mencakup tampilan gelap, pengurangan gerak, input sentuh simulasi, pencarian, semua studi kasus, semua entri sertifikat, navigasi, unduhan CV dan satu ronde permainan.

Pemeriksaan otomatis aksesibilitas pada halaman serta beberapa dialog belum mencakup seluruh kondisi penggunaan. Perangkat fisik, Safari, Firefox, layanan pihak ketiga dan pengiriman email belum diuji. Formulir membuka aplikasi email lokal. Tidak ada pesan yang dikirim otomatis. Paket ini belum diterbitkan ke GitHub Pages.
