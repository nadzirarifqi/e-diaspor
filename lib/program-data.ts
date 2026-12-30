export const PROGRAM_META = {
  badge: "Program Percontohan",
  title: "Desa Siap Ekspor",
  subtitle: "Pengembangan Ekosistem Terintegrasi e-desipor",
  platformName: "e-desipor",
  platformFull: "Ekosistem Desa Siap Ekspor",
  consortium: "Konsorsium Kerja Sama Strategis ID SEED dan PT Ina Connext Indonesia",
  period: "Januari – Desember 2027",
  duration: "1 Tahun",
  framework: "12 Aksi Prioritas Bangun Desa Bangun Indonesia",
};

export const CHALLENGES = [
  {
    title: "Tata Kelola Ekonomi Desa",
    description: "Belum optimalnya tata kelola ekonomi desa dalam mengoordinasikan potensi dan pelaku usaha lokal.",
  },
  {
    title: "Akses Hilirisasi Terbatas",
    description: "Keterbatasan akses pengolahan komoditas mentah menjadi produk bernilai tambah tinggi.",
  },
  {
    title: "Kurasi Standar Ekspor",
    description: "Minimnya kurasi mutu serta pemenuhan regulasi dan standar ekspor pasar internasional.",
  },
  {
    title: "Adopsi Teknologi Digital",
    description: "Rendahnya adopsi teknologi digital dalam pendataan komoditas, rantai pasok, dan pemasaran global.",
  },
];

export const MAIN_GOAL = {
  summary:
    "Mengembangkan percontohan desa siap ekspor menggunakan ekosistem terintegrasi Desa Siap Ekspor (e-desipor) yang menghubungkan potensi bahan baku lokal, pengolahan bernilai tambah, kelembagaan desa, dan akses pasar ekspor global.",
  pillars: [
    "Potensi bahan baku lokal",
    "Pengolahan bernilai tambah",
    "Kelembagaan desa",
    "Akses pasar ekspor global",
  ],
};

export const PRIORITY_ACTIONS = [
  {
    code: "Aksi 1",
    title: "Revitalisasi BUM Desa",
    description:
      "Menjadikan BUM Desa sebagai motor penggerak konsorsium pengelola ekosistem Desa Siap Ekspor dan agregator rantai pasok di tingkat desa.",
    icon: "building" as const,
  },
  {
    code: "Aksi 4",
    title: "Hilirisasi Produk Unggulan Desa",
    description:
      "Pendampingan pengolahan komoditas mentah menjadi produk bernilai tambah tinggi serta optimalisasi pengolahan limbah produksi.",
    icon: "layers" as const,
  },
  {
    code: "Aksi 5",
    title: "Pengembangan Desa Ekspor",
    description:
      "Kurasi mutu, penyusunan rencana ekspor, uji coba pengiriman (trial shipment), hingga pengelolaan kegiatan ekspor berkelanjutan.",
    icon: "globe" as const,
  },
  {
    code: "Aksi 6",
    title: "Pemuda Pemudi Pelopor Desa",
    description:
      "Pelibatan dan pelatihan generasi muda desa sebagai operator digital, penggerak inkubator bisnis, dan calon trainer ekosistem.",
    icon: "users" as const,
  },
  {
    code: "Aksi 8",
    title: "Digitalisasi Desa",
    description:
      "Pengembangan dan penerapan platform e-desipor, integrasi AI – Desa Siap Ekspor, serta Learning Platform untuk transfer pengetahuan.",
    icon: "cpu" as const,
  },
  {
    code: "Aksi 9",
    title: "Peningkatan Investasi Desa",
    description:
      "Peningkatan kelayakan usaha (bankability) dan transparansi data potensi desa untuk menarik minat investasi serta pembiayaan ekspor.",
    icon: "trending" as const,
  },
];

export const ECOSYSTEM_COMPONENTS = [
  {
    tag: "Platform Inti • Q1–Q2",
    title: "Platform e-desipor",
    subtitle: "Ekosistem Desa Siap Ekspor",
    description:
      "Perancangan arsitektur sistem dan pembangunan Minimum Viable Product (MVP) hingga peluncuran penggunaan untuk pendataan komoditas, profil pelaku usaha, dan manajemen rantai pasok desa.",
    highlights: [
      "Pendataan komoditas unggulan",
      "Profil pelaku usaha desa",
      "Manajemen rantai pasok & real-time supply",
    ],
    icon: "network" as const,
  },
  {
    tag: "Kecerdasan Buatan • Q3",
    title: "AI – Desa Siap Ekspor",
    subtitle: "Integrasi Modul AI",
    description:
      "Integrasi modul kecerdasan buatan (AI) ke dalam ekosistem e-desipor guna mendukung pengambilan keputusan berbasis data di seluruh rantai ekspor desa.",
    highlights: [
      "Prediksi pasokan dan permintaan",
      "Analisis kesesuaian standar mutu",
      "Rekomendasi pasar & optimasi rantai pasok",
    ],
    icon: "sparkles" as const,
  },
  {
    tag: "Transfer Pengetahuan • Q4",
    title: "Learning Platform (LMS)",
    subtitle: "Pembelajaran Digital Mandiri",
    description:
      "Platform pembelajaran digital yang memuat modul praktis agar dapat diakses secara mandiri oleh desa-desa mitra lain untuk mendukung replikasi nasional.",
    highlights: [
      "Modul standar ekspor & manajemen BUM Desa",
      "Panduan hilirisasi produk",
      "Literasi digital untuk ekosistem desa",
    ],
    icon: "book" as const,
  },
];

