import {
  $,
  $$,
  clamp,
  reduce,
  colors,
  id,
  t,
  stamp,
  arrow,
  ani,
} from './shared.js'

const STORAGE_KEY = 'np:donations:v1'
const RATE = 10000

const SEED_DONATIONS = [
  { id: 's1', name: 'Nadia Kusuma', amount: 750000, color: 'yellow', shape: 2, ts: 1 },
  { id: 's2', name: 'Bima Pratama', amount: 500000, color: 'mint', shape: 3, ts: 2 },
  { id: 's3', name: 'Siti Rahma', amount: 350000, color: 'orange', shape: 1, ts: 3 },
  { id: 's4', name: 'Raka Wijaya', amount: 200000, color: 'blue', shape: 4, ts: 4 },
  { id: 's5', name: 'Lina & Tim', amount: 150000, color: 'red', shape: 5, ts: 5 },
]

const PRESETS = id
  ? [
      [10000, '10rb'],
      [25000, '25rb'],
      [50000, '50rb'],
      [100000, '100rb'],
      [500000, '500rb'],
    ]
  : [
      [50000, '$5'],
      [100000, '$10'],
      [250000, '$25'],
      [500000, '$50'],
      [1000000, '$100'],
    ]

// 4 peeking stamp friends positioned around the modal box (eye-only, matching .peek-friend DNA)
const FRIENDS = [
  { shape: 2, color: 'yellow', pos: 'tl', tilt: -16 },
  { shape: 5, color: 'mint', pos: 'tr', tilt: 15 },
  { shape: 1, color: 'orange', pos: 'bl', tilt: -14 },
  { shape: 4, color: 'blue', pos: 'br', tilt: 18 },
]

// Distinct eye-only expression per character [tier0, tier1, tier2, tier3, tier4]
// Modes: dot, perky, wide, wink, happy, glint, chevron, star, heart, winkstar
const FRIEND_MOODS = [
  ['dot', 'perky', 'wide', 'happy', 'star'],      // Yellow (TL)
  ['dot', 'wink', 'happy', 'star', 'heart'],      // Mint (TR)
  ['dot', 'wide', 'wink', 'glint', 'chevron'],    // Orange (BL)
  ['dot', 'glint', 'happy', 'winkstar', 'star'],  // Blue (BR)
]

function eyeMarkup() {
  return `
    <span class="d-eye">
      <svg class="d-eye-svg" viewBox="-12 -12 24 24" aria-hidden="true">
        <circle class="ey ey-dot" cx="0" cy="0" r="8.5" fill="currentColor"/>
        <circle class="ey ey-glint" cx="-2.8" cy="-2.8" r="2.6" fill="#fffdf8"/>
        <path class="ey ey-arch" d="M-9 3 Q0 -9 9 3" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/>
        <path class="ey ey-chev-l" d="M-7 -6 L5 0 L-7 6" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="ey ey-chev-r" d="M7 -6 L-5 0 L7 6" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="ey ey-star" d="M0 -11 L3.2 -3.2 L11 0 L3.2 3.2 L0 11 L-3.2 3.2 L-11 0 L-3.2 -3.2 Z" fill="currentColor"/>
        <path class="ey ey-heart" d="M0 9.5 C-10 3 -11 -6.5 -5 -8.5 C-2 -9.5 0 -6.5 0 -4.5 C0 -6.5 2 -9.5 5 -8.5 C11 -6.5 10 3 0 9.5 Z" fill="currentColor"/>
      </svg>
    </span>`
}

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function formatMoney(idrAmount) {
  if (id) return 'Rp ' + Math.round(idrAmount).toLocaleString('id-ID')
  const usd = idrAmount / RATE
  return '$' + (Number.isInteger(usd) ? usd.toLocaleString('en-US') : usd.toFixed(2))
}

function loadDonations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length) return parsed
    }
  } catch {
    // ignore
  }
  return SEED_DONATIONS.map((d) => ({ ...d }))
}

function saveDonations(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    // ignore
  }
}

export const donateSection = `
<section class="donate-cta" id="donate">
  <button type="button" class="pill donate-open" aria-haspopup="dialog">
    <span class="roll"><span>${t('Open Donation', 'Open Donasi')}</span></span>
    ${arrow(-45)}
  </button>
</section>
`

