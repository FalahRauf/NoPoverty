import { t, photo, stamp, arc, arrows, eyes, colors, arrow, reduce } from './shared.js'
import { labels, stats, goal, report } from './data.js'
import { donateSection } from './donate.js'
const album = [
  'welcome',
  'school',
  'teacher',
  'class',
  'desk',
  'learning',
  'friends',
  'garden',
  'seeds',
  'delivery',
  'farm',
  'meals',
  'sorting',
  'helper',
  'harvest',
  'market',
  'phone',
  'solar',
]
export const film = [
  [
    'field',
    t('Before sunrise', 'Sebelum matahari terbit'),
    t(
      'A day’s work begins long before the market opens.',
      'Hari kerja dimulai jauh sebelum pasar buka.',
    ),
  ],
  [
    'harvest',
    t('Harvest time', 'Waktu panen'),
    t(
      'Fresh produce has a short journey to make and very little time to make it.',
      'Hasil panen harus segera sampai ke pembeli sebelum layu.',
    ),
  ],
  [
    'market',
    t('The price of a day', 'Harga sehari'),
    t(
      'What a grower takes home depends on transport costs and how much sells.',
      'Ongkos angkut dan jumlah yang terjual menentukan uang yang dibawa pulang.',
    ),
  ],
  [
    'meals',
    t('At the table', 'Di meja makan'),
    t(
      'When food prices rise, a school meal can protect a family’s grocery budget.',
      'Saat harga pangan naik, makan di sekolah bisa mengurangi beban belanja keluarga.',
    ),
  ],
  [
    'school',
    t('The next morning', 'Esok pagi'),
    t(
      'Every child deserves to start the school day with a full stomach.',
      'Setiap anak berhak memulai hari belajar tanpa rasa lapar.',
    ),
  ],
]
export const letter = [
  t('Dear neighbour,', 'Untuk tetanggaku,'),
  t(
    'Imagine your phone rings. Someone at home is sick. You have enough money for the trip to the clinic or the medicine, but not both.',
    'Bayangkan ponselmu berdering. Seseorang di rumah sakit. Uangmu cukup untuk ongkos ke klinik atau untuk membeli obat, tetapi tidak untuk keduanya.',
  ),
  t('Which would you choose?', 'Mana yang akan kamu pilih?'),
  t(
    'The first Sustainable Development Goal asks us to build a world where nobody has to make that choice. Let’s start with the cost of an ordinary day.',
    'Tujuan Pembangunan Berkelanjutan yang pertama mengajak kita membangun dunia di mana tak seorang pun harus memilih seperti itu. Mari mulai dari biaya hidup sehari-hari.',
  ),
]
const title = t('A letter to you', 'Surat untukmu')
const envelope = `<section class="envelope" id="story" aria-label="${title}"><div class="desk"><h2 aria-label="${title}">${arc(title, 'letterArc')}</h2><div class="mail"><div class="back"></div><div class="note">${letter[0]}</div><div class="pocket"></div><div class="flap"><b>${eyes}</b></div><span>${t('from a neighbour', 'dari tetanggamu')}</span></div><article class="paper" aria-label="${letter.join(' ')}"><div aria-hidden="true">${letter.map((s) => `<p>${s}</p>`).join('')}</div><a href="#cost" aria-label="${t('Read on', 'Lanjutkan')}">${arrow(90)}</a></article></div></section>`
const collage = `<div class="spread" aria-hidden="true">${album.map((name, i) => `<figure style="--i:${i};--r:${((i * 37) % 29) - 14}deg;--x:${((i * 31) % 10) - 5}%;--y:${(i % 3) * 3}vh">${photo(name)}${i % 3 ? '' : stamp(1 + (i % 4))}</figure>`).join('')}</div>`
const train = `<div class="train"><div class="reel">${['teacher', 'class', 'learning', 'desk', 'school'].map((s, i) => `<figure>${photo(s, t(['A teacher helping pupils', 'A classroom', 'Learning together', 'Supplies on a desk', 'Pupils walking to class'][i], ['Guru mendampingi murid', 'Ruang kelas', 'Belajar bersama', 'Alat sekolah di meja', 'Anak-anak menuju kelas'][i]))}</figure>`).join('')}</div>${arrows('reel-nav')}</div>`
const shelf = `<div class="shelf">${t(
  ['Rent', 'Food', 'Care', 'Water', 'Work', 'Fuel', 'Fees', 'Bills', 'Bus'],
  ['Sewa', 'Pangan', 'Obat', 'Air', 'Kerja', 'BBM', 'Iuran', 'Listrik', 'Bus'],
)
  .map((s, i) => `<b style="--c:var(--${colors[i % 5]})">${s}</b>`)
  .join('')}</div>`
