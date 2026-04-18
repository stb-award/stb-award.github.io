/* ═══════════════════════════════════════════════════ */
/*  CSDA Award — Quiz Logic & Data                     */
/* ═══════════════════════════════════════════════════ */

// ═══════════════════════════════════════════════════
//  QUESTION DATA — Edit soal di sini
//  Format: { q: "Pertanyaan", options: ["A", "B", "C", "D"], answer: 0 }
//  answer = index jawaban benar (0=A, 1=B, 2=C, 3=D)
// ═══════════════════════════════════════════════════

const SECTION_NAMES = ["Pengetahuan Kebencanaan", "Keterampilan Kebencanaan", "Sikap Kebencanaan", "Visual Kebencanaan"];
const SECTION_KEYS = ["pengetahuan", "keterampilan", "sikap", "visual"];
const TIMER_MINUTES = 12; // menit per section

// ─── SOAL PENGETAHUAN (Q1–Q20) ───
const questionsPengetahuan = [
    {
        q: "Berdasarkan Perka BNPB No. 02 Tahun 2012 tentang Pedoman Umum Pengkajian Risiko Bencana, lokasi manakah yang memiliki Indeks Ancaman angin puting beliung lebih tinggi?",
        options: [
            "Lokasi A, Karena berada di perbukitan sehingga lebih dekat dengan awan pembentuk dingin.",
            "Lokasi B, Karena merupakan lahan terbuka yang datar dan memiliki curah hujan tahunan yang tinggi.",
            "Keduanya sama-sama tinggi karena angin puting beliung bisa terjadi di mana saja.",
            "Lokasi A, Karena pepohonan yang rapat dapat tumbang dan menambah kerusakan."
        ],
        answer: 1
    },
    {
        q: "Berikut yang merupakan karakteristik bencana alam adalah …",
        options: [
            "Bersifat mendadak, peristiwa alam, sementara dan menimbulkan kerugian",
            "Bersifat sementara, peristiwa alam, permanen dan menimbulkan korban jiwa",
            "Peristiwa alam, bersifat mendadak, sementara, tidak ada awal dan akhir",
            "Peristiwa alam, bersifat mendadak, permanen, ada awal dan akhir"
        ],
        answer: 0
    },
    {
        q: "Di antara fenomena berikut, manakah yang merupakan tanda-tanda awal akan terjadinya letusan gunung api yang paling perlu diwaspadai oleh masyarakat di sekitarnya?",
        options: [
            "Munculnya banyak mata air baru di lereng gunung",
            "Hewan-hewan liar turun dari gunung dalam jumlah yang besar",
            "Penurunan suhu udara secara drastis di sekitar puncak gunung",
            "Peningkatan aktivitas kegempaan vulkanik dan deformasi (penggembungan) tubuh gunung"
        ],
        answer: 3
    },
    {
        q: "Lembaga pemerintah non-departemen yang bertugas mengoordinasikan penyelenggaraan penanggulangan bencana secara terencana, terpadu dan menyeluruh di tingkat nasional adalah...",
        options: [
            "Badan Nasional Penanggulangan Bencana (BNPB)",
            "Badan Penanggulangan Bencana Daerah (BPBD)",
            "Badan Meteorologi, Klimatologi dan Geofisika (BMKG)",
            "Badan SAR Nasional (BASARNAS)"
        ],
        answer: 0
    },
    {
        q: "Salah satu penyebab banjir adalah...",
        options: [
            "Curah hujan yang rendah",
            "Sungai yang mengalir lancar",
            "Drainase yang baik",
            "Sungai yang tersumbat oleh sampah"
        ],
        answer: 3
    },
    {
        q: "Daerah dengan rawan banjir memiliki ciri yaitu...",
        options: [
            "Kawasan dataran tinggi",
            "Kawasan dengan pemukiman di bantaran sungai",
            "Kawasan dengan daerah resapan air yang baik",
            "Pedesaan dengan banyak pohon berkayu keras"
        ],
        answer: 1
    },
    {
        q: "Pengetahuan yang paling mendasar dan penting dalam fase prabencana banjir adalah...",
        options: [
            "Lokasi pusat pengungsian sementara",
            "Daftar nomor telepon darurat petugas pemadam kebakaran",
            "Penyebab utama banjir dan potensi risiko di lingkungan sekitar",
            "Cara membersihkan lumpur pasca banjir"
        ],
        answer: 2
    },
    {
        q: "Salah satu yang penting yang harus diperhatikan saat terjadi banjir yaitu...",
        options: [
            "Mengikuti rute evakuasi bencana banjir",
            "Mengabaikan informasi dari pihak yang berwenang",
            "Memaksa berkendara di area banjir",
            "Tidak mematikan listrik"
        ],
        answer: 0
    },
    {
        q: "Contoh dari peringatan dini bencana banjir yaitu:",
        options: [
            "Peringatan dari media resmi seperti BMKG",
            "Air sungai jernih dan tenang",
            "Muncul banyak ikan di permukaan air",
            "Air sungai yang volumenya turun"
        ],
        answer: 0
    },
    {
        q: "Langkah paling efektif untuk pencegahan penyebaran penyakit pasca bencana banjir adalah...",
        options: [
            "Menyemprotkan cairan desinfektan di seluruh rumah",
            "Memakai pakaian tebal saat keluar rumah",
            "Menutup jendela dan pintu rumah",
            "Menggunakan air bersih untuk membersihkan diri dan untuk konsumsi"
        ],
        answer: 3
    },
    {
        q: "Salah satu hal yang harus diperhatikan setelah bencana banjir yaitu...",
        options: [
            "Tidak membersihkan diri menggunakan sabun dan air bersih",
            "Langsung menyalakan listrik atau peralatan elektronik",
            "Membersihkan secara menyeluruh menggunakan sabun, desinfektan, dengan menggunakan peralatan pelindung (sarung tangan, dan sepatu bot)",
            "Menutup jendela, pintu dan ventilasi udara"
        ],
        answer: 2
    },
    {
        q: "Bagaimana ciri fisik daerah yang rawan longsor?",
        options: [
            "Daerah dengan topografi dataran rendah",
            "Sistem tata guna lahan yang baik",
            "Daerah bukit atau lereng pegunungan dengan kemiringan 20 derajat",
            "Lereng dengan terasiring yang baik dan banyak pohon"
        ],
        answer: 2
    },
    {
        q: "Apa salah satu ciri-ciri akan terjadi bencana longsor?",
        options: [
            "Cuaca sangat cerah",
            "Terjadi retakan tanah atau dinding",
            "Tidak ada retakan tanah",
            "Air sumur jernih"
        ],
        answer: 1
    },
    {
        q: "Apa upaya yang harus dilakukan setelah atau pasca bencana longsor?",
        options: [
            "Evakuasi ke tempat yang lebih aman dan memberikan pertolongan pertama kepada korban untuk meminimalkan korban",
            "Kembali ke tempat longsor untuk merekam pasca kejadian",
            "Mengabaikan tanda longsor susulan",
            "Kembali ke rumah"
        ],
        answer: 0
    },
    {
        q: "Apa yang anda ketahui tentang penyebab tsunami?",
        options: [
            "Hujan deras disertai petir",
            "Terdapat gempa bumi di bawah laut",
            "Gunung meletus di daratan",
            "Penebangan hutan secara liar"
        ],
        answer: 1
    },
    {
        q: "Apa yang harus anda siapkan dalam tas untuk menghadapi tsunami?",
        options: [
            "Peralatan elektronik berukuran besar seperti televisi",
            "Barang berharga perhiasan dan uang tunai dalam jumlah besar",
            "Pakaian sehari-hari dan barang pribadi secukupnya",
            "Dokumen penting, makanan instan, air minum, dan obat-obatan"
        ],
        answer: 3
    },
    {
        q: "Dalam konteks mitigasi bencana tsunami, apa arti dari peta bahaya?",
        options: [
            "Peta yang digunakan oleh para nelayan untuk mencari ikan",
            "Peta yang menunjukan lokasi-lokasi wisata populer di pesisir",
            "Peta yang menggambarkan jalur evakuasi dan area aman tsunami",
            "Peta yang menunjukan jumlah penduduk di setiap desa"
        ],
        answer: 2
    },
    {
        q: "Jika anda mendapati akan terjadi bencana tsunami, apa tempat yang menurut anda aman untuk evakuasi diri?",
        options: [
            "Tempat yang tinggi seperti pegunungan",
            "Pantai atau laut",
            "Rumah",
            "Sungai"
        ],
        answer: 0
    },
    {
        q: "Apa yang anda ketahui tentang awan panas?",
        options: [
            "Awan panas berbahaya jika terhirup, tidak bahaya jika terkena",
            "Awan panas hanya terjadi saat erupsi besar",
            "Awan panas adalah aliran gas, batuan, dan abu panas yang bergerak cepat di lereng gunung",
            "Awan panas dapat dihindari dengan bersembunyi di dalam tanah"
        ],
        answer: 2
    },
    {
        q: "Manakah yang merupakan tindakan yang tepat saat terjadi gempa bumi?",
        options: [
            "Berlari keluar gedung dengan panik",
            "Berdiri di dekat jendela kaca",
            "Berlindung di bawah meja yang kuat dan melindungi kepala",
            "Naik ke lantai atas gedung"
        ],
        answer: 2
    },
];