const modalMarkup = `
<dialog class="donate-dialog" aria-labelledby="donateDialogTitle">
  <canvas class="d-confetti" aria-hidden="true"></canvas>
  <div class="d-peeks" data-tier="0" aria-hidden="true">
    ${FRIENDS.map(
      (f, i) => `
      <div class="d-friend d-pos-${f.pos}" data-friend="${i}" data-expr="dot" style="color:var(--${f.color});--tilt:${f.tilt}deg">
        ${stamp(f.shape)}
        <span class="d-eyes">
          ${eyeMarkup()}
          ${eyeMarkup()}
        </span>
      </div>`,
    ).join('')}
  </div>

  <div class="d-sheet">
    <div class="d-top">
      <div class="d-tabs" role="tablist" aria-label="${t('Donation views', 'Tampilan donasi')}">
        <span class="d-tab-bg" aria-hidden="true"></span>
        <button type="button" role="tab" class="d-tab active" data-slide="0" aria-selected="true">${t('Donate', 'Donasi')}</button>
        <button type="button" role="tab" class="d-tab" data-slide="1" aria-selected="false">${t('Leaderboard', 'Leaderboard')}</button>
      </div>
      <button type="button" class="d-close round" aria-label="${t('Close', 'Tutup')}">×</button>
    </div>

    <div class="d-viewport">
      <div class="d-track" data-slide="0">
        <!-- Slide 1: Donasi -->
        <div class="d-slide" data-panel="0">
          <h2 id="donateDialogTitle" class="sr">${t('Open Donation', 'Open Donasi')}</h2>
          <form class="d-form" novalidate>
            <div class="d-amount-box">
              <span class="d-prefix">${id ? 'Rp' : '$'}</span>
              <input
                type="text"
                class="d-amount"
                inputmode="numeric"
                autocomplete="off"
                placeholder="${id ? '50.000' : '25'}"
                aria-label="${t('Amount', 'Nominal')}"
              />
            </div>

            <div class="d-presets" role="group" aria-label="${t('Quick amounts', 'Nominal cepat')}">
              ${PRESETS.map(
                ([val, label]) =>
                  `<button type="button" class="d-preset" data-val="${val}">${label}</button>`,
              ).join('')}
            </div>

            <input
              type="text"
              class="d-name"
              maxlength="24"
              placeholder="${t('Your name (optional)', 'Nama (opsional)')}"
              aria-label="${t('Your name', 'Nama')}"
            />

            <button type="submit" class="pill d-submit">
              <span>${t('Donate', 'Donasi')}</span>
              ${arrow(0)}
            </button>
          </form>
        </div>

        <!-- Slide 2: Leaderboard -->
        <div class="d-slide" data-panel="1">
          <div class="d-board-meta">
            <span class="d-total-label">${t('Total', 'Total')}</span>
            <strong class="d-total-val">Rp 0</strong>
          </div>
          <ol class="d-list"></ol>
        </div>
      </div>
    </div>
  </div>
</dialog>
`