const laptop = `<div class="laptop-pin"><figure class="computer" aria-label="${t('A community video call', 'Panggilan video warga')}"><div class="lid"><div class="call-grid">${['teacher', 'doctor', 'harvest', 'access', 'meals', 'helper'].map((s) => `<div>${photo(s)}</div>`).join('')}</div></div><div class="silver"><i>${eyes}</i></div><div class="hinge"></div></figure></div>`
const shots = [
  ['farm', 5, 5, -30, 35, 30],
  ['market', 6, -25, -10, 20, 45],
  ['garden', 5, 27.5, 0, 25, 25],
  ['meals', 6, 5, 27.5, 20, 25],
  ['harvest', 5, -22.5, 27.5, 30, 25],
  ['solar', 8, 25, 22.5, 15, 15],
  ['supplies', 5, -52, -4, 18, 26],
  ['produce', 6, 54, 6, 22, 28],
  ['friends', 7, -38, -34, 22, 20],
  ['school', 6, 44, 34, 20, 22],
  ['sorting', 5, 44, -31, 21, 26],
]
const captions = [
  t('million people in extreme poverty', 'juta orang hidup dalam kemiskinan ekstrem'),
  t('of the world’s population', 'dari seluruh penduduk dunia'),
  t('received social protection', 'menerima perlindungan sosial'),
  t('billion people without coverage', 'miliar orang tanpa perlindungan sosial'),
]
const prints = stats.map(([value], i) => `
  <button class="stat-print" data-stat="${i}" style="--print:var(--${colors[i]})" inert
    aria-label="${value} ${captions[i]} · ${i < 2 ? 2025 : 2023}">
    ${photo(['market', 'friends', 'meals', 'harvest'][i])}
    <small>${t('UN', 'PBB')} · ${i < 2 ? 2025 : 2023}</small>
    <b>${value}</b><span>${captions[i]}</span>${arrow(-45)}
  </button>`).join('')