// ─── SOAL KETERAMPILAN (Q21–Q40) ───
const questionsKeterampilan = [
    {
        q: "Anda sedang berkemah di tepi sungai di kawasan lereng Gunung Arjuno, Kota Batu. Hujan deras telah mengguyur area puncak gunung selama berjam-jam, meskipun di lokasi Anda hanya gerimis. Tiba-tiba, Anda mendengar bunyi sirine dan melihat warga berlarian sambil berteriak \"AWAS BANJIR! NAIK!\". Air sungai berubah keruh dan debitnya naik cepat. Keputusan apa yang harus Anda ambil pada detik itu juga untuk memastikan keselamatan Anda?",
        options: [
            "Segera masuk ke dalam tenda dan mengamankan barang-barang elektronik Anda.",
            "Berlari mendekati tepi sungai untuk memastikan apakah airnya benar-benar besar dan berbahaya.",
            "Tanpa pikir panjang, segera tinggalkan semua peralatan, beritahu teman terdekat, dan langsung lari menjauhi sungai menuju tempat yang lebih tinggi.",
            "Mencoba menelpon orang tua atau guru untuk meminta petunjuk mengenai apa yang harus dilakukan.",
            "Sesegera mungkin melompat ke sungai dan menjauhi daratan untuk berenang ke bawah."
        ],
        answer: 2
    },
    {
        q: "Anda sedang mendaki di jalur pendakian Gunung Arjuno saat musim kemarau di area padang rumput. Tiba-tiba, dari arah puncak terlihat kepulan asap dan api. Angin bertiup kencang dari puncak ke arah Anda, membawa hawa panas dan api yang merambat. Sebagai pendaki yang harus menyelamatkan diri, tindakan apa yang paling logis dan aman untuk Anda lakukan?",
        options: [
            "Berlari secepat mungkin menuju puncak untuk melewati area yang terbakar sebelum api membesar.",
            "Turun ke lembah atau cekungan terdekat untuk berlindung dari api dan panas.",
            "Segera berbalik arah, berlari menuruni lereng menjauhi api, dan bergerak menyamping zig-zag untuk menghindari jalur utama tiupan angin yang membawa api.",
            "Berhenti dan mencoba membuat sekat bakar (membersihkan rumput sekitar Anda) untuk menghentikan laju api."
        ],
        answer: 2
    },
    {
        q: "Anda sedang berada di bibir kawah Gunung Ijen saat tiba-tiba terjadi letusan freatik. Semburan material dan gas vulkanik berbau belerang pekat tertiup angin ke arah Anda, menyebabkan mata perih dan sulit bernapas. Sebagai orang yang berada dalam jangkauan langsung bahaya, kombinasi tindakan penyelamatan diri apa yang harus Anda lakukan seketika juga?",
        options: [
            "Tetap tenang, keluarkan ponsel untuk merekam kejadian langka ini dari jarak dekat.",
            "Segera lari menuju pusat semburan untuk mencari bebatuan besar sebagai tempat berlindung.",
            "Segera lari menuruni gunung searah dengan tiupan angin agar lebih cepat sampai ke bawah.",
            "Sesegera mungkin gunakan baju atau kain basah untuk menutupi hidung dan mulut, lindungi mata, dan lari menjauhi kawah dengan arah menyamping dari arah tiupan angin."
        ],
        answer: 3
    },
    {
        q: "Guncangan gempa bumi yang kuat baru saja berhenti. Anda berada di ruang kelas lantai dua yang berantakan, beberapa teman panik dan berteriak. Anda ingat dari latihan evakuasi bahwa tindakan terburu-buru bisa berbahaya. Sebagai siswa yang memiliki sikap siaga bencana, tindakan apa yang akan Anda lakukan pada momen krusial ini?",
        options: [
            "Ikut berteriak dan menyuruh semua orang lari keluar secepat mungkin agar selamat.",
            "Mengabaikan teman-teman Anda dan segera bersembunyi kembali di bawah meja, menunggu bantuan datang.",
            "Tetap tenang, memeriksa kondisi diri sendiri, lalu dengan suara yang jelas mencoba menenangkan teman terdekat Anda. Anda berkata, \"Tetap di sini, lindungi kepala, kita tunggu arahan dari guru dan waspada gempa susulan.\"",
            "Segera mengambil tas dan barang-barang berharga Anda, lalu mencari jalan keluar sendiri tanpa mempedulikan yang lain.",
            "Mencoba menghubungi tim SAR atau pemadam kebakaran menggunakan ponsel Anda untuk melaporkan situasi darurat."
        ],
        answer: 2
    },
    {
        q: "Anda sedang berada di dalam mobil terjebak kemacetan di Jembatan Suramadu saat gempa bumi sangat kuat mengguncang. Jembatan berayun dan kepanikan terasa. Melihat karakteristik lokasi Anda, keputusan apa yang paling rasional untuk menjamin keselamatan Anda dan keluarga saat guncangan masih terjadi?",
        options: [
            "Segera keluar dari mobil dan berbaring di aspal jembatan untuk menghindari mobil yang bisa terguling.",
            "Tetap di dalam mobil, matikan mesin, aktifkan rem tangan, dan lindungi kepala sambil menunggu guncangan berhenti.",
            "Coba menyalip mobil lain dan bergegas keluar dari jembatan secepat mungkin.",
            "Keluar dari mobil dan berlari ke tepi jembatan untuk melompat ke sungai.",
            "Klakson terus-menerus untuk meminta bantuan dan memberi tahu orang lain."
        ],
        answer: 1
    },
    {
        q: "Anda sedang berwisata di dasar Air Terjun Coban Rondo yang dikelilingi tebing tinggi. Tiba-tiba, Anda mendengar suara gemuruh dan retakan dari dinding tebing, diikuti jatuhnya tanah. Menyadari posisi Anda di zona limpahan longsor, tindakan penyelamatan diri apa yang harus Anda prioritaskan?",
        options: [
            "Berlari dan berlindung di balik sebuah batu besar yang ada di dekat aliran air terjun.",
            "Segera berlari secepat mungkin melalui jalur setapak keluar, menjauhi semua dinding tebing dan menuju area parkir yang lebih terbuka dan datar.",
            "Berlari menuju area tepat di belakang air terjun, berharap ceruk tebing di sana aman.",
            "Berhenti untuk memastikan dari arah mana longsoran terbesar akan datang sebelum memutuskan untuk lari.",
            "Mencoba memanjat dinding tebing di sisi yang paling landai untuk mencapai tempat yang lebih tinggi."
        ],
        answer: 1
    },
    {
        q: "Anda tinggal di pesisir Sidoarjo. BMKG merilis peringatan dini potensi banjir rob historis. Ada dua pilihan lokasi mengungsi: Rumah Paman di desa pesisir sebelah di belakang tanggul baru, atau Rumah Nenek 5 km ke daratan di lokasi lebih tinggi dan bebas riwayat rob. Pilihan mengungsi ke mana yang menunjukkan pemahaman mitigasi risiko spasial yang paling unggul?",
        options: [
            "Tidak perlu mengungsi, cukup amankan barang-barang di rumah karena tanggul laut yang baru pasti akan melindungi seluruh kawasan.",
            "Mengungsi ke rumah Paman. Lokasinya lebih dekat dan berada di balik perlindungan fisik (tanggul laut) adalah pilihan yang paling logis.",
            "Mengungsi ke rumah Nenek. Meskipun lebih jauh, tindakan ini adalah bentuk menghindari risiko (risk avoidance) dengan cara keluar sepenuhnya dari zona potensi terdampak.",
            "Pergi ke bibir pantai untuk memantau langsung seberapa besar gelombang yang datang, baru setelah itu memutuskan akan mengungsi atau tidak.",
            "Bertahan di rumah, namun bersiap-siap di atap jika air benar-benar naik tinggi."
        ],
        answer: 2
    },
    {
        q: "Apa yang anda lakukan jika melihat sungai atau selokan yang penuh dengan sampah?",
        options: [
            "Membiarkan karena bukan tanggung jawab anda.",
            "Menambahnya dengan sampah.",
            "Menyuruh orang untuk membersihkan.",
            "Menunggu hujan agar sampah bisa terbawa hujan.",
            "Membersihkan sungai dan selokan dengan mengajak warga sekitar untuk mengurangi risiko bencana banjir."
        ],
        answer: 4
    },
    {
        q: "Apa prioritas anda jika sudah terdapat peringatan dini akan terjadi bencana banjir?",
        options: [
            "Evakuasi diri dan keluarga.",
            "Menyelamatkan barang mewah.",
            "Menyelamatkan hewan ternak.",
            "Menyelamatkan dokumen penting.",
            "Merekam kejadian kebencanaan."
        ],
        answer: 0
    },
    {
        q: "Tindakan paling efektif yang harus dilakukan saat air mulai naik dan memasuki rumah adalah...",
        options: [
            "Mengumpulkan barang-barang berharga di lantai dasar.",
            "Mencari tahu penyebab banjir dari media sosial.",
            "Menaiki atap rumah atau lantai atas yang lebih tinggi.",
            "Menelpon kerabat dan meminta bantuan.",
            "Tetap tinggal di rumah untuk mengamankan harta benda."
        ],
        answer: 2
    },
    {
        q: "Jika terdapat bangunan atau material yang rusak pasca banjir, apa yang anda lakukan?",
        options: [
            "Membiarkan saja karena bukan tanggung jawab anda.",
            "Membakar puing-puing agar cepat hilang.",
            "Memindahkan sendiri untuk membersihkan jalan.",
            "Mengumpulkan dan membuangnya di sungai.",
            "Melaporkan kepada tim penanggulangan bencana."
        ],
        answer: 4
    },
    {
        q: "Apa yang anda lakukan ketika terjadi bencana longsor?",
        options: [
            "Merekam kejadian bencana longsor",
            "Mengikuti arahan tim penyelamat",
            "Berteriak untuk menambah kepanikan",
            "Berlari di kawasan yang terjadi longsor",
            "Menyelamatkan benda yang tidak penting"
        ],
        answer: 1
    },
    {
        q: "Jika anda tinggal di daerah pesisir, tindakan paling penting yang anda lakukan adalah...",
        options: [
            "Mencari tahu penyebab tsunami di media sosial",
            "Menghafal nama-nama gunung api di seluruh Indonesia",
            "Mempersiapkan perahu penyelamat pribadi",
            "Berpartisipasi dalam simulasi evakuasi dan mengetahui rute evakuasi",
            "Tidak perlu melakukan apa-apa, karena pemerintah akan memberikan peringatan"
        ],
        answer: 3
    },
    {
        q: "Tindakan yang paling tepat untuk melindungi rumah anda dari potensi banjir akibat tsunami adalah...",
        options: [
            "Mengunci semua pintu dan jendela",
            "Mengosongkan rumah dan menunggu",
            "Membangun tanggul beton di sekitar rumah",
            "Membongkar semua furnitur di dalam rumah",
            "Menyimpan barang-barang berharga di tempat yang lebih tinggi"
        ],
        answer: 4
    },
    {
        q: "Jika anda berada di gedung tinggi dekat pantai, tindakan yang paling aman jika terjadi bencana tsunami yaitu...",
        options: [
            "Mengungsi ke lantai dasar",
            "Turun ke lobi dan menunggu instruksi",
            "Mengungsi ke lantai yang paling atas",
            "Berlari ke luar gedung",
            "Tetap bekerja karena gedung sudah dirancang tahan gempa"
        ],
        answer: 2
    },
    {
        q: "Jika anda menemukan kabel listrik tergeletak di jalan yang tergenang air pasca tsunami, apa yang anda lakukan?",
        options: [
            "Mencoba memindahkannya menggunakan tongkat atau alat lain",
            "Menanggapnya tidak berbahaya karena mungkin listrik sudah padam",
            "Berhati-hati melompatinya untuk menghindari kontak",
            "Menyuruh orang lain untuk memindahkan",
            "Menghubungi perusahaan listrik dan menjauhi area tersebut"
        ],
        answer: 4
    },
    {
        q: "Setelah kondisi dianggap aman, tindakan yang tepat saat kembali ke rumah yang rusak adalah...",
        options: [
            "Langsung masuk dan mulai membersihkan",
            "Mencari dan menyelamatkan hewan peliharaan terlebih dahulu",
            "Menyalakan listrik dan gas untuk melihat apakah masih berfungsi",
            "Membersihkan diri dengan cara mandi",
            "Memastikan tidak ada kerusakan struktural yang membahayakan sebelum masuk"
        ],
        answer: 4
    },
    {
        q: "Tindakan prabencana yang paling penting bagi warga yang tinggal di zona kawasan rawan bencana gunung api yaitu...",
        options: [
            "Membuat video dokumentasi tentang pemandangan gunung",
            "Membangun bunker di dalam rumah",
            "Melakukan ritual tradisional untuk menenangkan gunung",
            "Menanam pohon di lereng gunung",
            "Berpartisipasi aktif dalam simulasi evakuasi dan memahami peta bahaya"
        ],
        answer: 4
    },
    {
        q: "Pada tingkatan status awas level 3 gunung api, tindakan apa yang paling sesuai untuk masyarakat yang tinggal di lereng gunung?",
        options: [
            "Mulai mengungsi secara mandiri ke posko terdekat",
            "Menghubungi stasiun televisi untuk meminta laporan terbaru",
            "Menyimpan semua barang berharga di tempat yang aman",
            "Mempersiapkan tas siaga bencana dan memantau informasi dari pihak berwenang",
            "Menjalankan kegiatan sehari-hari seperti biasa"
        ],
        answer: 3
    },
    {
        q: "Sebagai tindakan pasca bencana setelah periode kekeringan berakhir dan hujan mulai turun, apa yang harus anda lakukan untuk memanfaatkan air hujan?",
        options: [
            "Menyalurkan air hujan langsung ke sumur tanpa filter",
            "Mengajukan komplain ke pemerintah tentang kurangnya infrastruktur penampungan air",
            "Menampung air hujan di wadah yang bersih untuk keperluan irigasi atau toilet",
            "Menggunakan air hujan untuk mandi dan mencuci pakaian tanpa pengolahan",
            "Membiarkan air hujan mengalir begitu saja"
        ],
        answer: 2
    },
];

