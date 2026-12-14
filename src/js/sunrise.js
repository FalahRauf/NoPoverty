import {
  $,
  $$,
  ani,
  arrow,
  eyes,
  arc,
  stamp,
  shape,
  pathOf,
  mix,
  clamp,
  segment,
  smooth,
  reduce,
  t,
} from './shared.js'
import { slides } from './data.js'

const cloud = `<svg viewBox="0 0 200 100" aria-hidden="true"><g fill="currentColor"><rect x="10" y="56" width="180" height="44" rx="22"/><circle cx="50" cy="58" r="28"/><circle cx="100" cy="46" r="42"/><circle cx="150" cy="60" r="26"/></g></svg>`
const make = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
export const sky = `<section class="sky" aria-label="No Poverty">
<h1 class="sr">No Poverty: ${t('End poverty in all its forms everywhere', 'Mengakhiri segala bentuk kemiskinan di mana pun')}</h1>
<div class="dusk"></div><div class="stars" aria-hidden="true">${make(12, (i) => `<b style="left:${6 + (i % 4) * 23 + Math.random() * 15}%;top:${8 + Math.floor(i / 4) * 19 + Math.random() * 13}%;font-size:${4 + Math.random() * 6}px;animation-delay:-${i * 0.75}s">${eyes}</b>`)}</div>
${make(3, (i) => `<div class="halo" style="--size:${[1.95, 1.6, 1.3][i]};--a:${[0.13, 0.18, 0.26][i]}"></div>`)}<div class="beams"></div>
${make(3, (i) => `<div class="wisp c${i}">${cloud}</div>`)}<div class="spark">${stamp(4)}</div>
${arc(slides[0], 'skyArc')}
<button class="sun" aria-label="${t('Show the next word', 'Tampilkan kata berikutnya')}"><svg viewBox="-100 -100 200 200" aria-hidden="true"><path fill="currentColor" d="${pathOf(shape())}"/><g fill="#fffdf8"><circle cx="-37" cy="-40" r="22.5"/><circle cx="37" cy="-40" r="22.5"/></g></svg></button>
<a class="callout" href="#about">${cloud}<span class="duet"><b>${eyes}</b><b>1</b></span><strong>${t('End poverty in all its', 'Akhiri segala bentuk')}<br>${t('forms by 2030', 'kemiskinan pada 2030')}</strong><small>${t('Take action', 'Ikut aksi')} ${arrow()}</small></a>
</section>`
export const horizon = `<div class="grips" aria-hidden="true">${make(2, () => '<div><i></i><i></i><i></i><i></i></div>')}</div><a class="down" href="#experiments" aria-label="${t('See initiatives', 'Lihat inisiatif')}">${arrow(90)}</a>`
const palette = [
  [0.22, 'f2a27a', 'ffc77d', 'ffe3a8'],
  [0.42, '7e6fb0', 'e7a0a8', 'f6a88f'],
  [0.62, '26306a', '5a4f8e', 'c17a9e'],
  [0.82, '121a3e', '222d5c', '3a4479'],
  [1, '0b1026', '141b3d', '232c55'],
]
function tint(a, b, p) {
  const rgb = [0, 2, 4].map((i) =>
    Math.round(
      mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), p),
    ),
  )
  return `rgb(${rgb.join(',')})`
}
function typeset() {
  const text = $('.sky text'),
    label = $('.sky textPath')
  let timer
  function set(word, enter) {
    label.replaceChildren(
      ...Array.from(word, (letter) => {
        const span = document.createElementNS(
          'http://www.w3.org/2000/svg',
          'tspan',
        )
        span.textContent = letter === ' ' ? ' ' : letter
        return span
      }),
    )
    text.style.fontSize = ''
    const size = parseFloat(getComputedStyle(text).fontSize)
    const len = label.getComputedTextLength()
    text.style.fontSize = `${size * Math.min(1, (innerWidth <= 700 ? 730 : innerWidth < 960 ? 765 : 855) / Math.max(1, len))}px`
    if (enter && !reduce) fall(true)
  }
  function fall(enter) {
    cancelAnimationFrame(timer)
    const start = performance.now(),
      em = parseFloat(getComputedStyle(text).fontSize)
    const chars = Array.from(label.children, (el, i) => ({
      el,
      delay: Math.random() * (enter ? 360 : 170) + (enter ? (i % 2) * 40 : 0),
      turn: (Math.random() > 0.5 ? 1 : -1) * (10 + 20 * Math.random()),
      height: 0.45 + 0.3 * Math.random(),
      period: 200 + 90 * Math.random(),
    }))
    function frame(now) {
      let previous = 0
      for (const { el, delay, turn, height, period } of chars) {
        const ms = Math.max(0, now - start - delay),
          v = Math.max(0, ms - 170),
          phase = (v * 2 * Math.PI) / period
        let y, rot, opacity
        if (enter) {
          y =
            ms < 170
              ? -height * (1 - (ms / 170) ** 2)
              : 0.13 * Math.exp(-v / 95) * Math.sin(phase)
          rot = turn * Math.exp(-v / 170) * Math.cos(phase / 1.3)
          opacity = clamp(ms / 90)
        } else {
          y = 0.95 * (ms / 420) ** 2
          rot = (turn * ms) / 300
          opacity = clamp(1 - ms / 336)
        }
        el.setAttribute('dy', (y * em - previous).toFixed(1))
        el.setAttribute('rotate', rot.toFixed(2))
        el.style.opacity = opacity
        previous = y * em
      }
      if (now - start < (enter ? 1500 : 535))
        timer = requestAnimationFrame(frame)
    }
    timer = requestAnimationFrame(frame)
  }
  return { set, exit: () => !reduce && fall(false) }
}
export function sunrise() {
  const stage = $('.stage'),
    sky = $('.sky'),
    sun = $('.sun'),
    face = $('svg', sun),
    outline = $('path', sun),
    look = $('g', sun),
    title = $('.sky .arc'),
    pill = $('.callout'),
    sparks = $('.spark'),
    word = typeset(),
    dusk = $('.dusk'),
    stars = $$('.stars b'),
    wisps = $$('.wisp'),
    rings = $$('.halo'),
    beams = $('.beams'),
    hands = $$('.grips div'),
    ground = $('.ground'),
    nav = $('.topnav'),
    xp = $('.pin'),
    row = $('.wheel'),
    intro = $('.question'),
    down = $('.down'),
    orb = $('.orb')
  let index = 0,
    elapsed = -1250,
    busy = false,
    active = true,
    night = 0,
    first = true,
    from = shape(),
    headSize = 0,
    span = 0,
    distance = 0,
    offset = 0,
    dome = 0,
    scrollEnd = 0
  let lookX = 0,
    lookY = 0,
    ex = 0,
    ey = 0,
    eyeScale = 1,
    eyeTop = -40,
    blinkAt = performance.now() + 3100,
    nextTap = 3900
  function grip() {
    if (reduce || night > 0.02) return
    const fingers = [...hands[Math.random() < 0.5 ? 0 : 1].children]
    if (Math.random() < 0.5) fingers.reverse()
    fingers.forEach((f, i) =>
      ani(
        f,
        [
          { translate: '0 0' },
          { translate: '0 -32%', scale: '.96 1.06', offset: 0.38 },
          { translate: '0 6%', scale: '1.08 .9', offset: 0.68 },
          { translate: '0 0' },
        ],
        400,
        i * 85,
        'ease-out',
      ),
    )
  }
  function next() {
    if (busy) return
    busy = true
    index = (index + 1) % slides.length
    elapsed = 0
    word.exit()
    const type = index === 0 ? 0 : [1, 2, 3, 0][index % 4],
      accent =
        index === 0 ? 'orange' : ['red', 'blue', 'orange', 'mint'][index % 4]
    setTimeout(
      () => {
        stage.style.setProperty('--sunColor', `var(--${accent})`)
        const dest = shape(type),
          scale0 = eyeScale,
          y0 = eyeTop,
          start = performance.now()
        ani(
          face,
          [
            { transform: 'scale(1)' },
            { transform: 'scale(.84,1.06) rotate(-12deg)', offset: 0.2 },
            { transform: 'scale(1.04,.95) rotate(366deg)', offset: 0.78 },
            { transform: 'scale(1) rotate(360deg)' },
          ],
          890,
          0,
          'cubic-bezier(.4,0,.2,1)',
        )
        ani(
          pill,
          [
            { scale: '1' },
            { scale: '1.08', offset: 0.32 },
            { scale: '.985', offset: 0.62 },
            { scale: '1' },
          ],
          950,
          0,
          'ease-in-out',
        )
        setTimeout(grip, 680)
        function morph(now) {
          const p = reduce ? 1 : smooth(clamp((now - start) / 690))
          outline.setAttribute(
            'd',
            pathOf(from.map((x, i) => mix(x, dest[i], p))),
          )
          eyeScale = mix(scale0, [1, 0.86, 0.68, 0.74][type], p)
          eyeTop = mix(y0, [-40, -31, -17, -20][type], p)
          if (p < 1) requestAnimationFrame(morph)
          else {
            from = dest
            elapsed = reduce ? 0 : 950
            busy = false
            if (reduce) paintEyes(now)
          }
        }
        morph(start)
      },
      reduce ? 0 : 260,
    )
    setTimeout(() => word.set(slides[index], true), reduce ? 0 : 540)
  }
  function paintEyes(now) {
    ex += (lookX - ex) * 0.12
    ey += (lookY - ey) * 0.12
    const lid = reduce
      ? 1
      : 1 - 0.93 * Math.max(0, 1 - Math.abs(now - blinkAt) / 115)
    if (now > blinkAt + 130) blinkAt = now + 2600 + Math.random() * 4200
    look.setAttribute(
      'transform',
      `translate(${ex} ${eyeTop + ey}) scale(${eyeScale} ${eyeScale * lid}) translate(0 40)`,
    )
  }
  sun.onclick = next
  sky.onpointermove = (e) => {
    if (reduce || e.pointerType === 'touch') return
    const box = sun.getBoundingClientRect()
    lookX = clamp((e.clientX - innerWidth / 2) / headSize, -1, 1) * 10
    lookY = clamp((e.clientY - box.top) / headSize - 0.35, -1, 1) * 8
  }
  sky.onpointerleave = () => {
    lookX = 0
    lookY = 0
  }
  sun.onpointerenter = () => {
    blinkAt = performance.now() + 115
    grip()
  }
  pill.onpointerenter = () => {
    if (reduce) return
    for (let i = 0; i < 12; i++) {
      const bit = document.createElement('i')
      bit.className = 'bit'
      pill.append(bit)
      const a = (i / 11) * Math.PI
      const d = pill.offsetWidth * (0.36 + 0.36 * Math.random())
      ani(
        bit,
        [
          { opacity: 0, transform: 'scale(.2)' },
          { opacity: 1, offset: 0.22 },
          {
            opacity: 0,
            transform: `translate(${Math.cos(a) * d}px,${-Math.sin(a) * d * 0.8}px) scale(1.3)`,
          },
        ],
        850,
        0,
        'ease-out',
      ).finished.then(() => bit.remove())
    }
  }
  function measure() {
    headSize = sun.offsetWidth
    span = ground.offsetTop
    distance = $('.nightway').offsetHeight
    scrollEnd = stage.offsetHeight - innerHeight * 0.7
    const height = xp.offsetHeight,
      h = innerHeight,
      w = ground.clientWidth,
      firstCard = $('.tile', row)
    const pin =
      height + 40 <= h ? Math.max(24, (h - height) / 2 + 8) : h - height - 16
    xp.style.top = `${pin}px`
    stage.dataset.target = reduce
      ? ground.offsetTop
      : distance +
        parseFloat(getComputedStyle(ground).top) +
        parseFloat(getComputedStyle(ground).paddingTop) -
        pin
    span = parseFloat(getComputedStyle(ground).top)
    dome = clamp(w * 0.065, 44, 110)
    const rowStart =
      parseFloat(getComputedStyle(ground).paddingTop) +
      $('.track').offsetTop +
      (w <= 760 ? 25 : 34)
    offset = Math.min(
      rowStart - down.offsetTop - down.offsetHeight - 8,
      span + rowStart - h + firstCard.offsetHeight * 0.245,
    )
    hands.forEach((hand, i) => {
      const ratio =
          ((i ? 1 : -1) * Math.min(w * 0.42, headSize * 0.64)) / (w * 0.8),
        height = dome / (1 - Math.sqrt(1 - 0.625 ** 2)),
        adj = Math.sqrt(1 - ratio ** 2)
      hand.style.setProperty('--drop', height * (1 - adj) + 'px')
      hand.style.rotate = Math.atan((height * ratio) / (w * 0.8 * adj)) + 'rad'
    })
    if (!busy) word.set(slides[index])
    scroll()
  }
  function scroll() {
    const y = scrollY
    night = distance ? clamp(y / distance) : 0
    const p = reduce ? 1 : clamp((y - distance) / span),
      fall = smooth(clamp(night / 0.72)),
      fade = clamp(1 - night * 1.6),
      flat = smooth(segment(p, 0.02, 0.64))
    active = y < scrollEnd
    nav.classList.toggle('night', night > 0.45 && p < 0.45)
    nav.classList.toggle('onSky', p < 0.45)
    if (!active && !first) return
    first = !active ? false : true
    stage.classList.toggle('rest', y > distance + span)
    ;[pill, down].forEach((e) => {
      e.style.opacity = clamp(1 - fall * 4)
      e.style.visibility = night > 0.32 ? 'hidden' : ''
    })
    sun.style.visibility = night > 0.68 ? 'hidden' : ''
    sun.style.transform = `translateY(${fall * 130}%)`
    title.style.opacity = clamp(1 - fall * 2.2)
    title.style.transform = `translateY(${fall * headSize * 0.75}px)`
    beams.style.opacity = fade
    beams.style.translate = `0 ${fall * headSize * 0.2}px`
    sparks.style.opacity = clamp(1 - night * 2.2)
    rings.forEach((r, i) => {
      r.style.opacity = fade
      r.style.transform = `translateY(${headSize * fall * (0.3 + 0.14 * i)}px)`
    })
    const j = Math.max(
        1,
        palette.findIndex((stop) => night <= stop[0]),
      ),
      a = palette[j - 1],
      b = palette[j],
      f = segment(night, a[0], b[0])
    dusk.style.opacity = clamp(night / 0.22)
    dusk.style.background = `linear-gradient(${tint(a[1], b[1], f)},${tint(a[2], b[2], f)} 52%,${tint(a[3], b[3], f)} ${span}px)`
    stars.forEach(
      (s, i) =>
        (s.style.opacity =
          clamp((night - 0.5 - ((i * 7) % 12) * 0.02) / 0.2) *
          (0.5 + (i % 4) * 0.15)),
    )
    wisps.forEach((c, i) => {
      c.style.color = tint('fffdf8', '454e7c', clamp(night * 1.15))
      c.style.transform = `translateY(${-night * (50 + i * 30)}px)`
    })
    const release = clamp(night / 0.16),
      lift =
        release < 0.3
          ? -0.6 * smooth(release / 0.3)
          : -0.6 + 2.4 * smooth((release - 0.3) / 0.7)
    for (const hand of hands) {
      hand.style.visibility =
        release === 1 || y > innerHeight * 0.45 ? 'hidden' : ''
      hand.style.clipPath = release
        ? `inset(-200% -10% ${50 * clamp(release / 0.3)}% -10%)`
        : ''
      for (const finger of hand.children)
        finger.style.transform = `translateY(${lift * 100}%)`
    }
    const dy = dome * (1 - flat)
    ground.style.clipPath =
      dy > 0.1
        ? `polygon(${make(33, (i) => {
            const x = i / 32
            return `${x * 100}% ${(dy * (1 - Math.sqrt(1 - ((x - 0.5) / 0.8) ** 2))) / (1 - Math.sqrt(1 - 0.625 ** 2))}px,`
          })}100% 100%,0% 100%)`
        : ''
    const reveal = segment(p, 0.12, 0.42)
    intro.style.opacity = reveal
    intro.style.translate = `0 ${(1 - smooth(reveal)) * 40}px`
    $('.track').style.translate = `0 ${-offset * (1 - flat)}px`
    ground.classList.toggle('blur', p < 0.3)
    row.inert = p < 0.24
    const travel = segment(y, distance + span * 0.45, scrollEnd)
    orb.style.transform = `translate(${62 - travel * 150}vw,${32 - 22 * travel - 22 * Math.sin(Math.PI * travel)}vh) rotate(${240 * travel}deg)`
    orb.hidden = reduce || travel === 0 || travel === 1
  }
  let last = performance.now(),
    running = false
  function tick(now) {
    const dt = clamp(now - last, 0, 100)
    last = now
    running = false
    if (night >= 0.74 || reduce || !active) return
    if (
      night < 0.08 &&
      !busy &&
      !pill.matches(':hover') &&
      !document.hidden &&
      !$('dialog[open]')
    ) {
      elapsed += dt
      if (elapsed >= 4500) next()
      if (now > nextTap) {
        grip()
        nextTap = now + 3000 + Math.random() * 3700
      }
    }
    paintEyes(now)
    running = true
    requestAnimationFrame(tick)
  }
  function wake() {
    if (!running) {
      running = true
      requestAnimationFrame(tick)
    }
  }
  addEventListener('scroll', function cancelEntry() {
    if (scrollY > 32) {
      for (const node of [
        sun,
        ground,
        title,
        beams,
        pill,
        down,
        nav,
        ...rings,
        ...wisps,
      ])
        node
          .getAnimations()
          .filter((a) => !a.animationName)
          .forEach((a) => a.cancel())
      removeEventListener('scroll', cancelEntry)
    }
  })
  measure()
  wake()
  document.fonts.ready.then(measure)
  new ResizeObserver(measure).observe(xp)
  addEventListener('resize', measure)
  addEventListener(
    'scroll',
    () => {
      scroll()
      wake()
    },
    { passive: true },
  )
  if (!reduce && scrollY < 40 && (!location.hash || location.hash === '#top')) {
    ani(
      ground,
      [{ transform: 'translateY(42svh)' }, { transform: 'none' }],
      1100,
    )
    ani(
      sun,
      [
        {
          translate: `-50% calc(-50% + ${headSize * 1.05 + innerHeight * 0.42}px)`,
        },
        { translate: '-50% -50%' },
      ],
      1700,
      380,
      'cubic-bezier(.3,1.25,.5,1)',
    )
    rings.forEach((el, i) =>
      ani(
        el,
        [
          { scale: '.45', opacity: 0 },
          { scale: '1', opacity: 1 },
        ],
        1400,
        1040 - i * 140,
      ),
    )
    ani(
      beams,
      [
        { scale: '.6', opacity: 0 },
        { scale: '1', opacity: 1 },
      ],
      2000,
      1050,
    )
    ani(
      title,
      [
        { translate: '-50% 42%', opacity: 0, filter: 'blur(12px)' },
        { translate: '-50% 0', opacity: 1, filter: 'blur(0)' },
      ],
      1400,
      1150,
    )
    wisps.forEach((el, i) =>
      ani(
        el,
        [
          { translate: (i === 1 ? '32' : '-32') + 'vw 0', opacity: 0 },
          { translate: '0 0', opacity: 1 },
        ],
        2200,
        650 + i * 220,
      ),
    )
    ani(
      sparks,
      [{ scale: '0' }, { scale: '1' }],
      900,
      1800,
      'cubic-bezier(.34,1.56,.64,1)',
    )
    for (const [el, delay] of [
      [pill, 1700],
      [nav, 1900],
      [down, 1550],
    ])
      ani(
        el,
        [
          { transform: 'translateY(-16px)', opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        950,
        delay,
      )
    $$('.grips i').forEach((el, i) =>
      ani(
        el,
        [
          { translate: '0 70%', scale: '.4', opacity: 0 },
          { translate: '0 0', scale: '1', opacity: 1 },
        ],
        700,
        1950 + (i % 4) * 70 + (i > 3 ? 160 : 0),
        'cubic-bezier(.34,1.56,.64,1)',
      ),
    )
  }
}
