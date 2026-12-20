// Each bilingual field contains English followed by Indonesian. First four appear on the home page.
window.PROJECTS = [
  {
    id: 'tingmo',
    name: 'TingMo',
    img: 'tingmo.png',
    repo: 'TingMo---AplikasiPA2',
    tags: ['mobile', 'backend', 'web', 'team'],
    stack: ['Flutter', 'Go / Gin', 'PostgreSQL', 'Laravel', 'FCM'],
    type: ['Village services', 'Layanan desa'],
    role: ['Project manager & developer · Team project', 'Manajer proyek & pengembang · Proyek tim'],
    intro: [
      'A mobile service desk for residents of Tinggir Ni Pasir and a review panel for village staff.',
      'Aplikasi layanan warga Tinggir Ni Pasir dan panel pemeriksaan untuk petugas desa.',
    ],
    problem: [
      'Residents request letters, report issues and borrow facilities. They need to know when an officer has acted on a request.',
      'Warga mengajukan surat, menyampaikan pengaduan, dan meminjam fasilitas. Mereka perlu mengetahui kapan petugas menindaklanjuti permintaan.',
    ],
    work: [
      'I coordinated the team and helped connect the Flutter app, Go API, PostgreSQL database and Laravel admin panel. I mapped each status to an action by a resident or an officer.',
      'Saya mengoordinasikan tim dan ikut menghubungkan aplikasi Flutter, API Go, basis data PostgreSQL, dan panel Laravel. Saya memetakan perubahan status ke tindakan warga atau petugas.',
    ],
    detail: [
      'A return request alone should never release an item. The item stays on loan until an officer confirms the return. This also covers a failed submission.',
      'Permintaan pengembalian belum cukup untuk menambah stok. Barang tetap berstatus dipinjam sampai petugas mengonfirmasi pengembalian, termasuk ketika pengiriman permintaan gagal.',
    ],
  },
  {
    id: 'hkbp',
    name: 'HKBP',
    tags: ['web', 'backend', 'data', 'team'],
    stack: ['React', 'Go', 'MongoDB', 'Python', 'Railway'],
    type: ['Financial reporting', 'Pelaporan keuangan'],
    role: ['Team lead · Academic project', 'Ketua tim · Proyek akademik'],
    intro: [
      'Weekly financial records for local congregations, with monthly summaries for the central office.',
      'Pencatatan mingguan untuk Huria dan rekap bulanan untuk Pusat HKBP.',
    ],
    problem: [
      'Local treasurers record transactions by week, while the central office needs monthly totals. Source documents can use different names for the same category.',
      'Bendahara Huria mencatat transaksi per minggu, sedangkan Pusat membutuhkan rekap bulanan. Nama kategori yang sama bisa berbeda antarwarta.',
    ],
    work: [
      'I coordinated the application and data teams, translated allocation rules into reporting requirements, and worked on integration and deployment checks.',
      'Saya mengoordinasikan pekerjaan tim aplikasi dan data, menerjemahkan aturan alokasi ke kebutuhan laporan, serta terlibat dalam pengecekan integrasi dan deployment.',
    ],
    detail: [
      'Huria manages its entries and budget. Pusat reviews monthly totals. Mapping source labels to common categories makes it possible to trace a monthly figure back to its weekly entries.',
      'Huria mengelola transaksi dan anggarannya. Pusat memantau rekap bulanan. Pemetaan nama sumber ke kategori baku membantu penelusuran angka bulanan hingga transaksi mingguan.',
    ],
  },
  {
    id: 'catatuangku',
    name: 'CatatUangKu',
    tags: ['mobile'],
    stack: ['Flutter', 'Dart', 'Android', 'Local storage'],
    type: ['Personal finance', 'Keuangan pribadi'],
    role: ['Mobile developer · Personal project', 'Pengembang mobile · Proyek pribadi'],
    intro: [
      'An Android ledger for tracking daily spending and checking balances offline.',
      'Aplikasi Android untuk mencatat pengeluaran harian dan memeriksa saldo secara luring.',
    ],
    problem: [
      'Checking a balance on the go should be possible even without an internet connection. Each transaction needs to remain available on the phone.',
      'Pengguna perlu mengecek saldo saat bepergian, termasuk tanpa koneksi internet. Riwayat transaksi harus tetap tersedia di ponsel.',
    ],
    work: [
      'I developed the Flutter app, worked on local transaction storage and balance calculations, and tested Android builds on my phone.',
      'Saya mengembangkan aplikasi Flutter, menangani penyimpanan transaksi lokal dan perhitungan saldo, lalu menguji build Android di ponsel saya.',
    ],
    detail: [
      'The ledger lives on the device. This keeps the core recording flow independent of a server. Cross-device synchronization is outside the current version.',
      'Catatan tersimpan di perangkat sehingga pencatatan tetap berjalan tanpa server. Sinkronisasi antarperangkat berada di luar cakupan versi ini.',
    ],
  },
  {
    id: 'lajura',
    name: 'LAJURA',
    tags: ['web', 'mobile', 'backend'],
    stack: ['Flutter', 'Node.js', 'PostgreSQL'],
    type: ['Car rental', 'Rental mobil'],
    role: ['Full-stack developer · Local build', 'Pengembang full-stack · Versi lokal'],
    intro: [
      'A car rental platform connecting web and Android clients to one booking service.',
      'Platform rental mobil yang menghubungkan web dan Android dengan satu layanan pemesanan.',
    ],
    problem: [
      'A booking needs to refer to the same vehicle and rental period whether the user is on a phone or a laptop.',
      'Pemesanan harus mengacu pada kendaraan dan periode sewa yang sama, baik diakses dari ponsel maupun laptop.',
    ],
    work: [
      'I worked on the web client, Flutter app and Node.js backend, configured the PostgreSQL connection and checked local startup across the three components.',
      'Saya mengerjakan web, aplikasi Flutter, dan backend Node.js, mengatur koneksi PostgreSQL, lalu memeriksa ketiganya di lingkungan lokal.',
    ],
    detail: [
      'I separated client configuration from the shared API and simplified local startup. I tested the web client and Android build against the development service.',
      'Saya memisahkan konfigurasi klien dari API bersama dan menyederhanakan proses menjalankan proyek. Saya mencoba web dan build Android dengan layanan pengembangan.',
    ],
  },
  {
    id: 'bintang',
    name: 'Bintang Serasi',
    img: 'bintang-serasi.png',
    tags: ['web', 'team', 'backend'],
    stack: ['Laravel', 'PHP', 'MySQL'],
    type: ['Small business website', 'Situs UMKM'],
    role: ['Project lead · Team project', 'Ketua proyek · Proyek tim'],
    intro: [
      'A website and administration flow for a local business.',
      'Situs informasi dan alur administrasi untuk UMKM lokal.',
    ],
    problem: [
      'Customers need clear business information that the owner can maintain.',
      'Pelanggan memerlukan informasi usaha yang jelas dan mudah diperbarui pemilik.',
    ],
    work: [
      'I led requirements planning and organized the team’s work around the public pages and administrator tasks.',
      'Saya memimpin perencanaan kebutuhan dan membagi pekerjaan tim berdasarkan halaman publik serta tugas admin.',
    ],
    detail: [
      'We grouped content by what customers look for and mapped each group to an editing task in Laravel.',
      'Kami mengelompokkan konten sesuai kebutuhan pelanggan dan memetakan tiap kelompok ke tugas pengelolaan di Laravel.',
    ],
  },
  {
    id: 'galonku',
    name: 'GalonKu',
    img: 'galonku.png',
    tags: ['mobile', 'backend'],
    stack: ['Flutter', 'Go Fiber', 'PostgreSQL', 'Midtrans'],
    type: ['Water delivery concept', 'Konsep pesan antar galon'],
    role: ['Product design · Personal concept', 'Perancang produk · Konsep pribadi'],
    intro: [
      'A mobile ordering concept for drinking water refill shops and couriers.',
      'Konsep pemesanan galon melalui ponsel untuk pelanggan, toko, dan kurir.',
    ],
    problem: [
      'A single order passes through several hands before it reaches the customer.',
      'Satu pesanan berpindah tangan beberapa kali sebelum diterima pelanggan.',
    ],
    work: [
      'I mapped how customers choose a shop, how shop owners receive an order and how couriers handle delivery.',
      'Saya memetakan cara pelanggan memilih toko, pemilik menerima pesanan, dan kurir mengantar galon.',
    ],
    detail: [
      'I sketched payment and delivery states separately. The stack here is a proposed architecture for the concept.',
      'Saya merancang status pembayaran dan pengiriman secara terpisah. Teknologi yang tercantum adalah usulan untuk konsep ini.',
    ],
  },
  {
    id: 'belajar',
    name: 'Belajar SMA',
    img: 'belajar-sma.png',
    tags: ['web', 'team'],
    stack: ['React', 'MySQL'],
    type: ['Education', 'Pendidikan'],
    role: ['Contributor · Team project', 'Kontributor · Proyek tim'],
    intro: [
      'Learning materials for high school students, including Grade 12 chemistry.',
      'Situs belajar siswa SMA dengan materi Kimia kelas XII.',
    ],
    problem: [
      'Students need a clear way to browse a subject by grade and topic.',
      'Siswa perlu mencari materi menurut kelas dan topik.',
    ],
    work: [
      'I contributed to the Grade 12 chemistry page, shaping the page structure and arranging the teaching materials.',
      'Saya berkontribusi pada halaman Kimia kelas XII dengan menyusun struktur halaman dan materi pembelajaran.',
    ],
    detail: [
      'I organized related material into sections to help students find the topic they want to review.',
      'Saya mengelompokkan materi yang berkaitan agar siswa mudah menemukan kembali topik yang ingin dipelajari.',
    ],
  },
  {
    id: 'bem',
    name: 'BEM IT Del',
    img: 'bem-it-del.png',
    tags: ['web', 'team'],
    stack: ['Web content', 'Digital development'],
    type: ['Student organization', 'Organisasi mahasiswa'],
    role: ['Digital contributor · IPTEK', 'Kontributor digital · IPTEK'],
    intro: [
      'A public website for the student executive board at Institut Teknologi Del.',
      'Situs informasi Badan Eksekutif Mahasiswa Institut Teknologi Del.',
    ],
    problem: [
      'Students need a common place to learn about the organization and its activities.',
      'Mahasiswa membutuhkan tempat untuk mengenal organisasi dan kegiatannya.',
    ],
    work: [
      'I contributed to website content and coordinated updates with the digital development team.',
      'Saya membantu penyusunan konten situs dan berkoordinasi dengan tim pengembangan digital untuk pembaruan.',
    ],
    detail: [
      'The work involved checking what information was ready to publish and following up with other contributors.',
      'Saya ikut meninjau kesiapan informasi dan menindaklanjuti pembaruan bersama kontributor lain.',
    ],
  },
  {
    id: 'jadwal',
    name: 'Jadwal Kuliah',
    img: 'jadwal-kuliah.png',
    repo: 'Jadwal-Kuliah',
    tags: ['web'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Weather API'],
    type: ['Class schedule & weather', 'Jadwal kuliah & cuaca'],
    role: ['Web developer · Practice project', 'Pengembang web · Proyek latihan'],
    intro: [
      'A class timetable with a weather update on the same page.',
      'Jadwal perkuliahan dan informasi cuaca dalam satu halaman.',
    ],
    problem: [
      'I wanted to check the next class and the weather before leaving for campus.',
      'Saya ingin melihat jadwal kuliah dan cuaca sebelum berangkat ke kampus.',
    ],
    work: [
      'I built the schedule page and used JavaScript to retrieve weather data from an API.',
      'Saya membuat halaman jadwal dan menggunakan JavaScript untuk mengambil data cuaca dari API.',
    ],
    detail: [
      'The timetable is separate from the weather request so the two sections can be updated independently.',
      'Bagian jadwal dipisahkan dari permintaan data cuaca sehingga keduanya dapat diperbarui secara terpisah.',
    ],
  },
  {
    id: 'kelas',
    name: 'D4 TRPL 24',
    img: 'kelas-trpl.png',
    repo: 'D4TRPL',
    tags: ['web'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    type: ['Class profile', 'Profil kelas'],
    role: ['Web developer · Class project', 'Pengembang web · Proyek kelas'],
    intro: [
      'A public introduction to the 2024 Software Engineering Technology class.',
      'Situs perkenalan kelas Teknologi Rekayasa Perangkat Lunak angkatan 2024.',
    ],
    problem: [
      'The class needed a shared page to introduce its members.',
      'Kelas membutuhkan halaman bersama untuk memperkenalkan anggotanya.',
    ],
    work: [
      'I built a class profile and arranged student introductions using HTML, CSS and JavaScript.',
      'Saya membuat profil kelas dan menyusun perkenalan mahasiswa menggunakan HTML, CSS, dan JavaScript.',
    ],
    detail: [
      'I used a consistent format for each profile so visitors could scan the class list.',
      'Saya menggunakan format profil yang konsisten agar pengunjung mudah menelusuri daftar anggota kelas.',
    ],
  },
];