const zoom = (slide) => `<section class="zoom" aria-label="${t('A photo story', 'Cerita foto')}"><div class="board"><div class="mosaic">${shots.map(([file, speed, x, y, w, h]) => `<div class="plane" data-speed="${speed}"><figure style="--x:${x}vw;--y:${y}svh;--width:${w}vw;--height:${h}svh">${photo(file)}</figure></div>`).join('')}<div class="plane focus-plane"><figure class="feature">${photo('field')}${photo('seeds')}${photo('harvest')}<strong>${t('Harvest.', 'Panen.')}</strong><h2>${t('From field to table.', 'Dari ladang ke meja.')}</h2><button class="film">${t('Play photo story', 'Putar cerita foto')} <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 2l10 6-10 6z"/></svg></button></figure></div></div>${slide}</div>${slide ? '<div id="data" class="report-anchor"></div>' : ''}</section>`
const numbers = `<div class="numbers">${stats.map(([n, label], i) => `<button data-stat="${i}" style="--n:${i};--c:var(--${colors[i]})"><b>${n}</b>${label}${arrow(-45)}</button>`).join('')}</div>`
const rows = [
  [
    'cost',
    t('Daily costs', 'Biaya hidup'),
    t('A day on three dollars.', 'Sehari dengan tiga dolar.'),
    `<button class="album">${photo('friends')}${photo('welcome')}<span>${t('Open photo album', 'Buka album')} ${arrow(-45)}</span></button>`,
    [
      t(
        'What did you spend before you got to school today? Count the water in your shower, breakfast and the ride to class. Then add a day’s share of the rent.',
        'Berapa uang yang kamu pakai sebelum sampai di sekolah pagi ini? Hitung air untuk mandi, sarapan, ongkos berangkat, lalu tambahkan biaya sewa rumah untuk sehari.',
      ),
      t(
        'The World Bank uses $3 per person per day as the international extreme poverty line. That amount reflects what three US dollars could buy in the United States in 2021.',
        'Bank Dunia memakai batas kemiskinan ekstrem internasional sebesar US$3 per orang per hari. Nilai itu mengacu pada barang dan jasa yang bisa dibeli dengan tiga dolar di Amerika Serikat pada 2021.',
      ),
      t(
        'Prices differ between countries. Researchers adjust for those differences before comparing households. Converting three dollars into rupiah at today’s exchange rate would give the wrong answer.',
        'Harga di setiap negara berbeda. Peneliti menyesuaikan perbedaan itu sebelum membandingkan rumah tangga. Menukar tiga dolar ke rupiah dengan kurs hari ini akan memberi hasil yang keliru.',
      ),
      t(
        'For decisions about assistance in a particular town, local prices and national poverty measures matter too.',
        'Untuk menentukan bantuan di suatu daerah, harga setempat dan ukuran kemiskinan nasional juga penting.',
      ),
    ],
  ],
  [
    'school',
    t('Education', 'Pendidikan'),
    t('School is free. Is the bus?', 'Sekolah gratis. Busnya juga?'),
    train,
    [
      t(
        'A school can stop charging tuition and still be out of reach. A family might need two bus fares a day for each child, a uniform in July and a data plan for homework.',
        'Sekolah yang membebaskan uang pendidikan belum tentu terjangkau. Setiap anak mungkin perlu dua kali ongkos bus sehari, seragam baru pada bulan Juli, dan paket data untuk mengerjakan tugas.',
      ),
      t(
        'Some expenses arrive all at once. A uniform exchange can help in July. A bus pass helps every morning. The right answer depends on why a student misses class.',
        'Sebagian biaya datang sekaligus. Bursa seragam bisa membantu pada bulan Juli. Kartu langganan bus membantu setiap pagi. Solusi yang tepat tergantung alasan siswa absen.',
      ),
      t(
        'Ask students privately which cost is hardest to cover. Give them a way to answer without putting their name on a list.',
        'Tanyakan secara pribadi biaya mana yang paling berat. Beri kesempatan menjawab tanpa menuliskan nama.',
      ),
    ],
  ],
  [
    'work',
    t('Income', 'Penghasilan'),
    t('The rent is due on Friday.', 'Sewa jatuh tempo hari Jumat.'),
    shelf,
    [
      t(
        'Imagine selling vegetables at a market. A good month might cover all your bills. But the customer who buys half your crop pays at the end of the month. Your landlord wants the rent this week.',
        'Bayangkan kamu menjual sayur di pasar. Hasil bulan ini cukup untuk seluruh tagihan. Namun pelanggan yang membeli separuh panen baru membayar akhir bulan. Pemilik rumah menagih minggu ini.',
      ),
      t(
        'A gap of just a few days can mean borrowing money. Next month the interest takes a bite out of the money you need for seeds.',
        'Selisih beberapa hari saja bisa membuatmu terpaksa meminjam uang. Bulan depan, bunga pinjaman memotong uang untuk membeli benih.',
      ),
      t(
        'Employers and buyers can do something simple: agree on a price and pay on the promised date.',
        'Pemberi kerja dan pembeli bisa membantu dengan menyepakati harga dan membayar tepat waktu.',
      ),
    ],
  ],
  [
    'care',
    t('Social protection', 'Perlindungan sosial'),
    t('Who covers a sick day?', 'Siapa menanggung hari sakit?'),
    '',
    [
      laptop,
      t(
        'For someone paid by the day, a trip to the clinic has two costs. There’s the bill at the counter and the pay they miss while waiting to see a doctor.',
        'Bagi pekerja harian, berobat ke klinik berarti menanggung dua biaya. Ada tagihan di loket dan upah yang hilang saat menunggu giliran periksa.',
      ),
      t(
        'Health coverage can help with the bill. Paid sick leave replaces lost earnings. A visiting nurse can save someone an expensive journey. Each solves a different part of the problem.',
        'Jaminan kesehatan membantu membayar tagihan. Cuti sakit berbayar mengganti penghasilan yang hilang. Perawat keliling bisa menghemat ongkos perjalanan. Masing-masing menjawab masalah yang berbeda.',
      ),
      t(
        'People also need to know what they can claim, which documents to bring and where to ask if an application stalls.',
        'Warga juga perlu tahu hak mereka, dokumen yang harus dibawa, dan tempat bertanya bila permohonan terhambat.',
      ),
    ],
  ],
  [
    'data',
    t('UN report · 2025', 'Laporan PBB · 2025'),
    t('One person in ten.', 'Satu dari sepuluh.'),
    numbers,
    [
      t(
        'In its 2025 report, the UN estimated that 808 million people would live in extreme poverty that year. That’s 9.9% of the world’s population.',
        'Dalam laporan 2025, PBB memperkirakan 808 juta orang hidup dalam kemiskinan ekstrem pada tahun itu. Jumlahnya setara 9,9% penduduk dunia.',
      ),
      t(
        'A change in the way researchers compare prices raised the estimate. When you compare two years, check that both figures use the same poverty line.',
        'Perubahan cara peneliti membandingkan harga menaikkan estimasi tersebut. Saat membandingkan dua tahun, periksa apakah kedua angka memakai garis kemiskinan yang sama.',
      ),
      t(
        'Social protection measures something different: whether people receive support such as a pension or a child benefit. In 2023, 3.8 billion people had no such coverage.',
        'Perlindungan sosial mengukur hal lain, yaitu apakah warga menerima manfaat seperti pensiun atau tunjangan anak. Pada 2023, 3,8 miliar orang belum mendapat perlindungan tersebut.',
      ),
      `<a class="source" href="${report}">${t('Read the UN figures', 'Baca data PBB')} ↗</a>`,
    ],
  ],
  [
    'risk',
    t('Climate', 'Iklim'),
    t('When the harvest fails.', 'Saat panen gagal.'),
    `<figure class="postcard">${photo('farm', t('A field in bloom', 'Ladang berbunga'))}</figure>`,
    [
      t(
        'Heavy rain can wash away the crop a family planned to sell. The cost carries into next season if there’s nothing left to buy seeds.',
        'Hujan lebat bisa menyapu habis tanaman yang hendak dijual keluarga. Kerugian berlanjut hingga musim berikutnya jika tidak ada uang tersisa untuk membeli benih.',
      ),
      t(
        'A warning before a flood gives people time to move equipment. A cash payment after it can help them plant again. Farmers who know the land can point out which fields need drainage first.',
        'Peringatan sebelum banjir memberi waktu untuk memindahkan alat. Bantuan tunai setelah banjir bisa membantu warga menanam kembali. Petani setempat tahu lahan mana yang paling membutuhkan saluran air.',
      ),
      t(
        'That’s why the UN includes disaster preparedness in Goal 1.',
        'Itulah alasan PBB memasukkan kesiapsiagaan bencana ke dalam Tujuan 1.',
      ),
    ],
  ],
  [
    'goal',
    t('Goal 1', 'Tujuan 1'),
    t('What counts as progress?', 'Apa ukuran kemajuan?'),
    `<div class="year"><span class="year-digits">${[...'2030'].map((n, i) => `<span style="--digit:${i}">${n}</span>`).join('')}</span>${eyes}</div>`,
    [
      t(
        'In 2015, UN member states agreed to end extreme poverty by 2030. They also set a second target: cut by at least half the share of people living in poverty according to each country’s own definition.',
        'Pada 2015, negara anggota PBB sepakat mengakhiri kemiskinan ekstrem pada 2030. Mereka juga menetapkan sasaran lain: mengurangi setidaknya separuh proporsi penduduk miskin menurut definisi tiap negara.',
      ),
      t(
        'Averages can hide who still has a long walk to school, who can’t reach a clinic and who loses work after a flood. Local decisions need local evidence.',
        'Angka rata-rata bisa menutupi siapa yang masih berjalan jauh ke sekolah, siapa yang sulit berobat, dan siapa yang kehilangan pekerjaan setelah banjir. Keputusan setempat memerlukan bukti setempat.',
      ),
      `<a class="source" href="${goal}">${t('Explore all Goal 1 targets', 'Lihat semua sasaran Tujuan 1')} ↗</a>`,
    ],
  ],
]
export const actions = [
  [t('At school', 'Di sekolah'), 'desk', 7],
  [t('With neighbours', 'Bersama warga'), 'meals', 1],
  [t('At the market', 'Di pasar'), 'harvest', 4],
]
export const story = `<div class="story">${envelope}${rows
  .map(([key, label, h, art, body], i) => {
    const heading = key === 'data'
      ? h.split(' ').map((word, j) => j < 2
          ? `<span style="color:var(--${j ? 'red' : 'blue'})">${word}</span>`
          : word).join(' ')
      : h
    const text = body.map((s) => s.startsWith('<') ? s : `<p>${s}</p>`).join('')
    if (key === 'data' && !reduce) {
      return zoom(`
        <div class="report-slide" inert>
          <div class="report-title"><span>${label}</span><h2>${heading}</h2></div>
          <div class="print-stack">${prints}</div>
          <div class="report-window"><div class="report-copy">${text}</div></div>
        </div>`)
    }
    return `${key === 'data' ? zoom('') : ''}<section class="chapter" id="${key}" style="--c:var(--${colors[(i + 1) % 5]})"><div class="side"><span>${stamp((i % 4) + 1)}${label}</span><h2>${heading}</h2>${art}</div><div class="prose">${text}</div></section>${i === 0 ? collage : ''}`
  })
  .join('')}
<section class="ending" id="next"><h2 aria-label="${t('Where to start?', 'Mulai dari mana?')}">${arc(t('Where to start?', 'Mulai dari mana?'), 'endArc')}</h2><figure>${photo('together', t('Many hands together', 'Tangan saling bertumpuk'))}</figure><p>${t('Pick one cost you know well. Ask someone who pays it what would help. A bus fare, a school uniform or a meal is a good place to begin.', 'Pilih satu biaya yang kamu pahami. Tanyakan kepada orang yang menanggungnya apa yang bisa membantu. Mulailah dari ongkos bus, seragam, atau makan siang.')}</p></section>
<section id="about"><h2>${t('What can I do?', 'Apa yang bisa kulakukan?')}</h2><p>${t('Choose a place to start.', 'Pilih tempat untuk memulai.')}</p><div class="trio">${actions.map(([label, s, i], j) => `<button data-idea="${i}" style="--slot:${j};--tilt:${(j - 1) * 5}deg;--c:var(--${colors[j]})">${photo(s)}<span>${label} ${arrow(-45)}</span></button>`).join('')}</div></section>${donateSection}</div><aside class="rail" aria-label="${labels.story}">${[['story', title], ...rows, ['next', t('Next', 'Berikutnya')], ['about', labels.about], ['donate', labels.donate]].map(([key, label]) => `<a href="#${key}" aria-label="${label}"><span>${label}</span></a>`).join('')}</aside>`