export const INCUBATOR_CLUSTERS = [
  {
    step: "01",
    label: "Hulu",
    title: "Penghasil Bahan Baku",
    description:
      "Inkubasi dan pelatihan teknis bagi pelaku maupun calon pelaku usaha di klaster penghasil bahan baku komoditas unggulan.",
  },
  {
    step: "02",
    label: "Hilirisasi",
    title: "Pengolahan Produk Komoditas",
    description:
      "Pendampingan pengolahan komoditas mentah menjadi produk bernilai tambah tinggi sesuai standar mutu dan kemasan ekspor.",
  },
  {
    step: "03",
    label: "Sirkular",
    title: "Pengolahan Limbah Terkait",
    description:
      "Optimalisasi pengolahan limbah produksi dengan pendekatan zero-waste dan ekonomi sirkular yang berkelanjutan.",
  },
];

export type QuarterId = "Q1" | "Q2" | "Q3" | "Q4";

export interface RoadmapQuarter {
  id: QuarterId;
  label: string;
  months: string;
  theme: string;
  activities: {
    title: string;
    description: string;
    subItems?: string[];
  }[];
}

export const ROADMAP_QUARTERS: RoadmapQuarter[] = [
  {
    id: "Q1",
    label: "Kuartal 1",
    months: "Bulan 1–3",
    theme: "Fondasi & Inisiasi Ekosistem",
    activities: [
      {
        title: "Penentuan Komoditas Awal dan Target Ekspor",
        description:
          "Identifikasi komoditas unggulan yang memiliki daya saing tinggi, stabilitas permintaan pasar luar negeri, serta penentuan negara tujuan dan spesifikasi teknis ekspor.",
      },
      {
        title: "Penentuan Desa Percontohan",
        description:
          "Seleksi dan penetapan desa pilot project berdasarkan kesiapan sumber daya alam, kelembagaan BUM Desa, dukungan pemerintah desa, dan partisipasi pemuda lokal.",
      },
      {
        title: "Pembentukan Konsorsium Pengelola Ekosistem Desa Siap Ekspor di Tingkat Desa",
        description:
          "Pendirian struktur tata kelola bersama yang melibatkan Pemerintah Desa, BUM Desa, kelompok tani/pelaku usaha, pemuda pelopor, serta perwakilan ID SEED dan PT Ina Connext Indonesia.",
      },
      {
        title: "Pengembangan Tahap Awal Platform Ekosistem Desa Siap Ekspor (e-desipor)",
        description:
          "Perancangan arsitektur sistem dan pembangunan Minimum Viable Product (MVP) platform e-desipor untuk pendataan komoditas, profil pelaku usaha, dan manajemen rantai pasok desa.",
      },
    ],
  },
  {
    id: "Q2",
    label: "Kuartal 2",
    months: "Bulan 4–6",
    theme: "Pemetaan, Inkubasi & Uji Coba",
    activities: [
      {
        title: "Pemetaan Potensi Daerah Sumber Bahan Baku Komoditas",
        description:
          "Survei dan pemetaan spasial/data terkait lokasi sumber bahan baku, tingkat produktivitas, ketersediaan terkini (real-time supply), dan proyeksi ketersediaan jangka panjang.",
      },
      {
        title: "Inkubator Bisnis dan Pelatihan Terkait",
        description:
          "Penyelenggaraan program inkubasi dan pelatihan teknis bagi pelaku maupun calon pelaku usaha pada tiga klaster utama:",
        subItems: [
          "Penghasil bahan baku (hulu)",
          "Pengolahan produk komoditas (hilirisasi & standar mutu/kemasan)",
          "Pengolahan limbah terkait (zero-waste / ekonomi sirkular)",
        ],
      },
      {
        title: "Kurasi dan Uji Coba Ekspor",
        description:
          "Proses kurasi kualitas produk, pemenuhan regulasi/sertifikasi negara tujuan, serta pelaksanaan uji coba pengiriman ekspor (trial export) untuk memvalidasi kesiapan logistik dan penerimaan pasar.",
      },
      {
        title: "Sosialisasi Ekosistem Desa Siap Ekspor (e-desipor)",
        description:
          "Edukasi, publikasi, dan peluncuran awal penggunaan platform e-desipor kepada seluruh pemangku kepentingan di desa percontohan.",
      },
    ],
  },
  {
    id: "Q3",
    label: "Kuartal 3",
    months: "Bulan 7–9",
    theme: "Eksekusi Ekspor & Integrasi Teknologi AI",
    activities: [
      {
        title: "Penyusunan Rencana Ekspor Berdasarkan Hasil Pemetaan",
        description:
          "Penyusunan blueprint dan jadwal pasokan ekspor tahunan berbasis data kapasitas produksi, tren musiman, dan proyeksi ketersediaan bahan baku jangka panjang.",
      },
      {
        title: "Pengelolaan Kegiatan Ekspor",
        description:
          "Operasionalisasi transaksi ekspor secara terstruktur, mencakup agregasi produk, kendali mutu (quality control), pengurusan dokumen ekspor, logistik, dan pengelolaan arus kas bersama konsorsium desa.",
      },
      {
        title: "Pengembangan AI – Desa Siap Ekspor",
        description:
          "Integrasi modul kecerdasan buatan (AI) ke dalam ekosistem e-desipor untuk mendukung prediksi pasokan dan permintaan, analisis kesesuaian standar mutu, serta rekomendasi pasar dan optimasi rantai pasok.",
      },
      {
        title: "Monitoring dan Evaluasi Percontohan Desa Siap Ekspor",
        description:
          "Evaluasi menyeluruh terhadap capaian ekonomi, kinerja kelembagaan BUM Desa, kepatuhan standar mutu, dan kendala operasional untuk penyempurnaan model.",
      },
    ],
  },
  {
    id: "Q4",
    label: "Kuartal 4",
    months: "Bulan 10–12",
    theme: "Keberlanjutan & Perluasan (Scale-Up)",
    activities: [
      {
        title: "Pengembangan Learning Platform Desa Siap Ekspor",
        description:
          "Pembangunan platform pembelajaran digital (LMS) yang memuat modul standar ekspor, manajemen BUM Desa, hilirisasi produk, dan literasi digital agar dapat diakses secara mandiri oleh desa lain.",
      },
      {
        title: "Pengembangan Tim Trainer Desa Siap Ekspor",
        description:
          "Pelatihan bagi kader pelatih (Training of Trainers / ToT) yang berasal dari pemuda pelopor dan praktisi lokal untuk memastikan keberlanjutan pendampingan tanpa ketergantungan penuh pada tim pusat.",
      },
      {
        title: "Perluasan Penerapan Desa Siap Ekspor",
        description:
          "Replikasi model percontohan, ekosistem e-desipor, dan skema konsorsium ke desa-desa mitra baru pada gelombang ekspansi berikutnya.",
      },
    ],
  },
];