// ─── SOAL SIKAP (Q41–Q60) ───
const questionsSikap = [
    {
        q: "Saat ditugaskan untuk mengedukasi mengenai bencana banjir kepada masyarakat apa hal yang anda sampaikan?",
        options: [
            "Membeli banyak rumah agar bisa berpindah tempat saat terjadi banjir",
            "Mengedukasi mengenai daerah rawan banjir",
            "Menyarankan warga untuk membangun rumah tanpa memperhatikan wilayah",
            "Menyarankan untuk menebang seluruh pohon",
            "Menyarankan warga untuk membuat perahu untuk jaga-jaga jika terjadi banjir"
        ],
        answer: 1
    },
    {
        q: "Sikap yang harus dimiliki masyarakat dalam prabencana banjir adalah...",
        options: [
            "Menunggu instruksi dari pemerintah sebelum bertindak",
            "Memiliki kesadaran tinggi untuk berpartisipasi dalam kegiatan gotong royong membersihkan saluran air",
            "Menganggap banjir adalah takdir yang tidak bisa diubah",
            "Bersikap tenang dan sabar menunggu bantuan",
            "Membangun posko pengungsian secara mandiri"
        ],
        answer: 1
    },
    {
        q: "Saat anda ditugaskan untuk membantu evakuasi saat bencana banjir, anda memprioritaskan siapa?",
        options: [
            "Korban terjebak",
            "Anak-anak dan bayi",
            "Remaja",
            "Lansia",
            "Dewasa"
        ],
        answer: 1
    },
    {
        q: "Saat anda membersihkan rumah dan mengetahui salah satu keluarga anda menggunakan air bekas banjir untuk bersih-bersih, apa yang anda lakukan?",
        options: [
            "Membiarkan karena air bersih masih sulit",
            "Membantunya untuk membersihkan",
            "Memberi tahu agar menggunakan air bersih untuk membersihkan rumah",
            "Mencela karena membersihkan dengan air bekas banjir dapat membawa penyakit",
            "Memberitahu agar tidak ikut bersih-bersih"
        ],
        answer: 2
    },
    {
        q: "Sikap yang mencerminkan ketahanan dan resiliensi dalam menghadapi kondisi pasca bencana adalah...",
        options: [
            "Memulai upaya pembersihan dan perbaikan secara mandiri atau bersama komunitas",
            "Menuntut kompensasi dari pemerintah secepatnya",
            "Meratapi keadaan dan menunggu bantuan sepenuhnya dari pemerintah",
            "Meninggalkan lokasi bencana dan mencari tempat tinggal baru",
            "Mengisolasi diri dari lingkungan sekitar"
        ],
        answer: 0
    },
    {
        q: "Bagaimana cara anda mengedukasi warga yang tinggal di kawasan rawan bencana longsor?",
        options: [
            "Memberitahu ciri-ciri cara menghadapi bencana longsor mulai dari prabencana, saat bencana, dan pasca bencana",
            "Membiarkan saja karena bukan salah satu dari warga yang tinggal di kawasan rawan longsor",
            "Mengedukasi dengan cara menakut-nakuti",
            "Menyalahkan warga karena tinggal di kawasan rawan bencana longsor",
            "Meremehkan pengetahuan warga tentang bencana longsor"
        ],
        answer: 0
    },
    {
        q: "Saat terjadi longsor namun terdapat seseorang yang sibuk merekam kejadian longsor apa yang anda lakukan?",
        options: [
            "Membiarkan karena itu hak mereka untuk merekam",
            "Ikut merekam kejadian longsor",
            "Memberitahu agar menutup kamera dan segera berlari ke tempat yang aman",
            "Memberitahu dengan cara mencela",
            "Menggunakan kekerasan agar orang tersebut menjauh dari bencana longsor"
        ],
        answer: 2
    },
    {
        q: "Apa yang anda lakukan ketika kedapatan tetangga anda ingin kembali ke rumah setelah kejadian longsor?",
        options: [
            "Memberitahu agar menahan diri dan menunggu arahan dari petugas keamanan untuk situasi yang lebih aman",
            "Membiarkannya karena bukan tanggung jawab anda",
            "Ikut kembali ke rumah untuk menyelamatkan barang",
            "Memberitahu dengan kekerasan"
        ],
        answer: 0
    },
    {
        q: "Pentingnya berpartisipasi dalam simulasi evakuasi bencana tsunami yaitu...",
        options: [
            "Agar dikenal sebagai warga patuh dan peduli",
            "Membiasakan diri dengan rute evakuasi dan titik kumpul",
            "Untuk memenuhi program pemerintah",
            "Untuk mendapatkan sertifikat pelatihan resmi",
            "Untuk meramaikan simulasi bencana tsunami"
        ],
        answer: 1
    },
    {
        q: "Sikap yang menunjukan kewaspadaan prabencana tsunami yaitu...",
        options: [
            "Menghafal nomor telepon darurat",
            "Menyiapkan perahu pribadi untuk evakuasi di laut",
            "Mengikuti perkembangan berita dan informasi resmi dari BMKG atau lembaga terkait",
            "Berlatih lari cepat setiap hari",
            "Berlatih berenang dalam ombak yang besar dan kuat"
        ],
        answer: 2
    },
    {
        q: "Jika anda mendapati seseorang yang bermain di tengah laut yang surut setelah terjadi gempa bumi, apa yang akan anda lakukan?",
        options: [
            "Membiarkannya",
            "Ikut bermain",
            "Memberitahu agar segera menjauh karena akan terjadi bencana tsunami",
            "Memberitahu dengan cara yang kasar",
            "Membawakan perahu untuk berlayar ke tengah laut"
        ],
        answer: 2
    },
    {
        q: "Bagaimana sikap anda saat mendengar suara sirine peringatan tsunami?",
        options: [
            "Menghubungi petugas berwenang untuk mengkonfirmasi",
            "Memberitahu tetangga sebelum anda mulai mengungsi",
            "Mengabaikan jika cuaca terlihat cerah dan terang",
            "Segera mencari tempat evakuasi",
            "Berlari ke pantai untuk merekam kejadian"
        ],
        answer: 3
    },
    {
        q: "Jika anda menemukan seseorang yang terluka dalam bencana tsunami, langkah pertama yang harus anda lakukan yaitu...",
        options: [
            "Menelpon layanan darurat dan memberikan informasi yang jelas tentang kondisi korban",
            "Memindahkan korban secepatnya ke tempat yang aman",
            "Berteriak meminta bantuan tim penyelamat",
            "Memberikan pertolongan sebatas kemampuan anda, jika memungkinkan",
            "Tidak melakukan apa-apa"
        ],
        answer: 0
    },
    {
        q: "Bagaimana seharusnya anda berinteraksi dengan anak-anak setelah bencana tsunami?",
        options: [
            "Menyuruh mereka untuk tidak membicarakan bencana lagi",
            "Mengabaikan mereka dan membiarkan mereka bermain sendiri",
            "Memberi tahu mereka bahwa bencana adalah hal yang biasa terjadi",
            "Menjawab pertanyaan mereka dengan jujur dan memberi rasa aman",
            "Menjawab pertanyaan mereka dengan menakut-nakuti"
        ],
        answer: 3
    },
    {
        q: "Sikap yang paling tepat dalam mempersiapkan kebutuhan logistik prabencana adalah...",
        options: [
            "Berbelanja persediaan makanan untuk satu tahun",
            "Tidak perlu menyiapkan apa-apa karena pemerintah akan membantu",
            "Mengumpulkan semua barang dari rumah dan menyimpannya di satu tempat",
            "Menyimpan uang tunai di bank",
            "Membuat daftar kontak penting dan nomor telepon darurat"
        ],
        answer: 4
    },
    {
        q: "Sikap yang harus dihindari saat berada di tengah kerumunan yang panik saat gempa adalah...",
        options: [
            "Meneriaki orang lain untuk tenang",
            "Mencoba memanjat orang lain untuk keluar",
            "Menunggu sampai kerumunan sepi",
            "Berusaha menyikut orang lain untuk keluar dari kerumunan",
            "Tetap bergerak perlahan dan mencari jalan keluar yang aman"
        ],
        answer: 3
    },
    {
        q: "Sikap yang paling tepat dalam hal membantu orang tua atau orang dengan keterbatasan mobilitas saat gempa adalah...",
        options: [
            "Berteriak kepada mereka untuk berlari ke tempat terbuka",
            "Meninggalkan mereka di dalam rumah dan mencari bantuan",
            "Menarik mereka keluar rumah dengan paksa",
            "Memberikan instruksi yang jelas dan tenang untuk berlindung di tempat yang paling aman",
            "Menggendong mereka dan membawa mereka ke tempat yang aman"
        ],
        answer: 3
    },
    {
        q: "Sikap yang paling tepat dalam hal membantu orang lain saat gempa adalah...",
        options: [
            "Berlomba-lomba untuk menjadi yang pertama membantu",
            "Membantu orang lain tanpa memikirkan keselamatan diri sendiri",
            "Memberikan pertolongan pertama kepada yang membutuhkan setelah memastikan area aman",
            "Menunggu sampai ada arahan dari pihak berwenang sebelum bertindak",
            "Mencari teman atau keluarga sebelum membantu orang lain"
        ],
        answer: 2
    },
    {
        q: "Sikap yang paling tepat dalam hal komunikasi dengan anak-anak setelah gempa adalah...",
        options: [
            "Menyembunyikan perasaan anda dan mengatakan semua baik-baik saja",
            "Memberikan mereka mainan baru agar mereka tidak memikirkan gempa",
            "Mendorong mereka untuk membicarakan perasaan mereka dan memberikan dukungan emosional",
            "Memaksa mereka untuk tidak takut",
            "Membiarkan mereka menonton berita tanpa pengawasan"
        ],
        answer: 2
    },
    {
        q: "Jika anda bertanggung jawab dalam mengelola lingkungan perumahan sikap prabencana kekeringan yang paling tepat terkait penampungan air adalah...",
        options: [
            "Menunggu sampai kekeringan benar-benar parah baru bertindak",
            "Hanya membeli air kemasan dalam jumlah besar untuk seluruh perumahan",
            "Mulai merencanakan dan mengusulkan pembangunan fasilitas penampungan air komunal",
            "Menyatakan bahwa penampungan air adalah tanggung jawab masing-masing individu",
            "Menunda pembangunan fasilitas penampungan air karena biaya yang mahal"
        ],
        answer: 2
    },
];

