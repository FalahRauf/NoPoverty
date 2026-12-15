import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import '../styles/foot.css'
import '../styles/polish.css'
import '../styles/finish.css'
import '../styles/scenes.css'
import '../styles/donate.css'
import {
  $,
  $$,
  t,
  id,
  pref,
  mark,
  stamp,
  eyes,
  photo,
  arrow,
  ani,
  reduce,
  colors,
} from './shared.js'
import { labels, goal, report, ideas } from './data.js'
import { sky, horizon, sunrise } from './sunrise.js'
import { carousel, gallery } from './wheel.js'
import { story } from './chapters.js'
import { chapters } from './motion.js'
import { physics, foot } from './footer.js'
import { initDonate } from './donate.js'
const pages = [
  ['experiments', labels.ideas, 'garden'],
  ['story', labels.story, 'friends'],
  ['about', labels.about, 'together'],
  ['data', labels.data, 'class'],
]
const roll = (s) => `<span class="roll"><span>${s}</span></span>`
const nav = `<header class="topnav onSky"><nav><a href="#top" class="brand" aria-label="No Poverty">${mark}<span class="o">${eyes}</span></a><div class="links">${pages
  .slice(0, 3)
  .map(([key, name]) => `<a href="#${key}">${roll(name)}</a>`)
  .join('')}<button type="button" data-open-donate>${roll(labels.donate)}</button></div><button class="more" aria-expanded="false" aria-controls="menu">${labels.more}</button><div class="actions"><button class="round lang" lang="${t('id', 'en')}" aria-label="${t('Bahasa Indonesia', 'English')}">${t('ID', 'EN')}</button><button class="round theme" aria-label="${t('Change theme', 'Ganti tema')}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M25 23A13 13 0 1 1 16 3Q13 18 29 18Q28 21 25 23" fill="currentColor"/><path d="M8 13q2 3 4 0m-2 6q4 4 7 0" stroke="var(--paper)" stroke-width="1.7" stroke-linecap="round" fill="none"/></svg></button></div></nav><div class="menu" id="menu" hidden>${pages.map(([key, name, pic], i) => `<a href="#${key}" style="--c:var(--${colors[i]})">${name}${photo(pic)}</a>`).join('')}<button data-info="source">${labels.sources} ${arrow()}</button><button data-info="privacy">${labels.policy} ${arrow()}</button><a href="${goal}">UN · Sustainable Development Goal 1 ${arrow(-45)}</a></div></header>`
document.documentElement.lang = t('en', 'id')
document.title = t(
  'No Poverty · Sustainable Development Goal 1',
  'Tanpa Kemiskinan · Tujuan Pembangunan Berkelanjutan 1',
)
$('#app').innerHTML =
  `${nav}<main><div class="stage">${sky}<section class="ground" id="experiments">${horizon}${carousel}</section><div class="nightway"></div></div>${story}</main>${foot}<dialog aria-labelledby="modalTitle"><div class="peek-pair" aria-hidden="true"></div><div class="modal-sheet"><button class="close round" aria-label="${labels.close}">×</button><div class="content"></div></div></dialog>`
const dialog = $('dialog'),
  bar = $('.topnav'),
  more = $('.more'),
  menu = $('.menu'),
  themes = ['day', 'sun', 'leaf', 'dark']