export function initDonate() {
  const trigger = $('.donate-open')
  if (!trigger) return

  document.body.insertAdjacentHTML('beforeend', modalMarkup)

  const dialog = $('.donate-dialog')
  const closeBtn = $('.d-close', dialog)
  const tabs = $$('.d-tab', dialog)
  const tabBg = $('.d-tab-bg', dialog)
  const track = $('.d-track', dialog)
  const form = $('.d-form', dialog)
  const amountInput = $('.d-amount', dialog)
  const nameInput = $('.d-name', dialog)
  const presets = $$('.d-preset', dialog)
  const listEl = $('.d-list', dialog)
  const totalEl = $('.d-total-val', dialog)
  const peeks = $('.d-peeks', dialog)
  const friends = $$('.d-friend', dialog)
  const confettiCanvas = $('.d-confetti', dialog)

  let donations = loadDonations()
  let currentIdr = 0
  let currentTier = 0
  let currentSlide = 0
  let lastNewId = null
  let celebrateTimer = 0

  function tierOf(idr) {
    if (!idr || idr <= 0) return 0
    if (idr >= 1000000) return 4
    if (idr >= 200000) return 3
    if (idr >= 50000) return 2
    return 1
  }

  function setTier(tier) {
    currentTier = tier
    peeks.dataset.tier = String(tier)
    friends.forEach((el, i) => {
      el.dataset.expr = FRIEND_MOODS[i][tier] || 'dot'
    })
  }

  // --- Smooth cursor eye-tracking (NO constant idle motion) ---
  const eyeState = friends.map(() => ({ tx: 0, ty: 0, cx: 0, cy: 0 }))
  let eyeRaf = 0

  function tickEyes() {
    let moving = false
    friends.forEach((el, i) => {
      const s = eyeState[i]
      s.cx += (s.tx - s.cx) * 0.18
      s.cy += (s.ty - s.cy) * 0.18
      if (Math.abs(s.tx - s.cx) > 0.01 || Math.abs(s.ty - s.cy) > 0.01) {
        moving = true
      }
      el.style.setProperty('--ex', `${s.cx.toFixed(2)}px`)
      el.style.setProperty('--ey', `${s.cy.toFixed(2)}px`)
    })
    eyeRaf = moving ? requestAnimationFrame(tickEyes) : 0
  }

  function trackPointer(clientX, clientY) {
    if (reduce || !dialog.open) return
    friends.forEach((el, i) => {
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const angle = Math.atan2(clientY - cy, clientX - cx)
      const dist = Math.min(1, Math.hypot(clientX - cx, clientY - cy) / 220)
      eyeState[i].tx = Math.cos(angle) * 4.5 * dist
      eyeState[i].ty = Math.sin(angle) * 4.5 * dist
    })
    if (!eyeRaf) eyeRaf = requestAnimationFrame(tickEyes)
  }

  addEventListener(
    'pointermove',
    (e) => {
      if (dialog.open) trackPointer(e.clientX, e.clientY)
    },
    { passive: true },
  )

  // --- Action-triggered friend animations (only when clicking/typing/submitting) ---
  function reactFriends(type = 'hop') {
    if (reduce) return
    friends.forEach((el, i) => {
      const dir = i % 2 === 0 ? -1 : 1
      if (type === 'celebrate') {
        ani(
          el,
          [
            { transform: 'translate(0, 0) scale(1) rotate(0deg)' },
            { transform: `translate(${dir * 12}px, -22px) scale(1.16) rotate(${dir * 14}deg)`, offset: 0.45 },
            { transform: 'translate(0, 0) scale(1) rotate(0deg)' },
          ],
          620,
          i * 55,
          'cubic-bezier(.22,1.4,.36,1)',
        )
      } else if (type === 'slide') {
        const lean = currentSlide === 1 ? 8 : -8
        ani(
          el,
          [
            { transform: 'translate(0, 0) rotate(0deg)' },
            { transform: `translate(${lean}px, -4px) rotate(${lean * 0.8}deg)`, offset: 0.45 },
            { transform: 'translate(0, 0) rotate(0deg)' },
          ],
          420,
          i * 30,
          'cubic-bezier(.2,1.3,.4,1)',
        )
      } else {
        const lift = type === 'big' ? -14 : -8
        ani(
          el,
          [
            { transform: 'translateY(0) scale(1)' },
            { transform: `translateY(${lift}px) scale(${type === 'big' ? 1.12 : 1.06})`, offset: 0.45 },
            { transform: 'translateY(0) scale(1)' },
          ],
          380,
          i * 35,
          'cubic-bezier(.22,1.4,.36,1)',
        )
      }
    })
  }

  // --- Minimal Confetti (only on submit) ---
  let particles = []
  let confettiRaf = 0

  function burstConfetti() {
    if (reduce) return
    const dpr = Math.min(devicePixelRatio || 1, 2)
    confettiCanvas.width = innerWidth * dpr
    confettiCanvas.height = innerHeight * dpr
    const ctx = confettiCanvas.getContext('2d')
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const palette = ['#ffdc4e', '#fc5555', '#68e4af', '#7087ff', '#ffab46']
    const cx = innerWidth / 2
    const cy = innerHeight / 2

    for (let i = 0; i < 48; i++) {
      const a = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.25
      const sp = 5 + Math.random() * 8
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 3,
        size: 5 + Math.random() * 5,
        color: palette[i % palette.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        life: 1,
      })
    }

    if (!confettiRaf) drawConfetti()
  }

  function drawConfetti() {
    const ctx = confettiCanvas.getContext('2d')
    ctx.clearRect(0, 0, innerWidth, innerHeight)
    particles = particles.filter((p) => p.life > 0.02)
    for (const p of particles) {
      p.x += p.vx
      p.y += p.vy
      p.vy += 0.24
      p.vx *= 0.98
      p.rot += p.vrot
      p.life -= 0.015
      ctx.save()
      ctx.globalAlpha = clamp(p.life * 1.4, 0, 1)
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = p.color
      ctx.beginPath()
      ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
    confettiRaf = particles.length ? requestAnimationFrame(drawConfetti) : 0
    if (!particles.length) ctx.clearRect(0, 0, innerWidth, innerHeight)
  }

  // --- Slides ---
  function setSlide(index, animate = true) {
    currentSlide = index
    track.dataset.slide = String(index)
    tabBg.style.transform = `translateX(${index * 100}%)`
    tabs.forEach((btn, i) => {
      const on = i === index
      btn.classList.toggle('active', on)
      btn.setAttribute('aria-selected', String(on))
    })
    if (animate) reactFriends('slide')
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => setSlide(Number(btn.dataset.slide)))
  })

  // --- Leaderboard rendering ---
  function renderBoard() {
    const total = donations.reduce((s, d) => s + d.amount, 0)
    totalEl.textContent = formatMoney(total)

    const ranked = [...donations].sort((a, b) => b.amount - a.amount || b.ts - a.ts).slice(0, 8)
    listEl.innerHTML = ranked
      .map((item, i) => {
        const isNew = item.id === lastNewId
        return `
          <li class="d-row${isNew ? ' is-new' : ''}">
            <span class="d-rank">${i + 1}</span>
            <span class="d-av" style="color:var(--${item.color})">
              ${stamp(item.shape)}
              <span class="eyes" aria-hidden="true"><i></i><i></i></span>
            </span>
            <span class="d-who">${esc(item.name)}</span>
            <strong class="d-val">${formatMoney(item.amount)}</strong>
          </li>
        `
      })
      .join('')
  }

  // --- Amount helpers ---
  function parseAmount(str) {
    const digits = str.replace(/[^\d]/g, '')
    if (!digits) return 0
    const n = parseInt(digits, 10)
    if (!Number.isFinite(n) || n <= 0) return 0
    return id ? Math.min(n, 999999999) : Math.min(n * RATE, 999999999)
  }

  function formatInput(idr) {
    if (!idr) return ''
    return id ? Math.round(idr).toLocaleString('id-ID') : Math.round(idr / RATE).toLocaleString('en-US')
  }

  function setAmount(idr, fromInput = false) {
    currentIdr = idr
    if (!fromInput) amountInput.value = formatInput(idr)
    presets.forEach((b) => b.classList.toggle('active', Number(b.dataset.val) === idr))
    clearTimeout(celebrateTimer)
    const nextTier = tierOf(idr)
    const changed = nextTier !== currentTier
    setTier(nextTier)
    if (idr > 0 && (changed || !fromInput)) {
      reactFriends(nextTier >= 3 ? 'big' : 'hop')
    }
  }

  presets.forEach((btn) => {
    btn.addEventListener('click', () => setAmount(Number(btn.dataset.val)))
  })

  amountInput.addEventListener('input', () => {
    const val = parseAmount(amountInput.value)
    const fmt = formatInput(val)
    if (amountInput.value !== fmt) amountInput.value = fmt
    setAmount(val, true)
  })

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (!currentIdr || currentIdr <= 0) {
      amountInput.focus()
      ani(
        $('.d-amount-box', dialog),
        [
          { translate: '0 0' },
          { translate: '-6px 0' },
          { translate: '6px 0' },
          { translate: '0 0' },
        ],
        280,
      )
      return
    }

    const name = nameInput.value.trim() || t('Kind Neighbour', 'Orang Baik')
    const idx = donations.length % colors.length
    const entry = {
      id: 'd-' + Date.now(),
      name,
      amount: currentIdr,
      color: colors[idx],
      shape: (idx % 5) + 1,
      ts: Date.now(),
    }

    donations.unshift(entry)
    saveDonations(donations)
    lastNewId = entry.id
    renderBoard()

    setTier(Math.max(3, tierOf(entry.amount)))
    reactFriends('celebrate')
    burstConfetti()

    // Reset form & smoothly slide to Leaderboard so user sees their rank
    currentIdr = 0
    amountInput.value = ''
    presets.forEach((b) => b.classList.remove('active'))
    setTimeout(() => setSlide(1, false), 420)
    clearTimeout(celebrateTimer)
    celebrateTimer = setTimeout(() => setTier(0), 2000)
  })

  // --- Open / Close Modal ---
  function openModal(initialSlide = 0) {
    renderBoard()
    setSlide(initialSlide, false)
    setTier(tierOf(currentIdr))
    dialog.showModal()
    ani(
      dialog,
      [
        { scale: '.88', opacity: 0, translate: '0 44px', rotate: '-2deg' },
        { scale: '1', opacity: 1, translate: '0 0', rotate: '0deg' },
      ],
      480,
    )
  }

  trigger.addEventListener('click', () => openModal(0))
  $$('[data-open-donate]').forEach((btn) =>
    btn.addEventListener('click', () => openModal(0)),
  )
  closeBtn.addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close()
  })

  // Allow clicking any #donate nav link to open or scroll cleanly
  renderBoard()
}