// ─── SOAL VISUAL KEBENCANAAN (Q61–Q95) ───
// SKOR: Soal 1-5 = 2 poin, Soal 6-35 = 3 poin → Total = 100
// GAMBAR: Ganti nama file di field "image" dengan file gambar Anda.
//         Letakkan file gambar di folder yang sama dengan quiz.html.
//         Contoh: image: "visual_1.png" → file gambar bernama visual_1.png
const questionsVisual = [
    // ══════ SOAL 1–5 (masing-masing 2 poin) ══════
    {
        image: "visual_1.png",
        q: "Perhatikan gambar berikut. Menurut saudara gambar tersebut menggambarkan informasi tentang.....",
        options: [
            "Tempat pengungsian",
            "Lokasi Posko",
            "Tempat pengungsian",
            "Titik kumpul sementara",
            "Titik kumpul"
        ],
        answer: 3
    },
    {
        image: "visual_2.png",
        q: "Setelah memahami rambu di atas, apa yang perlu kita lakukan saat terjadi bencana gempa bumi.....",
        options: [
            "Menuju titik kumpul",
            "Berdiam di tempat",
            "Mencari perlindungan sementara",
            "Berlari dan berteriak minta tolong",
            "Menuju titik kumpul setelah gempa reda"
        ],
        answer: 1
    },
    {
        image: "visual_3.png",
        q: "Menurut PERATURAN KEPALA BADAN NASIONAL PENANGGULANGAN BENCANA NOMOR 07 TAHUN 2015, warna berikut digunakan untuk menginformasikan rambu.....",
        options: [
            "Petunjuk",
            "Peringatan",
            "Perintah",
            "Larangan",
            "Tambahan"
        ],
        answer: 0
    },
    {
        image: "visual_4.png",
        q: "Warna kuning, menurut PERATURAN KEPALA BADAN NASIONAL PENANGGULANGAN BENCANA NOMOR 07 TAHUN 2015, digunakan untuk menginformasikan rambu.....",
        options: [
            "Petunjuk",
            "Peringatan",
            "Perintah",
            "Larangan",
            "Tambahan"
        ],
        answer: 1
    },
    {
        image: "visual_5.png",
        q: "Warna merah berdasarkan PERATURAN KEPALA BADAN NASIONAL PENANGGULANGAN BENCANA NOMOR 07 TAHUN 2015, rambu yang digunakan untuk.....",
        options: [
            "Petunjuk",
            "Peringatan",
            "Perintah",
            "Larangan",
            "Tambahan"
        ],
        answer: 3
    },
    // ══════ SOAL 6–35 (masing-masing 3 poin) ══════
    {
        image: "visual_6.png",
        q: "Rambu bencana berikut menginformasikan petunjuk tentang.....",
        options: [
            "Tempat pengungsian",
            "Lokasi Posko",
            "Tempat pengungsian",
            "Titik kumpul sementara",
            "Larangan"
        ],
        answer: 0
    },
    {
        image: "visual_7.png",
        q: "Rambu bencana berikut menginformasikan petunjuk tentang.....",
        options: [
            "Tempat pengungsian",
            "Lokasi Posko",
            "Tempat pengungsian",
            "Titik kumpul sementara",
            "Larangan"
        ],
        answer: 1
    },
    {
        image: "visual_8.png",
        q: "Rambu bencana berikut menginformasikan petunjuk tempat untuk.....",
        options: [
            "Posko Dapur Umum",
            "Lokasi Posko",
            "Tempat pengungsian",
            "Titik kumpul sementara",
            "Membuat api dan memadamkan api"
        ],
        answer: 4
    },
    {
        image: "visual_9.png",
        q: "Rambu disamping menunjukkan informasi tentang.....",
        options: [
            "Gunung",
            "Jalur Evakuasi",
            "Jalur evakuasi gunungapi",
            "Jalur pendakian gunungapi",
            "Jalur alternatif"
        ],
        answer: 1
    },
    {
        image: "visual_10.png",
        q: "Rambu sebagaimana no 09, merupakan penyajian rambu tentang jalur evakuasi yang memadukan unsur.....",
        options: [
            "Arah",
            "Gambar",
            "Kata-kata",
            "Kata-kata dan arah",
            "Kata-kata, gambar, dan arah"
        ],
        answer: 4
    },
    {
        image: "visual_11.png",
        q: "Menurut saudara berdasarkan rambu berikut, ke arah manakah kita harus bergerak menyelamatkan diri......",
        options: [
            "Barat",
            "Utara",
            "Selatan",
            "Timur",
            "Tenggara"
        ],
        answer: 3
    },
    {
        image: "visual_12.png",
        q: "Papan Informasi disamping menunjukkan informasi tentang ......",
        options: [
            "Tempat pengungsian Stadion Maguwo",
            "Jalur evakuasi",
            "Posko bencana",
            "Tempat Pengungsian",
            "Stadion Maguwo"
        ],
        answer: 0
    },
    {
        image: "visual_13.png",
        q: "Rambu berikut menunjukkan sebuah peringatan. Peringatan apakah yang dimaksud dari visual yang tergambar.....",
        options: [
            "Peringatan berada pada kawasan rawan bencana awan panas",
            "Peringatan berada pada kawasan rawan bencana gempabumi",
            "Peringatan berada pada kawasan rawan bencana gunungapi",
            "Peringatan berada pada kawasan rawan bencana lahar panas",
            "Peringatan berada pada kawasan rawan lahar dingin"
        ],
        answer: 2
    },
    {
        image: "visual_14.png",
        q: "Rambu berikut menunjukkan sebuah peringatan. Menurut saudara peringatan apakah yang dimaksud....",
        options: [
            "Peringatan berada pada kawasan rawan bencana awan panas",
            "Peringatan berada pada kawasan rawan bencana gempabumi",
            "Peringatan berada pada kawasan rawan bencana gunungapi",
            "Peringatan berada pada kawasan rawan bencana lahar panas",
            "Peringatan berada pada kawasan rawan lahar dingin"
        ],
        answer: 1
    },
    {
        image: "visual_15.png",
        q: "Rambu berikut menunjukkan sebuah peringatan. Menurut saudara peringatan apakah yang dimaksud....",
        options: [
            "Peringatan berada pada kawasan rawan bencana tanah longsor",
            "Peringatan berada pada kawasan rawan bencana gempabumi",
            "Peringatan berada pada kawasan rawan bencana banjir bandang",
            "Peringatan berada pada kawasan rawan bencana lahar panas",
            "Peringatan berada pada kawasan rawan gerakan tanah"
        ],
        answer: 4
    },
    {
        image: "visual_16.png",
        q: "Rambu berikut menunjukkan sebuah peringatan. Menurut saudara peringatan apakah yang dimaksud....",
        options: [
            "Peringatan berada pada kawasan rawan bencana tanah longsor",
            "Peringatan berada pada kawasan rawan bencana gerakan tanah sebelah kanan",
            "Peringatan berada pada kawasan rawan bencana banjir bandang",
            "Peringatan berada pada kawasan rawan bencana lahar dingin",
            "Peringatan berada pada kawasan rawan gerakan tanah"
        ],
        answer: 1
    },
    {
        image: "visual_17.png",
        q: "Rambu berikut menunjukkan sebuah peringatan. Menurut saudara peringatan apakah yang dimaksud....",
        options: [
            "Peringatan berada pada kawasan rawan bencana tsunami",
            "Peringatan berada pada kawasan rawan bencana banjir bandang",
            "Peringatan berada pada kawasan rawan bencana angin topan",
            "Peringatan berada pada kawasan rawan bencana gempabumi",
            "Peringatan berada pada kawasan rawan banjir"
        ],
        answer: 0
    },
    {
        image: "visual_18.png",
        q: "Rambu disamping menunjukkan sebuah peringatan. Menurut saudara peringatan apakah yang dimaksud....",
        options: [
            "Peringatan berada pada kawasan rawan bencana tsunami",
            "Peringatan berada pada kawasan rawan bencana banjir bandang",
            "Peringatan berada pada kawasan rawan bencana angin topan",
            "Peringatan berada pada kawasan rawan bencana gempabumi",
            "Peringatan berada pada kawasan rawan bencana banjir"
        ],
        answer: 4
    },
    {
        image: "visual_19.png",
        q: "Rambu disamping berikut ini menggambarkan informasi tentang kawasan rawan bencana.....",
        options: [
            "Peringatan rawan bencana tsunami",
            "Peringatan rawan bencana angin ribut",
            "Peringatan rawan bencana kabut asap",
            "Peringatan rawan kebakaran hutan",
            "Peringatan berada pada kawasan rawan bencana banjir"
        ],
        answer: 3
    },
    {
        image: "visual_20.png",
        q: "Berdasarkan informasi rambu disamping, saudara sedang berada pada kawasan rawan bencana .......",
        options: [
            "Peringatan rawan bencana kekeringan",
            "Peringatan rawan bencana meteorologi",
            "Peringatan rawan bencana erupsi gunungapi",
            "Peringatan rawan kebakaran hutan",
            "Peringatan berada pada kawasan rawan bencana banjir"
        ],
        answer: 2
    },
    {
        image: "visual_21.png",
        q: "Berdasarkan informasi rambu di samping, saudara dilarang melakukan aktivitas......",
        options: [
            "Lari",
            "Berenang",
            "Berdayung",
            "Berkemah",
            "Menyeberang"
        ],
        answer: 1
    },
    {
        image: "visual_22.png",
        q: "Berdasarkan informasi rambu di samping, saudara dilarang melakukan aktivitas......",
        options: [
            "Lari",
            "Berenang",
            "Berdayung",
            "Berkemah",
            "Menyeberang"
        ],
        answer: 3
    },
    {
        image: "visual_23.png",
        q: "Berdasarkan informasi rambu di samping, saudara dilarang melakukan aktivitas......",
        options: [
            "Merokok",
            "Membuang korek api dan puntung rokok",
            "Menyalakan api",
            "Membuang korek api",
            "Bermain kembang api"
        ],
        answer: 1
    },
    {
        image: "visual_24.png",
        q: "Berdasarkan informasi rambu di samping, saudara dilarang melakukan aktivitas......",
        options: [
            "Larangan membuat api di hutan",
            "Larangan membuang korek api dan puntung rokok",
            "Larangan membakar hutan",
            "Larangan membuat api unggun",
            "Larangan menyalakan api"
        ],
        answer: 0
    },
    {
        image: "visual_25.png",
        q: "Berdasarkan informasi rambu di samping, saudara dilarang melakukan aktivitas......",
        options: [
            "Larangan ada api",
            "Larangan membuang puntung rokok",
            "Larangan membakar hutan",
            "Larangan merokok",
            "Larangan memasuki kawasan rawan kebakaran hutan dengan merokok"
        ],
        answer: 4
    },
    {
        image: "visual_26.png",
        q: "Rambu disamping merupakan rambu penjelas yang artinya....",
        options: [
            "Kekiri 500 m",
            "Belok kekanan 500 m",
            "Kekanan 500 m",
            "Jalan kekanan 500 m",
            "Jarak 500 m"
        ],
        answer: 2
    },
    {
        image: "visual_27.png",
        q: "Berdasarkan informasi rambu di samping, menunjukkan informasi yang menjelaskan tentang......",
        options: [
            "Rambu utama",
            "Rambu penjelas",
            "Rambu arah",
            "Rambu keterangan",
            "Rambu anjuran"
        ],
        answer: 1
    },
    {
        image: "visual_28.png",
        q: "Rambu disamping merupakan rambu penjelas yang artinya....",
        options: [
            "Kekiri 500 m",
            "Belok kekanan 500 m",
            "Kekanan 500 m",
            "Jalan kekanan 500 m",
            "Jarak 500 m"
        ],
        answer: 0
    },
    {
        image: "visual_29.png",
        q: "Rambu disamping adalah rambu penjelas. Berdasarkan rambu tersebut bagaimanakah cara membaca rambu tersebut yang benar.....",
        options: [
            "Jalur evakuasi 500 m dari rambu kekiri",
            "Jalur evakuasi berada 500 m dari rambu ke kanan",
            "Jalur evakuasi berada 500 m dari rambu",
            "Jalur evakuasi kurang lebih 500 m dari rambu",
            "Jalur evakuasi berjarak 500 m dari rambu"
        ],
        answer: 2
    },
    {
        image: "visual_30.png",
        q: "Cara membaca rambu penjelas berikut yang benar adalah.....",
        options: [
            "Tempat pengungsian berada 500 m dari rambu",
            "Tempat pengungsian berada 500 m dari rambu ke kanan",
            "Tempat pengungsian berada 500 m dari rambu ke kiri",
            "Tempat pengungsian berada 500 m dari rambu ke utara",
            "Tempat pengungsian berada 500 m dari rambu ke barat"
        ],
        answer: 2
    },
    {
        image: "visual_31.png",
        q: "Rambu bahaya sering dipasang di tempat-tempat umum yang sering dikunjungi orang ataupun tempat wisata yang memiliki potensi bahaya. Menurut saudara rambu berikut menginformasikan kondisi lingkungan seperti apa.....",
        options: [
            "Papan informasi jenis bahaya",
            "Papan informasi resiko bahaya",
            "Papan informasi potensi bahaya",
            "Papan informasi kawasan rawan bencana",
            "Papan informasi penanda tempat bahaya"
        ],
        answer: 0
    },
    {
        image: "visual_32.png",
        q: "Rambu bahaya sering dipasang di tempat-tempat umum yang sering dikunjungi orang ataupun tempat wisata yang memiliki potensi bahaya. Menurut saudara rambu berikut menginformasikan kondisi lingkungan seperti apa.....",
        options: [
            "Papan informasi jenis bahaya",
            "Papan informasi resiko bahaya",
            "Papan informasi potensi bahaya",
            "Papan informasi kawasan rawan bencana",
            "Papan informasi penanda tempat bahaya"
        ],
        answer: 3
    },
    {
        image: "visual_33.png",
        q: "Rambu bahaya sering dipasang di tempat-tempat umum yang sering dikunjungi orang ataupun tempat wisata yang memiliki potensi bahaya. Menurut saudara rambu berikut menginformasikan kondisi lingkungan seperti apa.....",
        options: [
            "Papan informasi jenis bahaya",
            "Papan informasi resiko bahaya",
            "Papan informasi potensi bahaya",
            "Papan informasi kawasan rawan bencana",
            "Papan informasi penanda tempat bahaya"
        ],
        answer: 4
    },
    {
        image: "visual_34.png",
        q: "Safety sign adalah simbol grafis yang memiliki arti tertentu, apakah fungsi dari safety sign .......",
        options: [
            "Jalur evakuasi",
            "Menunjukkan arah jalan keluar",
            "Menunjukkan jalur evakuasi",
            "Menunjukkan jalan alternatif",
            "Menunjukkan jalan darurat"
        ],
        answer: 1
    },
    {
        image: "visual_35.png",
        q: "Jika saat terjadi gempa posisi Anda sedang di AULA, semua ruangan penuh dengan kegiatan dan terisi banyak orang. Jika kondisi tersebut terjadi apakah tindakan yang saudara lakukan untuk menyelamatkan diri....",
        options: [
            "Menunggu hingga gempa selesai",
            "Menunggu semua orang turun",
            "Menunggu situasi aman dan keluar sesuai antrian",
            "Lari secepat mungkin untuk segera dapat keluar dari ruangan",
            "Mengikuti arahan dan keluar sesuai prosedur"
        ],
        answer: 4
    },
];

