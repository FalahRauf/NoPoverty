import { t } from './shared.js'
export const goal = 'https://sdgs.un.org/goals/goal1'
export const report = 'https://unstats.un.org/sdgs/report/2025/Goal-01/'
export const labels = {
  ideas: t('Initiatives', 'Inisiatif'),
  story: t('Story', 'Cerita'),
  about: t('Take action', 'Aksi'),
  donate: t('Donate', 'Donasi'),
  more: t('More', 'Lainnya'),
  data: t('The numbers', 'Data global'),
  start: t('Back to top', 'Ke awal'),
  close: t('Close', 'Tutup'),
  sources: t('Sources', 'Sumber'),
  policy: t('Privacy', 'Privasi'),
}
export const groups = [
  [
    t('All', 'Semua'),
    t(
      'What would it take to end poverty?',
      'Bagaimana kita bisa mengakhiri kemiskinan?',
    ),
    'yellow',
  ],
  [
    t('Income', 'Penghasilan'),
    t(
      'What if a bad week didn’t mean going hungry?',
      'Bagaimana jika penghasilan turun mendadak?',
    ),
    'mint',
  ],
  [
    t('Community', 'Warga'),
    t('What can neighbours share?', 'Apa yang bisa kita bagi dengan tetangga?'),
    'orange',
  ],
  [
    t('Access', 'Akses'),
    t('How far is the nearest clinic?', 'Seberapa jauh klinik terdekat?'),
    'blue',
  ],
  [
    t('Learning', 'Pendidikan'),
    t(
      'What does a free education really cost?',
      'Berapa biaya sekolah gratis?',
    ),
    'red',
  ],
]
export const slides = [
  t('No Poverty', 'Harapan'),
  'Dignity',
  t('Harapan', 'No Poverty'),
  'Together',
  'Kesetaraan',
  'Hope',
  'Solidarity',
  'Berbagi',
  'Justice',
  'Bersama',
  'Equality',
  'Peduli',
]
export const ideas = [
  [
    1,
    'cash',
    t('Cash transfers', 'Bantuan tunai'),
    t(
      'Rent, medicine or groceries? Let families choose.',
      'Sewa rumah, obat, atau belanja dapur? Keluarga yang memilih.',
    ),
    t(
      'When pay stops, the rent is still due. Cash support lets a household cover its most pressing expense. A predictable payment date matters as much as a simple way to apply.',
      'Saat pemasukan terhenti, sewa rumah tetap jatuh tempo. Bantuan tunai bisa dipakai untuk kebutuhan paling mendesak. Tanggal pencairan yang pasti sama pentingnya dengan cara mendaftar yang mudah.',
    ),
    t(
      'Ask your village office how residents without a bank account can collect a payment.',
      'Tanyakan ke kantor desa cara warga tanpa rekening menerima bantuan.',
    ),
  ],
  [
    2,
    'meals',
    t('Community kitchens', 'Dapur warga'),
    t(
      'A shared stove can make a hot meal affordable.',
      'Memasak bersama bisa menekan biaya makan.',
    ),
    t(
      'A neighbourhood kitchen can buy ingredients in bulk and cook several meals at once. People can contribute time, produce or a little money, depending on what they have.',
      'Dapur warga bisa membeli bahan dalam jumlah besar dan memasak untuk banyak orang sekaligus. Setiap orang bisa menyumbang waktu, bahan pangan, atau uang sesuai kemampuan.',
    ),
    t(
      'Ask a local kitchen which ingredients they need before you collect donations.',
      'Tanya dulu bahan apa yang dibutuhkan dapur warga sebelum mengumpulkan donasi.',
    ),
  ],
  [
    3,
    'water',
    t('Water close to home', 'Air dekat rumah'),
    t(
      'A working tap saves a walk before school.',
      'Keran yang berfungsi menghemat waktu sebelum sekolah.',
    ),
    t(
      'A water point only helps while it works. A maintenance fund and a person who can repair the pump are part of the cost of clean water.',
      'Sumber air hanya berguna saat berfungsi. Dana perawatan dan upah teknisi pompa juga termasuk biaya air bersih.',
    ),
    t(
      'Map public taps with your neighbours. Note which ones work and who takes repair requests.',
      'Petakan keran umum bersama tetangga. Catat keran yang rusak dan siapa yang menerima laporan.',
    ),
  ],
  [
    4,
    'class',
    t('After-school clubs', 'Kelas sore'),
    t(
      'A quiet desk and someone to ask for help.',
      'Meja yang tenang dan teman untuk bertanya.',
    ),
    t(
      'A public library can lend more than books. A shared study room gives students a place to work without paying for private tuition or a home internet connection.',
      'Perpustakaan bisa menyediakan ruang belajar untuk siswa yang tidak punya biaya les atau internet di rumah.',
    ),
    t(
      'Ask a librarian about a supervised homework hour. Pick a time before the last bus leaves.',
      'Ajak pustakawan mengadakan jam belajar dengan pendamping sebelum bus terakhir berangkat.',
    ),
  ],
  [
    1,
    'harvest',
    t('Fair pay', 'Upah layak'),
    t('A wage needs a date, too.', 'Kepastian tanggal gajian juga penting.'),
    t(
      'Late payment can turn a routine bill into a costly loan. Workers can use a written record of hours, deductions and payment dates to spot a shortfall.',
      'Gaji yang terlambat bisa memaksa pekerja berutang untuk tagihan rutin. Catatan jam kerja, potongan, dan tanggal pembayaran membantu mereka mengecek kekurangan upah.',
    ),
    t(
      'When organising an event, agree on the fee and payment date with each worker before the work begins.',
      'Saat mengadakan acara, sepakati upah dan tanggal bayar dengan pekerja sebelum mereka mulai.',
    ),
  ],
  [
    2,
    'seeds',
    t('Seed libraries', 'Pustaka benih'),
    t(
      'Borrow seeds at planting time. Return some after harvest.',
      'Pinjam benih saat menanam, kembalikan sebagian setelah panen.',
    ),
    t(
      'A community seed library shares locally adapted varieties. Gardeners keep part of the harvest for the next planting season. A failed crop should never become a debt.',
      'Pustaka benih membagikan varietas lokal. Warga menyisihkan sebagian hasil panen untuk musim berikutnya. Gagal panen tidak boleh berubah menjadi utang.',
    ),
    t(
      'Find out which seeds grow well nearby and ask growers how to store them.',
      'Cari tahu benih yang cocok di daerahmu dan tanyakan cara menyimpannya kepada petani.',
    ),
  ],
  [
    3,
    'doctor',
    t('Mobile clinics', 'Klinik keliling'),
    t(
      'Bring check-ups to people who can’t travel.',
      'Bawa layanan kesehatan ke warga yang sulit bepergian.',
    ),
    t(
      'A free appointment can still cost a day’s wages. A visiting team can offer basic care closer to home and arrange referrals when someone needs a hospital.',
      'Berobat gratis masih bisa menghabiskan upah sehari. Tim keliling bisa memberi layanan dasar lebih dekat ke rumah dan mengatur rujukan ke rumah sakit.',
    ),
    t(
      'Help the local clinic share its schedule in places people pass every day.',
      'Bantu puskesmas menyebarkan jadwal di tempat yang sering dilewati warga.',
    ),
  ],
  [
    4,
    'desk',
    t('School supplies', 'Alat sekolah'),
    t(
      'Pass on a uniform that still fits someone else.',
      'Teruskan seragam yang masih layak pakai.',
    ),
    t(
      'Shoes, books and uniforms can all come due at the start of term. A school exchange gives families a chance to pick up the right size without sharing personal financial details.',
      'Sepatu, buku, dan seragam sering harus dibeli bersamaan di awal semester. Lewat bursa sekolah, keluarga bisa memilih ukuran yang cocok tanpa membuka kondisi keuangan.',
    ),
    t(
      'Ask the student council to collect clean uniforms by size before the new school year.',
      'Ajak OSIS mengumpulkan seragam bersih sesuai ukuran sebelum tahun ajaran baru.',
    ),
  ],
  [
    3,
    'solar',
    t('Shared power', 'Listrik bersama'),
    t(
      'Reliable electricity keeps a fridge running.',
      'Pasokan listrik yang stabil menjaga kulkas tetap menyala.',
    ),
    t(
      'Local solar systems can power lights or keep produce cool at a market. Decisions about tariffs and repairs affect who can afford to use them.',
      'Panel surya bisa menyalakan lampu atau mendinginkan hasil panen di pasar. Tarif dan biaya perawatan menentukan siapa yang bisa ikut menggunakannya.',
    ),
    t(
      'Ask market vendors what spoils first during a power cut.',
      'Tanyakan kepada pedagang apa yang paling cepat rusak saat listrik padam.',
    ),
  ],
  [
    1,
    'market',
    t('Savings circles', 'Kelompok tabungan'),
    t(
      'Small, regular deposits for a larger expense.',
      'Setoran rutin untuk pengeluaran yang lebih besar.',
    ),
    t(
      'Members pool what they can set aside and agree together on withdrawals. Clear records and a way to leave the group matter, especially when income changes with the season.',
      'Anggota mengumpulkan tabungan dan menyepakati cara penarikan. Catatan yang jelas dan hak keluar sangat penting saat pendapatan berubah mengikuti musim.',
    ),
    t(
      'Ask to see the rules on missed payments and fees before joining.',
      'Cek aturan tunggakan dan biaya sebelum ikut.',
    ),
  ],
  [
    2,
    'delivery',
    t('Food rescue', 'Berbagi pangan'),
    t(
      'Move good food before it goes to waste.',
      'Salurkan makanan layak sebelum terbuang.',
    ),
    t(
      'A food rescue group matches surplus food with kitchens that can use it safely. Transport, cold storage and timing matter more than the size of a collection.',
      'Relawan mempertemukan pemilik surplus pangan dengan dapur yang bisa mengolahnya dengan aman. Waktu, transportasi, dan penyimpanan dingin sangat penting.',
    ),
    t(
      'Check safe storage and pickup times with a food bank before arranging a collection.',
      'Pastikan cara simpan dan waktu jemput bersama bank pangan sebelum mengumpulkan makanan.',
    ),
  ],
].map(([group, pic, title, summary, body, action], i) => ({
  group,
  pic,
  title,
  summary,
  body,
  action,
  i,
}))
export const stats = [
  [
    '808',
    t('million people', 'juta orang'),
    t(
      'The UN’s 2025 estimate for the number of people living in extreme poverty worldwide.',
      'Perkiraan PBB pada 2025 untuk jumlah penduduk dunia yang hidup dalam kemiskinan ekstrem.',
    ),
  ],
  [
    '9.9%',
    t('of the world', 'penduduk dunia'),
    t(
      'The share of the global population that those 808 million people represent in the 2025 report.',
      'Persentase penduduk dunia yang diwakili oleh 808 juta orang itu dalam laporan 2025.',
    ),
  ],
  [
    '52.4%',
    t('had coverage', 'terlindungi'),
    t(
      'In 2023, just over half of the world’s population received at least one social protection benefit. In 2015, 42.8% did.',
      'Pada 2023, sedikit lebih dari separuh penduduk dunia menerima setidaknya satu manfaat perlindungan sosial. Pada 2015 angkanya 42,8%.',
    ),
  ],
  [
    '3.8',
    t('billion without cover', 'miliar tanpa perlindungan'),
    t(
      'In 2023, this many people still had no social protection benefit. That includes people above the poverty line.',
      'Pada 2023, sebanyak ini orang belum menerima manfaat perlindungan sosial. Termasuk mereka yang hidup di atas garis kemiskinan.',
    ),
  ],
]
