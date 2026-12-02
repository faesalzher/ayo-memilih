export interface QuizOption {
  id: string
  text: string
  isCorrect: boolean
}

export interface QuizQuestion {
  id: string
  question: string
  options: QuizOption[]
  explanation?: string
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'Q001',
    question: 'Apa yang sebaiknya dilakukan sebelum menentukan pilihan?',
    options: [
      { id: 'A', text: 'Mengenal visi dan misi kandidat', isCorrect: true },
      { id: 'B', text: 'Mengikuti pilihan teman tanpa berpikir', isCorrect: false },
      { id: 'C', text: 'Memilih secara asal', isCorrect: false },
      { id: 'D', text: 'Memaksa orang lain memilih', isCorrect: false },
    ],
    explanation: 'Mengenal visi dan misi membantu kita menentukan pilihan dengan bijak.',
  },
  {
    id: 'Q002',
    question: 'Bagaimana sikap kita terhadap pilihan orang lain?',
    options: [
      { id: 'A', text: 'Mengejek pilihannya', isCorrect: false },
      { id: 'B', text: 'Menghargai pilihannya', isCorrect: true },
      { id: 'C', text: 'Memaksanya mengganti pilihan', isCorrect: false },
      { id: 'D', text: 'Tidak mau berteman lagi', isCorrect: false },
    ],
    explanation: 'Setiap orang berhak menentukan pilihan dan patut dihargai.',
  },
  {
    id: 'Q003',
    question: 'Siapa yang menentukan pilihan saat pemungutan suara?',
    options: [
      { id: 'A', text: 'Teman kita', isCorrect: false },
      { id: 'B', text: 'Orang lain di antrean', isCorrect: false },
      { id: 'C', text: 'Diri kita sendiri', isCorrect: true },
      { id: 'D', text: 'Semua orang bersama-sama', isCorrect: false },
    ],
    explanation: 'Pemilih menentukan pilihannya sendiri tanpa paksaan.',
  },
  {
    id: 'Q004',
    question: 'Apa yang perlu dilakukan saat menunggu giliran memilih?',
    options: [
      { id: 'A', text: 'Menyerobot antrean', isCorrect: false },
      { id: 'B', text: 'Mendorong teman', isCorrect: false },
      { id: 'C', text: 'Membuat keributan', isCorrect: false },
      { id: 'D', text: 'Mengantre dengan tertib', isCorrect: true },
    ],
    explanation: 'Mengantre dengan tertib membuat kegiatan berjalan nyaman untuk semua.',
  },
  {
    id: 'Q005',
    question: 'Apa arti pilihan yang bersifat rahasia?',
    options: [
      { id: 'A', text: 'Pilihan kita tidak harus diketahui orang lain', isCorrect: true },
      { id: 'B', text: 'Pilihan harus diumumkan kepada semua orang', isCorrect: false },
      { id: 'C', text: 'Teman boleh menentukan pilihan kita', isCorrect: false },
      { id: 'D', text: 'Semua orang harus memilih hal yang sama', isCorrect: false },
    ],
    explanation: 'Kerahasiaan melindungi kebebasan setiap pemilih.',
  },
  {
    id: 'Q006',
    question: 'Apa yang dilakukan setelah selesai memilih dalam simulasi ini?',
    options: [
      { id: 'A', text: 'Memilih lagi untuk teman', isCorrect: false },
      { id: 'B', text: 'Mengikuti petunjuk mencelupkan jari ke tinta', isCorrect: true },
      { id: 'C', text: 'Mengubah pilihan orang lain', isCorrect: false },
      { id: 'D', text: 'Mengambil surat suara teman', isCorrect: false },
    ],
    explanation: 'Dalam simulasi, mencelupkan jari ke tinta menjadi tanda telah memilih.',
  },
  {
    id: 'Q007',
    question: 'Apa kepanjangan KPU?',
    options: [
      { id: 'A', text: 'Kelompok Pemilih Utama', isCorrect: false },
      { id: 'B', text: 'Komunitas Pemimpin Umum', isCorrect: false },
      { id: 'C', text: 'Komisi Pemilihan Umum', isCorrect: true },
      { id: 'D', text: 'Kantor Pendidikan Umum', isCorrect: false },
    ],
    explanation: 'KPU adalah Komisi Pemilihan Umum, penyelenggara pemilihan umum di Indonesia.',
  },
  {
    id: 'Q008',
    question: 'Apa yang sebaiknya dilakukan jika belum memahami petunjuk?',
    options: [
      { id: 'A', text: 'Mengabaikan petunjuk', isCorrect: false },
      { id: 'B', text: 'Mengganggu pemilih lain', isCorrect: false },
      { id: 'C', text: 'Langsung meninggalkan antrean', isCorrect: false },
      { id: 'D', text: 'Bertanya kepada petugas', isCorrect: true },
    ],
    explanation: 'Petugas dapat membantu menjelaskan tata cara yang belum dipahami.',
  },
  {
    id: 'Q009',
    question: 'Sikap apa yang penting saat mengikuti pemilihan?',
    options: [
      { id: 'A', text: 'Jujur dan bertanggung jawab', isCorrect: true },
      { id: 'B', text: 'Memaksa teman', isCorrect: false },
      { id: 'C', text: 'Melanggar aturan', isCorrect: false },
      { id: 'D', text: 'Mengganggu orang lain', isCorrect: false },
    ],
    explanation: 'Kejujuran dan tanggung jawab membantu pemilihan berjalan dengan baik.',
  },
  {
    id: 'Q010',
    question: 'Mengapa kita perlu mengikuti aturan pemilihan?',
    options: [
      { id: 'A', text: 'Agar bisa memilih berkali-kali', isCorrect: false },
      { id: 'B', text: 'Agar pemilihan tertib dan adil', isCorrect: true },
      { id: 'C', text: 'Agar pilihan teman sama', isCorrect: false },
      { id: 'D', text: 'Agar tidak perlu mengantre', isCorrect: false },
    ],
    explanation: 'Aturan membantu semua orang mengikuti pemilihan dengan tertib dan adil.',
  },
  {
    id: 'Q011',
    question: 'Apa tujuan diadakannya pemilihan umum?',
    options: [
      { id: 'A', text: 'Memilih pemimpin atau wakil rakyat', isCorrect: true },
      { id: 'B', text: 'Menentukan siapa yang paling kaya', isCorrect: false },
      { id: 'C', text: 'Membuat semua orang memiliki pilihan sama', isCorrect: false },
      { id: 'D', text: 'Menentukan siapa yang paling terkenal', isCorrect: false },
    ],
    explanation: 'Pemilihan umum menjadi sarana bagi rakyat untuk menentukan pemimpin dan wakilnya.',
  },
  {
    id: 'Q012',
    question: 'Apa tugas utama KPU dalam pemilihan umum?',
    options: [
      { id: 'A', text: 'Menentukan pilihan setiap pemilih', isCorrect: false },
      { id: 'B', text: 'Menyelenggarakan pemilihan umum', isCorrect: true },
      { id: 'C', text: 'Memilih kandidat yang disukai', isCorrect: false },
      { id: 'D', text: 'Mengatur pilihan seluruh warga', isCorrect: false },
    ],
    explanation: 'KPU bertugas menyelenggarakan pemilihan umum sesuai dengan aturan yang berlaku.',
  },
  {
    id: 'Q013',
    question: 'Di mana pemilih biasanya memberikan suara saat pemilu?',
    options: [
      { id: 'A', text: 'Di taman bermain', isCorrect: false },
      { id: 'B', text: 'Di rumah teman', isCorrect: false },
      { id: 'C', text: 'Di Tempat Pemungutan Suara (TPS)', isCorrect: true },
      { id: 'D', text: 'Di pusat perbelanjaan', isCorrect: false },
    ],
    explanation: 'TPS adalah tempat yang disediakan untuk melaksanakan pemungutan suara.',
  },
  {
    id: 'Q014',
    question: 'Apa yang harus kita lakukan sebelum memasukkan surat suara ke kotak?',
    options: [
      { id: 'A', text: 'Melipat surat suara sesuai petunjuk', isCorrect: true },
      { id: 'B', text: 'Memberikan surat suara kepada teman', isCorrect: false },
      { id: 'C', text: 'Membuka dan memperlihatkan pilihan', isCorrect: false },
      { id: 'D', text: 'Membawa surat suara pulang', isCorrect: false },
    ],
    explanation: 'Surat suara dilipat sesuai petunjuk agar pilihan tetap terjaga kerahasiaannya.',
  },
  {
    id: 'Q015',
    question: 'Apa yang dimaksud dengan pemilihan yang jujur?',
    options: [
      { id: 'A', text: 'Memilih karena mendapat hadiah', isCorrect: false },
      { id: 'B', text: 'Mengikuti pilihan orang lain', isCorrect: false },
      { id: 'C', text: 'Mengubah hasil pilihan', isCorrect: false },
      { id: 'D', text: 'Memilih tanpa kecurangan', isCorrect: true },
    ],
    explanation: 'Jujur berarti mengikuti pemilihan tanpa melakukan kecurangan.',
  },
  {
    id: 'Q016',
    question: 'Apa arti asas langsung dalam pemilihan?',
    options: [
      { id: 'A', text: 'Pilihan ditentukan oleh teman', isCorrect: false },
      { id: 'B', text: 'Pemilih memberikan suaranya sendiri', isCorrect: true },
      { id: 'C', text: 'Pilihan diberikan melalui hadiah', isCorrect: false },
      { id: 'D', text: 'Semua orang memilih bersama-sama', isCorrect: false },
    ],
    explanation: 'Langsung berarti pemilih memberikan suaranya sendiri tanpa diwakilkan.',
  },
  {
    id: 'Q017',
    question: 'Apa arti asas bebas dalam pemilihan?',
    options: [
      { id: 'A', text: 'Boleh memilih berkali-kali', isCorrect: false },
      { id: 'B', text: 'Bebas melanggar aturan', isCorrect: false },
      { id: 'C', text: 'Bebas menentukan pilihan tanpa paksaan', isCorrect: true },
      { id: 'D', text: 'Harus mengikuti pilihan keluarga', isCorrect: false },
    ],
    explanation: 'Bebas berarti setiap pemilih dapat menentukan pilihannya tanpa tekanan dari siapa pun.',
  },
  {
    id: 'Q018',
    question: 'Apa arti asas rahasia dalam pemilihan?',
    options: [
      { id: 'A', text: 'Pilihan setiap orang harus diumumkan', isCorrect: false },
      { id: 'B', text: 'Hanya teman yang boleh mengetahui pilihan', isCorrect: false },
      { id: 'C', text: 'Pilihan harus ditulis di papan', isCorrect: false },
      { id: 'D', text: 'Pilihan pemilih tidak boleh diketahui orang lain', isCorrect: true },
    ],
    explanation: 'Rahasia berarti pilihan setiap pemilih dijaga agar tidak diketahui orang lain.',
  },
  {
    id: 'Q019',
    question: 'Mengapa kita tidak boleh memaksa orang lain memilih?',
    options: [
      { id: 'A', text: 'Karena setiap orang berhak menentukan pilihannya', isCorrect: true },
      { id: 'B', text: 'Karena teman harus selalu berbeda pilihan', isCorrect: false },
      { id: 'C', text: 'Karena hanya orang dewasa yang boleh memilih', isCorrect: false },
      { id: 'D', text: 'Karena semua orang harus memilih secara acak', isCorrect: false },
    ],
    explanation: 'Setiap orang memiliki kebebasan untuk menentukan pilihan tanpa paksaan.',
  },
  {
    id: 'Q020',
    question: 'Apa yang dimaksud dengan visi seorang kandidat?',
    options: [
      { id: 'A', text: 'Daftar hadiah untuk pendukung', isCorrect: false },
      { id: 'B', text: 'Gambaran tujuan yang ingin diwujudkan', isCorrect: true },
      { id: 'C', text: 'Daftar teman yang dimiliki', isCorrect: false },
      { id: 'D', text: 'Jumlah orang yang mengenalnya', isCorrect: false },
    ],
    explanation: 'Visi merupakan gambaran masa depan atau tujuan yang ingin dicapai.',
  },
  {
    id: 'Q021',
    question: 'Apa yang dimaksud dengan misi seorang kandidat?',
    options: [
      { id: 'A', text: 'Nama kelompok pendukung', isCorrect: false },
      { id: 'B', text: 'Janji untuk mendapatkan hadiah', isCorrect: false },
      { id: 'C', text: 'Langkah atau cara untuk mencapai visi', isCorrect: true },
      { id: 'D', text: 'Daftar teman dekat kandidat', isCorrect: false },
    ],
    explanation: 'Misi menjelaskan langkah-langkah yang dilakukan untuk mewujudkan visi.',
  },
  {
    id: 'Q022',
    question: 'Mengapa kita perlu mengenal kandidat sebelum memilih?',
    options: [
      { id: 'A', text: 'Agar bisa mengikuti pilihan teman', isCorrect: false },
      { id: 'B', text: 'Agar tahu siapa yang paling terkenal', isCorrect: false },
      { id: 'C', text: 'Agar mendapat hadiah dari kandidat', isCorrect: false },
      { id: 'D', text: 'Agar dapat menilai gagasan dan programnya', isCorrect: true },
    ],
    explanation: 'Mengenal gagasan dan program kandidat membantu kita menentukan pilihan dengan bijak.',
  },
  {
    id: 'Q023',
    question: 'Apa yang sebaiknya dilakukan jika berbeda pilihan dengan teman?',
    options: [
      { id: 'A', text: 'Tetap berteman dan saling menghargai', isCorrect: true },
      { id: 'B', text: 'Memutuskan pertemanan', isCorrect: false },
      { id: 'C', text: 'Mengejek pilihan teman', isCorrect: false },
      { id: 'D', text: 'Memaksanya mengubah pilihan', isCorrect: false },
    ],
    explanation: 'Perbedaan pilihan adalah hal yang wajar dan harus dihargai.',
  },
  {
    id: 'Q024',
    question: 'Apa yang sebaiknya dilakukan jika menemukan surat suara yang rusak?',
    options: [
      { id: 'A', text: 'Tetap menggunakannya tanpa bertanya', isCorrect: false },
      { id: 'B', text: 'Melaporkannya kepada petugas', isCorrect: true },
      { id: 'C', text: 'Membuangnya sembarangan', isCorrect: false },
      { id: 'D', text: 'Mengambil surat suara orang lain', isCorrect: false },
    ],
    explanation: 'Petugas dapat membantu menangani surat suara yang rusak sesuai aturan.',
  },
  {
    id: 'Q025',
    question: 'Apa fungsi bilik suara dalam pemilihan?',
    options: [
      { id: 'A', text: 'Tempat berkumpul bersama teman', isCorrect: false },
      { id: 'B', text: 'Tempat menghitung uang', isCorrect: false },
      { id: 'C', text: 'Tempat pemilih memberikan suara secara rahasia', isCorrect: true },
      { id: 'D', text: 'Tempat menyimpan semua surat suara', isCorrect: false },
    ],
    explanation: 'Bilik suara digunakan agar pemilih dapat memberikan suara secara rahasia.',
  },
  {
    id: 'Q026',
    question: 'Mengapa surat suara harus dijaga dengan baik?',
    options: [
      { id: 'A', text: 'Agar bisa dibawa pulang', isCorrect: false },
      { id: 'B', text: 'Agar bisa diberikan kepada teman', isCorrect: false },
      { id: 'C', text: 'Agar bisa digunakan berkali-kali', isCorrect: false },
      { id: 'D', text: 'Agar tidak rusak dan dapat digunakan dengan benar', isCorrect: true },
    ],
    explanation: 'Surat suara harus dijaga agar proses pemungutan suara berjalan tertib.',
  },
  {
    id: 'Q027',
    question: 'Apa yang dimaksud dengan pemilihan yang adil?',
    options: [
      { id: 'A', text: 'Semua peserta diperlakukan sesuai aturan yang sama', isCorrect: true },
      { id: 'B', text: 'Hanya teman dekat yang boleh memilih', isCorrect: false },
      { id: 'C', text: 'Kandidat tertentu mendapat suara tambahan', isCorrect: false },
      { id: 'D', text: 'Pilihan ditentukan oleh petugas', isCorrect: false },
    ],
    explanation: 'Adil berarti setiap orang mendapatkan perlakuan dan kesempatan sesuai aturan.',
  },
  {
    id: 'Q028',
    question: 'Apa yang sebaiknya dilakukan jika melihat teman menyerobot antrean?',
    options: [
      { id: 'A', text: 'Ikut menyerobot antrean', isCorrect: false },
      { id: 'B', text: 'Mendorong teman tersebut', isCorrect: false },
      { id: 'C', text: 'Mengingatkannya dengan sopan', isCorrect: true },
      { id: 'D', text: 'Membuat keributan', isCorrect: false },
    ],
    explanation: 'Mengingatkan dengan sopan membantu menjaga ketertiban bersama.',
  },
  {
    id: 'Q029',
    question: 'Apa yang sebaiknya dilakukan setelah menerima surat suara?',
    options: [
      { id: 'A', text: 'Langsung memasukkannya ke kotak suara', isCorrect: false },
      { id: 'B', text: 'Memeriksa dan mengikuti petunjuk penggunaan', isCorrect: true },
      { id: 'C', text: 'Memberikannya kepada teman', isCorrect: false },
      { id: 'D', text: 'Memperlihatkannya kepada semua orang', isCorrect: false },
    ],
    explanation: 'Memahami petunjuk membantu kita menggunakan surat suara dengan benar.',
  },
  {
    id: 'Q030',
    question: 'Apa yang dimaksud dengan demokrasi?',
    options: [
      { id: 'A', text: 'Semua keputusan dibuat oleh satu orang', isCorrect: false },
      { id: 'B', text: 'Orang yang paling kuat selalu menang', isCorrect: false },
      { id: 'C', text: 'Setiap orang harus memiliki pendapat sama', isCorrect: false },
      { id: 'D', text: 'Rakyat memiliki kesempatan ikut menentukan keputusan', isCorrect: true },
    ],
    explanation: 'Demokrasi memberikan kesempatan kepada rakyat untuk ikut menentukan keputusan.',
  },
  {
    id: 'Q031',
    question: 'Apa sikap yang baik ketika mendengarkan pendapat kandidat?',
    options: [
      { id: 'A', text: 'Mendengarkan dengan baik dan tidak mengejek', isCorrect: true },
      { id: 'B', text: 'Memotong pembicaraan terus-menerus', isCorrect: false },
      { id: 'C', text: 'Menertawakan pendapatnya', isCorrect: false },
      { id: 'D', text: 'Mengabaikan semua penjelasan', isCorrect: false },
    ],
    explanation: 'Mendengarkan dengan baik menunjukkan sikap saling menghargai.',
  },
  {
    id: 'Q032',
    question: 'Mengapa hasil pemilihan harus dihitung dengan teliti?',
    options: [
      { id: 'A', text: 'Agar proses menjadi lebih lama', isCorrect: false },
      { id: 'B', text: 'Agar semua kandidat mendapat suara sama', isCorrect: false },
      { id: 'C', text: 'Agar hasilnya akurat dan dapat dipercaya', isCorrect: true },
      { id: 'D', text: 'Agar pilihan dapat diubah', isCorrect: false },
    ],
    explanation: 'Penghitungan yang teliti membantu memastikan hasil pemilihan sesuai dengan suara yang diberikan.',
  },
  {
    id: 'Q033',
    question: 'Apa yang harus dilakukan jika ada orang menawarkan hadiah agar kita memilih kandidat tertentu?',
    options: [
      { id: 'A', text: 'Menerima hadiah dan mengikuti permintaannya', isCorrect: false },
      { id: 'B', text: 'Menolak ajakan tersebut dan tetap memilih dengan bebas', isCorrect: true },
      { id: 'C', text: 'Memaksa teman menerima hadiah juga', isCorrect: false },
      { id: 'D', text: 'Mengubah pilihan karena hadiah', isCorrect: false },
    ],
    explanation: 'Pilihan harus diberikan secara bebas dan tidak dipengaruhi hadiah atau imbalan.',
  },
  {
    id: 'Q034',
    question: 'Mengapa setiap pemilih harus mengikuti tata cara pemilihan?',
    options: [
      { id: 'A', text: 'Agar bisa mendapatkan hadiah', isCorrect: false },
      { id: 'B', text: 'Agar bisa memilih lebih dari sekali', isCorrect: false },
      { id: 'C', text: 'Agar dapat mendahului orang lain', isCorrect: false },
      { id: 'D', text: 'Agar pemilihan berjalan tertib dan lancar', isCorrect: true },
    ],
    explanation: 'Mengikuti tata cara membantu seluruh proses pemilihan berjalan dengan baik.',
  },
  {
    id: 'Q035',
    question: 'Apa arti asas umum dalam pemilihan umum?',
    options: [
      { id: 'A', text: 'Pemilihan hanya untuk orang terkenal', isCorrect: false },
      { id: 'B', text: 'Semua orang boleh memilih tanpa syarat', isCorrect: false },
      { id: 'C', text: 'Setiap warga yang memenuhi syarat memiliki hak memilih', isCorrect: true },
      { id: 'D', text: 'Hanya kelompok tertentu yang boleh memilih', isCorrect: false },
    ],
    explanation: 'Umum berarti warga negara yang memenuhi persyaratan memiliki hak untuk memilih.',
  },
  {
    id: 'Q036',
    question: 'Apa arti asas adil dalam pemilihan umum?',
    options: [
      { id: 'A', text: 'Semua pihak diperlakukan secara adil sesuai aturan', isCorrect: true },
      { id: 'B', text: 'Kandidat tertentu boleh melanggar aturan', isCorrect: false },
      { id: 'C', text: 'Petugas boleh memilihkan untuk orang lain', isCorrect: false },
      { id: 'D', text: 'Hasil boleh diubah sesuai keinginan', isCorrect: false },
    ],
    explanation: 'Adil berarti semua pihak mendapatkan perlakuan yang sama sesuai ketentuan.',
  },
  {
    id: 'Q037',
    question: 'Siapa yang harus menjaga ketertiban saat pemungutan suara?',
    options: [
      { id: 'A', text: 'Hanya orang yang datang pertama', isCorrect: false },
      { id: 'B', text: 'Semua orang yang terlibat sesuai perannya', isCorrect: true },
      { id: 'C', text: 'Hanya para kandidat', isCorrect: false },
      { id: 'D', text: 'Hanya orang yang sudah memilih', isCorrect: false },
    ],
    explanation: 'Ketertiban merupakan tanggung jawab bersama sesuai peran masing-masing.',
  },
  {
    id: 'Q038',
    question: 'Apa yang sebaiknya dilakukan jika belum terdaftar sebagai pemilih?',
    options: [
      { id: 'A', text: 'Menggunakan identitas orang lain', isCorrect: false },
      { id: 'B', text: 'Memaksa petugas memberikan surat suara', isCorrect: false },
      { id: 'C', text: 'Mengambil surat suara tanpa izin', isCorrect: false },
      { id: 'D', text: 'Bertanya kepada petugas mengenai prosedur yang berlaku', isCorrect: true },
    ],
    explanation: 'Petugas dapat memberikan informasi mengenai prosedur dan persyaratan pemilih.',
  },
  {
    id: 'Q039',
    question: 'Apa manfaat menghargai perbedaan pendapat dalam demokrasi?',
    options: [
      { id: 'A', text: 'Membuat semua orang harus setuju', isCorrect: false },
      { id: 'B', text: 'Membuat orang takut berpendapat', isCorrect: false },
      { id: 'C', text: 'Menciptakan suasana saling menghormati', isCorrect: true },
      { id: 'D', text: 'Membuat pertemanan menjadi berkurang', isCorrect: false },
    ],
    explanation: 'Menghargai perbedaan pendapat membuat kehidupan bersama menjadi lebih rukun.',
  },
  {
    id: 'Q040',
    question: 'Apa contoh sikap demokratis dalam kehidupan sehari-hari?',
    options: [
      { id: 'A', text: 'Bermusyawarah untuk menentukan kegiatan bersama', isCorrect: true },
      { id: 'B', text: 'Memaksakan pendapat sendiri', isCorrect: false },
      { id: 'C', text: 'Tidak mau mendengarkan orang lain', isCorrect: false },
      { id: 'D', text: 'Mengabaikan keputusan bersama', isCorrect: false },
    ],
    explanation: 'Bermusyawarah membantu setiap orang menyampaikan pendapat dan mengambil keputusan bersama.',
  },
]

export const getRandomQuizQuestions = (count: number = 10): QuizQuestion[] => {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError('Jumlah pertanyaan harus berupa bilangan bulat non-negatif.')
  }
  if (count > QUIZ_QUESTIONS.length) {
    throw new RangeError(`Jumlah pertanyaan (${count}) melebihi bank soal (${QUIZ_QUESTIONS.length}).`)
  }

  const shuffled = [...QUIZ_QUESTIONS]
  for (let currentIndex = shuffled.length - 1; currentIndex > 0; currentIndex -= 1) {
    const randomIndex = Math.floor(Math.random() * (currentIndex + 1))
    ;[shuffled[currentIndex], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[currentIndex]]
  }

  return shuffled.slice(0, count)
}