const ALL_SECTIONS = [questionsPengetahuan, questionsKeterampilan, questionsSikap, questionsVisual];


// ═══════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════

let userData = { nama: '', sekolah: '', kelas: '', nis: '' };
let startTime = null;
let endTime = null;

// Per-section state
let sectionAnswers = [
    new Array(20).fill(null), // Pengetahuan
    new Array(20).fill(null), // Keterampilan
    new Array(20).fill(null), // Sikap
    new Array(35).fill(null), // Visual (35 soal)
];
let sectionScores = [null, null, null, null]; // null = not completed
let sectionCompleted = [false, false, false, false];

// Active quiz state
let currentSection = -1;
let currentQuestion = 0;
let timerInterval = null;
let timerSeconds = 0;


// ═══════════════════════════════════════════════════
//  STEP NAVIGATION
// ═══════════════════════════════════════════════════

function showStep(stepId) {
    document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
    const step = document.getElementById(stepId);
    if (step) {
        step.classList.add('active');
        step.style.animation = 'none';
        step.offsetHeight; // trigger reflow
        step.style.animation = '';
    }
}


// ═══════════════════════════════════════════════════
//  STEP 1: REGISTRATION
// ═══════════════════════════════════════════════════

function handleRegistration(e) {
    e.preventDefault();
    
    userData.nama = document.getElementById('namaLengkap').value.trim();
    userData.sekolah = document.getElementById('asalSekolah').value.trim();
    userData.kelas = document.getElementById('kelas').value.trim();
    userData.nis = document.getElementById('nis').value.trim();

    if (!userData.nama || !userData.sekolah || !userData.kelas) {
        alert('Mohon lengkapi semua field yang wajib diisi.');
        return false;
    }

    // Record start time
    startTime = new Date();

    // Update user badge
    document.getElementById('userName').textContent = userData.nama;

    showStep('stepSelect');
    return false;
}


