import {
  $,
  $$,
  photo,
  arrows,
  stamp,
  t,
  colors,
  clamp,
  mod,
  listenDrag,
  reduce,
  ani,
} from './shared.js'
import { groups, ideas, labels } from './data.js'
export const carousel = `<div class="pin"><div class="orb">${stamp(3)}</div><div class="question"><h2>${labels.ideas}</h2><p>${groups[0][1]}</p></div><div class="track"><div class="wheel" aria-label="${labels.ideas}" role="group"></div>${arrows('spin')}<div class="filters">${groups.map(([name], i) => `<button aria-pressed="${!i}" data-cat="${i}">${name}</button>`).join('')}</div></div></div><div class="hold"></div>`
export function gallery(open) {
  const wheel = $('.wheel'),
    panel = $('.ground'),
    filters = $$('.filters button'),
    extra = ['school', 'garden', 'supplies', 'friends', 'access', 'produce']
  let cards = [],
    x = 0,
    v = reduce ? 0 : 58,
    width = 0,
    length = 0,
    goal = null,
    drag = false,
    cat = 0,
    busy = false,
    visible = false,
    last = 0,
    frameId
  const controls = [$('.spin'), $('.filters')]
  if (!reduce) {
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target
          if (entry.isIntersecting) el.classList.add('risen')
          else if (entry.boundingClientRect.top > innerHeight)
            el.classList.remove('risen')
        }
      },
      { rootMargin: '0px 0px 24px 0px' },
    )
    controls.forEach((el) => reveal.observe(el))
  }
  const details = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries)
      target.parentElement.style.setProperty(
        '--detail-height',
        `${contentRect.height + 6}px`,
      )
  })
  function build() {
    details.disconnect()
    wheel.replaceChildren()
    cards = []
    x = 0
    goal = null
    v = reduce ? 0 : 58
    length = 0
    width = wheel.clientWidth
    const entries = ideas.filter((d) => !cat || cat === d.group)
    do {
      for (const [i, d] of entries.entries()) {
        const el = document.createElement('button')
        el.className = 'tile'
        el.style.setProperty('--tile', `var(--${colors[d.i % 5]})`)
        el.setAttribute('aria-label', d.title)
        el.innerHTML = `<span class="cut cut${d.i % 4}">${photo(d.pic, '', 'eager')}</span><span class="blurb"><strong>${d.title}</strong><span>${d.summary}</span></span><span class="read">${t('Read more', 'Selengkapnya')} <span>→</span></span>`
        el.onclick = () =>
          open(
            d.title,
            `<p>${d.body}</p><h3>${t('One thing to try', 'Coba lakukan ini')}</h3><p>${d.action}</p>`,
            d.pic,
          )
        add(el)
        if (i % 2 === 1 || entries.length < 3) {
          const pic = document.createElement('div')
          pic.className = 'snapshot frame' + (d.i % 3)
          pic.innerHTML = photo(extra[(d.i >> 1) % extra.length], '', 'eager')
          add(pic)
        }
      }
    } while (length < width * 2.2 + 500)
    function add(el) {
      wheel.append(el)
      const info = $('.blurb>span', el)
      if (info) details.observe(info)
      const w = el.offsetWidth
      cards.push({ el, w, at: length, pos: 0, vel: 0 })
      length += w + 22
    }
    paint(0)
  }
  function paint(dt) {
    if (!drag) {
      if (goal !== null) {
        v += ((goal - x) * 70 - v * 15) * dt
        x += v * dt
        if (Math.abs(goal - x) < 0.5 && Math.abs(v) < 6) {
          x = goal
          goal = null
          v = 0
        }
      } else {
        let speed =
          reduce || wheel.matches(':focus-within') || $('dialog[open]')
            ? 0
            : wheel.matches(':hover')
              ? 23
              : 58
        v += (speed - v) * Math.min(1, dt * 1.6)
        x += v * dt
      }
    }
    const radius = Math.max(width * 1.8, 1500)
    for (const item of cards) {
      const { el, w, at } = item
      const dx0 = mod(at + x + 550, length) - 550 + w / 2 - width / 2,
        k = 200 / (1 + (4 * Math.abs(dx0)) / width)
      item.vel += ((x - item.pos) * k - item.vel * 1.44 * Math.sqrt(k)) * dt
      item.pos += item.vel * dt
      if (reduce) item.pos = x
      const left = mod(at + item.pos + 550, length) - 550,
        dx = clamp(left + w / 2 - width / 2, -radius * 0.98, radius * 0.98),
        y = radius - Math.sqrt(radius ** 2 - dx ** 2),
        rot =
          (Math.asin(dx / radius) * 180) / Math.PI +
          clamp((x - item.pos) * 0.04, -8, 8)
      el.style.transform = `translate3d(${left}px,${y}px,0) rotate(${rot}deg)`
      el.tabIndex = left + w / 2 > 0 && left + w / 2 < width ? 0 : -1
    }
  }
  function tick(now) {
    paint(clamp((now - last) / 1000, 0, 0.033))
    last = now
    if (visible && !reduce) frameId = requestAnimationFrame(tick)
  }
  function step(dir) {
    goal = (goal ?? x) - dir * (cards[0].w + 22)
    if (reduce) {
      x = goal
      goal = null
      paint(0)
    }
  }
  $$('.spin button').forEach((b) => (b.onclick = () => step(+b.dataset.step)))
  wheel.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      step(e.key === 'ArrowRight' ? 1 : -1)
    }
  }
  listenDrag(
    wheel,
    (dx, _, speed) => {
      drag = true
      goal = null
      x += dx
      v = reduce ? 0 : clamp(speed, -2000, 2000)
      if (reduce) paint(0)
    },
    () => (drag = false),
  )
  const question = $('.question p')
  function wave(enter) {
    if (reduce) return
    const center = wheel.getBoundingClientRect().left + width / 2
    for (const { el } of cards) {
      const r = el.getBoundingClientRect()
      const distance = clamp(Math.abs(r.x + r.width / 2 - center) / (width / 2))
      // Add local motion after the wheel transform so scaling keeps each card centered.
      const timing = {
        duration: enter ? 510 : 220,
        delay: distance * (enter ? 110 : 50),
        easing: enter ? 'linear' : 'ease-in',
        fill: enter ? 'backwards' : 'both',
      }
      el.animate(enter ? [
        { transform: 'translateY(21%) scale(.86)', easing: 'cubic-bezier(.18,.72,.3,1)' },
        { transform: 'translateY(-3%) scale(1.015)', offset: .64, easing: 'ease-in-out' },
        { transform: 'none' },
      ] : [
        { transform: 'none' },
        { transform: 'translateY(16%) scale(.84)' },
      ], { ...timing, composite: 'add' })
      el.animate({ opacity: enter ? [0, 1] : [1, 0] }, {
        ...timing, duration: enter ? 230 : timing.duration,
      })
    }
  }
  filters.forEach((button, i) => {
    button.onclick = () => {
      const tilt = i % 2 ? 6 : -6
      ani(button, [
        { transform: 'none' },
        { transform: 'translateY(3px) scale(1.04,.9)', offset: .16 },
        { transform: `translateY(-10px) rotate(${tilt}deg)`, offset: .46 },
        { transform: 'translateY(2px) scale(1.02,.96)', offset: .75 },
        { transform: 'none' },
      ], 430, 0, 'linear')
      if (cat === i) return
      cat = i
      filters.forEach((el) => el.setAttribute('aria-pressed', el === button))
      panel.style.setProperty('--choice', `var(--${groups[i][2]})`)
      panel.style.setProperty('--wash', i
        ? 'color-mix(in oklch,var(--choice) 32%,var(--paper))'
        : 'var(--paper)')
      question.textContent = groups[i][1]
      ani(question, [
        { opacity: 0, translate: '0 12px' },
        { opacity: 1, translate: '0 0' },
      ], 360)
      if (reduce) return build()
      if (busy) return
      busy = true
      wheel.inert = true
      wave(false)
      setTimeout(() => {
        build()
        wave(true)
        wheel.inert = false
        busy = false
      }, 270)
    }
  })
  build()
  addEventListener('resize', build)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    cancelAnimationFrame(frameId)
    if (visible) frameId = requestAnimationFrame(tick)
  }).observe(wheel)
}