export const TIMELINE_MATRIX: { name: string; quarter: QuarterId }[] = [
  { name: "Penentuan komoditas awal & target ekspor", quarter: "Q1" },
  { name: "Penentuan desa percontohan", quarter: "Q1" },
  { name: "Pembentukan konsorsium pengelola tingkat desa", quarter: "Q1" },
  { name: "Pengembangan tahap awal platform e-desipor", quarter: "Q1" },
  { name: "Pemetaan potensi, produktivitas & ketersediaan bahan baku", quarter: "Q2" },
  { name: "Inkubator bisnis & pelatihan (bahan baku, olahan, limbah)", quarter: "Q2" },
  { name: "Kurasi dan uji coba ekspor", quarter: "Q2" },
  { name: "Sosialisasi ekosistem e-desipor", quarter: "Q2" },
  { name: "Penyusunan rencana ekspor berbasis hasil pemetaan", quarter: "Q3" },
  { name: "Pengelolaan kegiatan ekspor", quarter: "Q3" },
  { name: "Pengembangan AI – Desa Siap Ekspor", quarter: "Q3" },
  { name: "Monitoring & evaluasi percontohan", quarter: "Q3" },
  { name: "Pengembangan Learning Platform Desa Siap Ekspor", quarter: "Q4" },
  { name: "Pengembangan tim trainer Desa Siap Ekspor", quarter: "Q4" },
  { name: "Perluasan penerapan Desa Siap Ekspor", quarter: "Q4" },
];