// ═══════════════════════════════════════════════════
//  STEP 2: SECTION SELECTION
// ═══════════════════════════════════════════════════

function updateSelectionUI() {
    let completedCount = 0;

    for (let i = 0; i < 4; i++) {
        const card = document.getElementById(`sectionCard${i}`);
        const status = document.getElementById(`status${i}`);
        const btn = card.querySelector('.section-start-btn');

        if (sectionCompleted[i]) {
            completedCount++;
            card.classList.add('completed');
            status.className = 'section-card-status done';
            status.innerHTML = `<span class="status-dot"></span><span>Selesai — Skor: ${sectionScores[i]}/100</span>`;
            btn.textContent = 'Selesai ✓';
            btn.disabled = true;
        }
    }

    // Update progress
    const pct = (completedCount / 4) * 100;
    document.getElementById('overallProgress').style.width = pct + '%';
    document.getElementById('progressText').textContent = `${completedCount} dari 4 kategori selesai`;

    // Enable finish button when all 4 done
    document.getElementById('finishAllBtn').disabled = completedCount < 4;
}


// ═══════════════════════════════════════════════════
//  STEP 3: QUIZ LOGIC
// ═══════════════════════════════════════════════════

function startSection(sectionIndex) {
    if (sectionCompleted[sectionIndex]) return;

    currentSection = sectionIndex;
    currentQuestion = 0;

    // Setup UI
    document.getElementById('quizSectionTitle').textContent = SECTION_NAMES[sectionIndex];
    
    showStep('stepQuiz');
    renderQuestion();
    renderDots();
    startTimer();
}