const scrolling = reduce ? null : new Lenis({
  autoRaf: true,
  lerp: 0.14,
  smoothWheel: true,
  syncTouch: false,
  prevent: (node) => Boolean(node.closest?.('dialog')) || node === menu,
})
function setMenu(on) {
  more.setAttribute('aria-expanded', String(on))
  menu.hidden = !on
  if (on) {
    const r = more.getBoundingClientRect()
    menu.style.left =
      Math.max(
        8,
        Math.min(
          innerWidth - menu.offsetWidth - 10,
          r.x + r.width / 2 - menu.offsetWidth / 2,
        ),
      ) + 'px'
    ani(
      menu,
      [
        { scale: '.7', opacity: 0, translate: '0 -8px' },
        { scale: '1', opacity: 1, translate: '0 0' },
      ],
      440,
      0,
      'cubic-bezier(.2,1.3,.4,1)',
    )
  }
}
more.onclick = () => setMenu(menu.hidden)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.hidden) {
    setMenu(false)
    more.focus()
  }
})
document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.menu,.more')) setMenu(false)
})
const pairs = [
  [[2, 'yellow', 30, -19], [5, 'mint', 74, 14]],
  [[4, 'blue', 69, 17], [1, 'orange', 29, -18]],
  [[0, 'red', 40, -12], [3, 'yellow', 65, 21]],
  [[1, 'mint', 72, 22], [4, 'orange', 35, -13]],
]
let nextPair = 0
function open(title, body, pic, pair = nextPair) {
  nextPair = (pair + 1) % pairs.length
  $('.peek-pair').innerHTML = pairs[pair].map(([shape, color, position, tilt]) => `
    <div class="peek-friend" style="color:var(--${color});--at:${position}%;--tilt:${tilt}deg">
      ${stamp(shape)}${eyes}
    </div>`).join('')
  setMenu(false)
  $('.content').innerHTML =
    `${pic ? photo(pic, '', 'eager') : ''}<div class="copy"><h2 id="modalTitle">${title}</h2>${body}</div>`
  scrolling?.reset()
  dialog.showModal()
  $('.modal-sheet').scrollTop = 0
  ani(
    dialog,
    [
      { scale: '.86', opacity: 0, translate: '0 50px', rotate: '-3deg' },
      { scale: '1', opacity: 1, translate: '0 0', rotate: '0deg' },
    ],
    530,
  )
}
dialog.onclick = (e) => {
  if (e.target === dialog || e.target.closest('.close')) dialog.close()
}
function showIdea(index) {
  const d = ideas[index]
  open(
    d.title,
    `<p>${d.body}</p><h3>${t('Try this', 'Coba ini')}</h3><p>${d.action}</p>`,
    d.pic,
  )
}
$$('[data-info]').forEach(
  (el) =>
    (el.onclick = () =>
      el.dataset.info === 'source'
        ? open(
            labels.sources,
            `<p>${t('This independent educational project uses the UN’s 2025 estimates, not live counts. The initiatives are examples, not claims about programmes we run.', 'Proyek edukasi independen ini memakai estimasi PBB 2025, bukan hitungan langsung. Inisiatif di sini adalah contoh, bukan program yang kami kelola.')}</p><a href="${report}">United Nations · The Sustainable Development Goals Report 2025 ↗</a><a href="${goal}">Goal 1 · Targets and indicators ↗</a><p>${t('Photography', 'Foto')}: Unsplash, Pexels.</p>`,
          )
        : open(
            labels.policy,
            `<p>${t('This page saves your language and colour theme in this browser. It uses no analytics or advertising cookies. Images and fonts are served with the page.', 'Halaman ini menyimpan pilihan bahasa dan warna di peramban ini. Tidak ada analitik atau kuki iklan. Gambar dan font tersedia bersama halaman.')}</p><button class="clear">${t('Reset preferences', 'Atur ulang preferensi')} →</button>`,
          )),
)
document.addEventListener('click', (e) => {
  if (e.target.closest('.clear')) {
    pref('lang', 'en')
    pref('theme', 'day')
    location.replace(location.pathname + '?lang=en')
  }
})
const html = document.documentElement
html.dataset.theme = pref('theme') || 'day'
$('.theme').onclick = () => {
  const next = themes[(themes.indexOf(html.dataset.theme) + 1) % 4]
  html.dataset.theme = next
  pref('theme', next)
  ani(
    $('.theme svg'),
    [
      { rotate: '-28deg', scale: '.5' },
      { rotate: '360deg', scale: '1' },
    ],
    580,
  )
}
$('.lang').onclick = () => {
  const next = id ? 'en' : 'id'
  pref('lang', next)
  const url = new URL(location.href)
  url.searchParams.set('lang', next)
  location.assign(url.href)
}
let previous = scrollY
function compact() {
  const y = scrollY,
    end = y + innerHeight >= html.scrollHeight - 50
  if (y < 120 || y < previous - 5 || end) bar.classList.remove('compact')
  else if (y > 240 && y > previous + 5) {
    bar.classList.add('compact')
    setMenu(false)
  }
  previous = y
}
addEventListener('scroll', compact, { passive: true })
addEventListener('resize', () => setMenu(false))
function navigate(hash, instant = false) {
  const el = document.getElementById(hash.slice(1))
  if (!el) return
  const top =
    hash === '#experiments'
      ? Number($('.stage').dataset.target)
      : hash === '#top'
        ? 0
        : el.getBoundingClientRect().top + scrollY
  if (scrolling) scrolling.scrollTo(top, { immediate: instant })
  else scrollTo({ top, behavior: 'instant' })
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]')
  if (!a) return
  e.preventDefault()
  setMenu(false)
  if (dialog.open) dialog.close()
  if (location.hash !== a.hash) history.pushState(null, '', a.hash)
  navigate(a.hash)
})
gallery(open)
sunrise()
chapters(open, showIdea)
initDonate()
physics()
compact()
addEventListener('popstate', () => navigate(location.hash || '#top', true))
if (location.hash && document.getElementById(location.hash.slice(1)))
  document.fonts.ready.then(() => navigate(location.hash, true))