export const KPI_INDICATORS = [
  {
    number: "01",
    category: "Kelembagaan",
    metric: "1 Konsorsium",
    description:
      "Terbentuknya 1 (satu) konsorsium pengelola ekosistem Desa Siap Ekspor yang aktif dan terintegrasi dengan BUM Desa di desa percontohan.",
  },
  {
    number: "02",
    category: "Digitalisasi",
    metric: "3 Modul Siap Pakai",
    description:
      "Beroperasinya platform e-desipor, modul AI – Desa Siap Ekspor, serta tersedianya Learning Platform yang siap pakai.",
  },
  {
    number: "03",
    category: "Kapasitas & Hilirisasi",
    metric: "3 Klaster Inkubasi",
    description:
      "Terlaksananya program inkubator bisnis yang mencakup klaster bahan baku, pengolahan produk, dan pengolahan limbah.",
  },
  {
    number: "04",
    category: "Kinerja Ekspor",
    metric: "Q2 Uji Coba • Q3 Reguler",
    description:
      "Terselenggaranya minimal 1 (satu) kali uji coba ekspor (trial shipment) di Kuartal 2 dan dimulainya pengelolaan ekspor reguler pada Kuartal 3.",
  },
  {
    number: "05",
    category: "Replikasi",
    metric: "Tim Trainer & Ekspansi",
    description:
      "Terbentuknya tim trainer Desa Siap Ekspor dan terlaksananya rencana perluasan ke desa-desa sasaran berikutnya pada Kuartal 4.",
  },
];

export const SUPPORT_PROGRAMS = [
  {
    number: "01",
    title: "Penggalangan Dana Kegiatan",
    subtitle: "Fundraising & Pembiayaan",
    description:
      "Optimalisasi berbagai skema pendanaan yang inklusif dan akuntabel guna mendukung permodalan desa, pengembangan ekosistem e-desipor, dan kegiatan ekspor.",
    sources: [
      "Bantuan program dan hibah kelembagaan",
      "Donasi sosial dan kemitraan CSR",
      "Dana Zakat dan Wakaf produktif",
      "Akses Kredit Usaha Rakyat (KUR) bagi pelaku usaha dan BUM Desa",
      "Skema urun dana (crowdfunding) serta sumber pembiayaan sah lainnya",
    ],
    icon: "wallet" as const,
  },
  {
    number: "02",
    title: "Kerja Sama Perguruan Tinggi",
    subtitle: "Sinergi Institusi Pendidikan Tinggi",
    description:
      "Membangun sinergi strategis dengan institusi pendidikan tinggi untuk menyiapkan mahasiswa sebagai pelaku bisnis desa yang kompeten, inovatif, dan berorientasi ekspor.",
    sources: [
      "Riset terapan",
      "Pengabdian masyarakat",
      "Magang / KKN tematik",
      "Inkubasi kampus",
    ],
    icon: "graduation" as const,
  },
  {
    number: "03",
    title: "Kegiatan Publikasi Berkala",
    subtitle: "Komunikasi & Dokumentasi Capaian",
    description:
      "Pelaksanaan komunikasi, dokumentasi capaian, dan publikasi progres program secara berkala guna membangun transparansi, kepercayaan publik, serta menarik minat mitra dan investor baru.",
    sources: [
      "Media massa",
      "Media sosial",
      "Portal digital",
      "Forum pemangku kepentingan",
    ],
    icon: "megaphone" as const,
  },
];

export const PARTNERS = [
  {
    name: "ID SEED",
    leader: "Ira Damayanti",
    roleTitle: "Ketua Umum",
    responsibilities: [
      "Penguatan metodologi pemberdayaan desa",
      "Pengembangan kelembagaan konsorsium & BUM Desa",
      "Fasilitasi standar kurasi & akses pasar/jejaring ekspor internasional",
      "Pengawalan implementasi 12 Aksi Prioritas Bangun Desa Bangun Indonesia",
    ],
  },
  {
    name: "PT Ina Connext Indonesia",
    leader: "Denni Lusgia Rinawan",
    roleTitle: "President Director",
    responsibilities: [
      "Pengembangan dan operasionalisasi platform e-desipor (termasuk modul AI dan Learning Platform)",
      "Fasilitasi pemetaan potensi lokal",
      "Dukungan inkubasi bisnis berorientasi global",
    ],
    address:
      "Kawasan Niaga Proland Unit 10, Jl. Raya Ciangsana No. 18, Ciangsana, Kec. Gunung Putri, Kabupaten Bogor, Jawa Barat 16968",
  },
];

export const STAKEHOLDERS = [
  "ID SEED",
  "PT Ina Connext Indonesia",
  "Pemerintah Desa",
  "BUM Desa",
  "Perguruan Tinggi",
  "Kelompok Tani & Pelaku Usaha",
  "Pemuda Pelopor",
];