function renderQuestion() {
    const questions = ALL_SECTIONS[currentSection];
    const q = questions[currentQuestion];
    const letters = ['A', 'B', 'C', 'D', 'E'];

    document.getElementById('qNumber').textContent = currentQuestion + 1;
    document.getElementById('qText').textContent = q.q;
    document.getElementById('quizQuestionCount').textContent = `Soal ${currentQuestion + 1} dari ${questions.length}`;

    const imgContainer = document.getElementById('qImageContainer');
    if (imgContainer) {
        if (q.image) {
            imgContainer.innerHTML = `<img src="${q.image}" alt="Gambar Soal" style="max-width: 100%; max-height: 350px; border-radius: 8px; margin: 16px 0; object-fit: contain;" />`;
            imgContainer.style.display = 'block';
        } else {
            imgContainer.style.display = 'none';
        }
    }

    const optionsContainer = document.getElementById('qOptions');
    optionsContainer.innerHTML = '';

    q.options.forEach((opt, i) => {
        const selected = sectionAnswers[currentSection][currentQuestion] === i;
        const div = document.createElement('div');
        div.className = `quiz-option${selected ? ' selected' : ''}`;
        div.onclick = () => selectAnswer(i);
        div.innerHTML = `
            <div class="option-letter">${letters[i]}</div>
            <div class="option-text">${opt}</div>
        `;
        optionsContainer.appendChild(div);
    });

    // Navigation buttons
    document.getElementById('prevBtn').disabled = currentQuestion === 0;
    document.getElementById('nextBtn').style.display = currentQuestion === questions.length - 1 ? 'none' : 'flex';
    document.getElementById('submitSectionBtn').style.display = currentQuestion === questions.length - 1 ? 'flex' : 'none';
}

function renderDots() {
    const dotsContainer = document.getElementById('questionDots');
    const questions = ALL_SECTIONS[currentSection];
    dotsContainer.innerHTML = '';

    for (let i = 0; i < questions.length; i++) {
        const dot = document.createElement('button');
        dot.className = 'q-dot';
        if (i === currentQuestion) dot.classList.add('active');
        if (sectionAnswers[currentSection][i] !== null) dot.classList.add('answered');
        dot.textContent = i + 1;
        dot.onclick = () => goToQuestion(i);
        dotsContainer.appendChild(dot);
    }
}

function selectAnswer(optionIndex) {
    sectionAnswers[currentSection][currentQuestion] = optionIndex;
    renderQuestion();
    renderDots();
}

function nextQuestion() {
    const questions = ALL_SECTIONS[currentSection];
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
        renderDots();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
        renderDots();
    }
}

function goToQuestion(index) {
    currentQuestion = index;
    renderQuestion();
    renderDots();
}

function backToSelect() {
    if (confirm('Apakah Anda yakin ingin kembali? Progress soal pada kategori ini akan hilang.')) {
        stopTimer();
        sectionAnswers[currentSection] = new Array(ALL_SECTIONS[currentSection].length).fill(null);
        currentSection = -1;
        showStep('stepSelect');
    }
}

function submitSection() {
    const unanswered = sectionAnswers[currentSection].filter(a => a === null).length;
    
    if (unanswered > 0) {
        if (!confirm(`Masih ada ${unanswered} soal yang belum dijawab. Yakin ingin mengumpulkan?`)) {
            return;
        }
    }

    stopTimer();

    // Calculate score
    const questions = ALL_SECTIONS[currentSection];
    let score = 0;

    if (currentSection === 3) {
        // ═══ VISUAL: Skor khusus ═══
        // Soal 1-5 (index 0-4) = 2 poin per soal
        // Soal 6-35 (index 5-34) = 3 poin per soal
        // Total maksimal = (5×2) + (30×3) = 10 + 90 = 100
        for (let i = 0; i < questions.length; i++) {
            if (sectionAnswers[currentSection][i] === questions[i].answer) {
                score += (i < 5) ? 2 : 3;
            }
        }
        sectionScores[currentSection] = score;
    } else {
        // ═══ Pengetahuan / Keterampilan / Sikap: 5 poin per soal ═══
        for (let i = 0; i < questions.length; i++) {
            if (sectionAnswers[currentSection][i] === questions[i].answer) {
                score++;
            }
        }
        sectionScores[currentSection] = score * 5; // 20 soal × 5 = 100
    }

    sectionCompleted[currentSection] = true;

    // Go back to selection
    showStep('stepSelect');
    updateSelectionUI();
}


// ═══════════════════════════════════════════════════
//  TIMER
// ═══════════════════════════════════════════════════

function startTimer() {
    timerSeconds = TIMER_MINUTES * 60;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timerSeconds--;
        updateTimerDisplay();

        if (timerSeconds <= 60) {
            document.getElementById('quizTimer').classList.add('warning');
        }

        if (timerSeconds <= 0) {
            clearInterval(timerInterval);
            alert('⏰ Waktu habis! Jawaban Anda akan dikumpulkan secara otomatis.');
            submitSection();
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    document.getElementById('quizTimer').classList.remove('warning');
}

function updateTimerDisplay() {
    const min = Math.floor(timerSeconds / 60);
    const sec = timerSeconds % 60;
    document.getElementById('timerDisplay').textContent =
        `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}


// ═══════════════════════════════════════════════════
//  STEP 4: RESULTS
// ═══════════════════════════════════════════════════

function showResults() {
    endTime = new Date();

    const s0 = sectionScores[0] || 0;
    const s1 = sectionScores[1] || 0;
    const s2 = sectionScores[2] || 0;
    const s3 = sectionScores[3] || 0;
    const total = s0 + s1 + s2 + s3;

    document.getElementById('scorePengetahuan').textContent = s0;
    document.getElementById('scoreKeterampilan').textContent = s1;
    document.getElementById('scoreSikap').textContent = s2;
    if (document.getElementById('scoreVisual')) document.getElementById('scoreVisual').textContent = s3;
    document.getElementById('totalScore').textContent = `${total} / 400`;
    document.getElementById('resultsUserName').textContent = `${userData.nama} — ${userData.sekolah}`;
    document.getElementById('totalDuration').textContent = formatDuration(startTime, endTime);

    // ✅ Save result to localStorage
    saveResultToStorage();

    // ✅ Send result to Google Sheets (if configured)
    sendToGoogleSheets();

    showStep('stepResults');
}

function formatDuration(start, end) {
    if (!start || !end) return '00:00';
    const diffMs = end - start;
    const totalSec = Math.floor(diffMs / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}


// ═══════════════════════════════════════════════════
//  DATA PERSISTENCE — localStorage
// ═══════════════════════════════════════════════════

const STORAGE_KEY = 'csda_quiz_results';

function buildResultRow() {
    const timestamp = new Date().toLocaleString('id-ID');
    const duration = formatDuration(startTime, endTime);
    const answerLetters = ['A', 'B', 'C', 'D', 'E'];
    const allAnswers = {};

    let qCounter = 1;
    for (let s = 0; s < 4; s++) {
        const sectionLen = ALL_SECTIONS[s].length;
        for (let i = 0; i < sectionLen; i++) {
            const ans = sectionAnswers[s][i];
            allAnswers[`Q${qCounter}`] = ans !== null ? answerLetters[ans] : '';
            qCounter++;
        }
    }

    return {
        'Timestamp': timestamp,
        'Nama': userData.nama,
        'Asal Sekolah': userData.sekolah,
        'Kelas': userData.kelas,
        'NIS': userData.nis || '-',
        'Waktu Pengerjaan': duration,
        'Total Skor Pengetahuan': sectionScores[0] || 0,
        'Total Skor Keterampilan': sectionScores[1] || 0,
        'Total Skor Sikap': sectionScores[2] || 0,
        'Total Skor Visual': sectionScores[3] || 0,
        ...allAnswers,
    };
}

function saveResultToStorage() {
    try {
        const results = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const row = buildResultRow();
        results.push(row);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
        console.log('✅ Hasil kuis tersimpan. Total data:', results.length);
    } catch (err) {
        console.warn('⚠️ Gagal menyimpan ke localStorage:', err);
    }
}

function getAllResults() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
        return [];
    }
}


// ═══════════════════════════════════════════════════
//  GOOGLE SHEETS INTEGRATION
//  ─────────────────────────────────────────────────
//  CARA SETUP:
//  1. Buat Google Sheet baru
//  2. Buka Extensions → Apps Script
//  3. Paste kode berikut di Apps Script:
//
//     function doPost(e) {
//       var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
//       var data = JSON.parse(e.postData.contents);
//       var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
//       if (headers[0] === '') {
//         headers = Object.keys(data);
//         sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
//       }
//       var row = headers.map(h => data[h] || '');
//       sheet.appendRow(row);
//       return ContentService.createTextOutput(
//         JSON.stringify({ status: 'success' })
//       ).setMimeType(ContentService.MimeType.JSON);
//     }
//
//  4. Deploy → New Deployment → Web App
//     - Execute as: Me
//     - Who has access: Anyone
//  5. Copy URL dan paste di bawah ini:
// ═══════════════════════════════════════════════════
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxYO0StDFRTlITYpGs2FihtBNDBW_tslR0ry8-93pKOWTzMU5gPTxSRtpSNIq4lxpHr/exec'; // ← PASTE URL APPS SCRIPT DI SINI
function sendToGoogleSheets() {
    if (!GOOGLE_SHEETS_URL) {
        console.log('ℹ️ Google Sheets URL belum dikonfigurasi. Data hanya tersimpan di localStorage.');
        return;
    }

    const row = buildResultRow();

    fetch(GOOGLE_SHEETS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(row),
    })
    .then(() => console.log('✅ Data terkirim ke Google Sheets'))
    .catch(err => console.warn('⚠️ Gagal kirim ke Google Sheets:', err));
}


// ═══════════════════════════════════════════════════
//  EXCEL EXPORT — Individual
// ═══════════════════════════════════════════════════

function downloadExcel() {
    const row = buildResultRow();

    try {
        const ws = XLSX.utils.json_to_sheet([row]);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Hasil Kuis');

        const colWidths = Object.keys(row).map(key => ({
            wch: Math.max(key.length, String(row[key]).length) + 2
        }));
        ws['!cols'] = colWidths;

        const filename = `Hasil_Kuis_CoSDA_${userData.nama.replace(/\s+/g, '_')}.xlsx`;
        XLSX.writeFile(wb, filename);
    } catch (err) {
        console.warn('SheetJS failed, falling back to CSV:', err);
        downloadCSV(row);
    }
}

function downloadCSV(row) {
    const headers = Object.keys(row);
    const values = Object.values(row).map(v => `"${v}"`);

    const csv = headers.join(',') + '\n' + values.join(',');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `Hasil_Kuis_CoSDA_${userData.nama.replace(/\s+/g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}


// ═══════════════════════════════════════════════════
//  EXCEL EXPORT — All Results (Admin)
// ═══════════════════════════════════════════════════

function downloadAllExcel() {
    const results = getAllResults();
    if (results.length === 0) {
        alert('Belum ada data hasil kuis.');
        return;
    }

    try {
        const ws = XLSX.utils.json_to_sheet(results);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Semua Hasil Kuis');

        // Auto-size columns
        if (results.length > 0) {
            const colWidths = Object.keys(results[0]).map(key => {
                let maxLen = key.length;
                results.forEach(r => {
                    const val = String(r[key] || '');
                    if (val.length > maxLen) maxLen = val.length;
                });
                return { wch: Math.min(maxLen + 2, 40) };
            });
            ws['!cols'] = colWidths;
        }

        const now = new Date().toISOString().slice(0, 10);
        const filename = `Semua_Hasil_Kuis_CoSDA_${now}.xlsx`;
        XLSX.writeFile(wb, filename);
    } catch (err) {
        console.warn('SheetJS failed:', err);
        alert('Gagal membuat file Excel. Silakan coba lagi.');
    }
}


// ═══════════════════════════════════════════════════
//  ADMIN PANEL
// ═══════════════════════════════════════════════════

// ⚠️ GANTI PASSWORD INI dengan password Anda sendiri
const ADMIN_PASSWORD = 'admin123';

function openAdminLogin() {
    document.getElementById('adminOverlay').classList.add('open');
    document.getElementById('adminLogin').style.display = 'block';
    document.getElementById('adminDashboard').style.display = 'none';
    document.getElementById('adminPassword').value = '';
    document.getElementById('adminError').textContent = '';
    document.body.style.overflow = 'hidden';
}

function closeAdmin() {
    document.getElementById('adminOverlay').classList.remove('open');
    document.body.style.overflow = '';
}

function verifyAdmin(e) {
    e.preventDefault();
    const pw = document.getElementById('adminPassword').value;

    if (pw === ADMIN_PASSWORD) {
        document.getElementById('adminLogin').style.display = 'none';
        document.getElementById('adminDashboard').style.display = 'flex';
        renderAdminTable();
    } else {
        document.getElementById('adminError').textContent = '❌ Password salah. Silakan coba lagi.';
        document.getElementById('adminPassword').value = '';
        document.getElementById('adminPassword').focus();
    }
    return false;
}

function renderAdminTable() {
    const results = getAllResults();
    const tbody = document.getElementById('adminTableBody');
    const table = document.getElementById('adminTable');
    const empty = document.getElementById('adminEmpty');
    const count = document.getElementById('adminRecordCount');

    count.textContent = `${results.length} data tersimpan`;

    if (results.length === 0) {
        table.style.display = 'none';
        empty.style.display = 'block';
        return;
    }

    table.style.display = 'table';
    empty.style.display = 'none';

    tbody.innerHTML = '';
    results.forEach((r, i) => {
        const s0 = r['Total Skor Pengetahuan'] || 0;
        const s1 = r['Total Skor Keterampilan'] || 0;
        const s2 = r['Total Skor Sikap'] || 0;
        const s3 = r['Total Skor Visual'] || 0;
        const total = Number(s0) + Number(s1) + Number(s2) + Number(s3);

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${i + 1}</td>
            <td>${r['Timestamp'] || '-'}</td>
            <td>${r['Nama'] || '-'}</td>
            <td>${r['Asal Sekolah'] || '-'}</td>
            <td>${r['Kelas'] || '-'}</td>
            <td>${r['Waktu Pengerjaan'] || '-'}</td>
            <td class="score-cell">${s0}/100</td>
            <td class="score-cell">${s1}/100</td>
            <td class="score-cell">${s2}/100</td>
            <td class="score-cell">${s3}/100</td>
            <td class="total-cell">${total}/400</td>
        `;
        tbody.appendChild(tr);
    });
}

// Close admin with Escape key
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAdmin();
});

// Close admin clicking overlay
document.getElementById('adminOverlay')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeAdmin();
});

