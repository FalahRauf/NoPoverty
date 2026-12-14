import {
  $,
  $$,
  mod,
  clamp,
  mix,
  smooth,
  segment,
  reduce,
  t,
  ani,
  photo,
  arrows,
  listenDrag,
} from './shared.js'
import { film, letter } from './chapters.js'
import { stats, report } from './data.js'
import Matter from 'matter-js'
function slideshow(items, open, auto = false) {
  let index = 0,
    playing = auto && !reduce,
    clock
  open(items[0][1], `<p></p>`, items[0][0])
  const content = $('.content'),
    img = $('img', content),
    heading = $('h2', content),
    p = $('p', content)
  content.insertAdjacentHTML('beforeend', arrows('slide-controls'))
  const controls = $('.slide-controls')
  if (auto)
    controls.firstChild.after(
      Object.assign(document.createElement('button'), { className: 'play' }),
    )
  function change(d) {
    clearTimeout(clock)
    index = mod(index + d, items.length)
    const [pic, title, body] = items[index]
    img.src = globalThis.photos?.[pic] || '/photos/' + pic + '.webp'
    heading.textContent = title
    p.textContent = body || `${index + 1} / ${items.length}`
    ani(
      img,
      [
        { opacity: 0.6, scale: 1.07 },
        { opacity: 1, scale: 1 },
      ],
      500,
    )
    if (auto) {
      const btn = $('.play')
      btn.textContent = playing ? 'Ⅱ' : '▷'
      btn.setAttribute(
        'aria-label',
        playing ? t('Pause', 'Jeda') : t('Play', 'Putar'),
      )
      if (playing) clock = setTimeout(() => change(1), 4200)
    }
  }
  controls.onclick = (e) => {
    const btn = e.target.closest('button')
    if (!btn) return
    playing = btn.matches('.play') ? !playing : false
    change(+(btn.dataset.step || 0))
  }
  listenDrag(
    img,
    () => {},
    (dx) => change(dx < 0 ? 1 : -1),
  )
  img.style.touchAction = 'pan-y'
  change(0)
  $('dialog').addEventListener('close', () => clearTimeout(clock), {
    once: true,
  })
}
function makeLetter() {
  const desk = $('.desk'),
    paper = $('.paper'),
    paras = $$('p', paper),
    scene = $('.envelope'),
    title = letter[0].length,
    total = letter.join('').length
  let auto = null,
    started = null,
    previous = -1,
    raf = 0
  function draw() {
    raf = 0
    const h = desk.clientHeight,
      top = scene.getBoundingClientRect().top,
      now = performance.now()
    let pos = clamp((h * 0.35 - top) / (scene.offsetHeight - h * 0.65))
    if (top > h * 0.95) {
      auto = null
      started = null
    }
    if (pos >= 0.26 && !auto) auto = { at: now, p: pos }
    if (auto)
      pos = Math.max(pos, mix(auto.p, 1, smooth(clamp((now - auto.at) / 2600))))
    if (reduce || top < -h * 0.72) pos = 1
    const ease = (a, b) => 1 - (1 - segment(pos, a, b)) ** 3,
      flap = ease(0, 0.22),
      lift = ease(0.22, 0.45),
      out = ease(0.45, 0.75)
    desk.classList.toggle('open', flap > 0.5)
    for (const [k, val] of Object.entries({ flap, lift, exit: out }))
      desk.style.setProperty('--' + k, val)
    paper.style.transform = `translateY(${(out - 1) * 26}svh) scale(${0.65 + 0.35 * out})`
    paper.inert = out < 0.95
    paper.style.visibility = out ? 'visible' : 'hidden'
    if (pos >= 0.9 && !started) started = now
    const chars =
      reduce || top < -h * 0.72
        ? total
        : started
          ? Math.min(total, title + Math.floor((now - started) * 0.12))
          : Math.round(segment(pos, 0.75, 0.9) * title)
    if (chars !== previous) {
      let rem = chars
      paras.forEach((p, i) => {
        let n = clamp(rem, 0, letter[i].length)
        p.textContent = letter[i].slice(0, n)
        p.classList.toggle('writing', rem >= 0 && n < letter[i].length)
        const hidden = document.createElement('span')
        hidden.textContent = letter[i].slice(n)
        p.append(hidden)
        rem -= letter[i].length
      })
      previous = chars
      $('a', paper).style.opacity = chars === total ? 1 : 0
    }
    if (!reduce && auto && chars < total && top < h && top > -h)
      raf = requestAnimationFrame(draw)
  }
  return () => {
    if (!raf) draw()
  }
}
function shelf() {
  const box = $('.shelf'),
    items = $$('b', box),
    { Bodies, Engine, Composite } = Matter
  let engine, bodies, id
  function run() {
    cancelAnimationFrame(id)
    const w = box.clientWidth,
      h = box.clientHeight
    engine = Engine.create({ enableSleeping: true })
    bodies = items.map((el, i) =>
      Bodies.rectangle(
        (((i % 3) + 0.5) * w) / 3,
        -Math.floor(i / 3) * 95 - 40,
        el.offsetWidth,
        el.offsetHeight,
        {
          angle: 0.17 * Math.sin(i * 4),
          restitution: 0.27,
          chamfer: { radius: 12 },
        },
      ),
    )
    const floor = (...a) => Bodies.rectangle(...a, { isStatic: true })
    Composite.add(engine.world, [
      ...bodies,
      floor(w / 2, h + 30, w, 60),
      floor(-25, 0, 50, 1700),
      floor(w + 25, 0, 50, 1700),
    ])
    let frames = 0
    function draw() {
      Engine.update(engine, 1000 / 60)
      bodies.forEach(({ position, angle }, i) => {
        items[i].style.transform =
          `translate(-50%,50%) translate(${position.x}px,${position.y - h}px) rotate(${angle + Math.PI * Math.round(-angle / Math.PI)}rad)`
      })
      if (++frames < 300) id = requestAnimationFrame(draw)
    }
    if (reduce) {
      for (let i = 0; i < 230; i++) Engine.update(engine, 1000 / 60)
      frames = 300
    }
    draw()
  }
  new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) run()
      else cancelAnimationFrame(id)
    },
    { threshold: 0.18 },
  ).observe(box)
  addEventListener('resize', () => {
    if (engine) run()
  })
}
export function chapters(open, idea) {
  const reel = $('.reel'),
    frames = $$('figure', reel)
  let index = 0
  function show(n) {
    index = mod(index + n, frames.length)
    frames.forEach((el, i) => {
      const d = mod(i - index + 2, frames.length) - 2
      el.style.transform = `translateX(${d * 93}%) scale(${d ? 0.76 : 1}) rotate(${d * 6}deg)`
      el.style.filter = d ? 'blur(8px)' : 'none'
      el.style.opacity = d === 0 ? 1 : d === -1 ? 0.4 : 0
    })
  }
  show(0)
  listenDrag(
    reel,
    () => {},
    (dx) => show(dx < 0 ? 1 : -1),
  )
  $$('.reel-nav button').forEach(
    (el) => (el.onclick = () => show(+el.dataset.step)),
  )
  $('.feature').onclick = () => {
    if (!$('.film').inert) slideshow(film, open, true)
  }
  $('.album').onclick = () =>
    slideshow(
      ['welcome', 'friends', 'learning', 'school', 'class', 'desk'].map(
        (s, i) => [
          s,
          t(
            [
              'Morning smiles',
              'Friends',
              'Learning together',
              'On the way',
              'In class',
              'Ready to write',
            ][i],
            [
              'Senyum pagi',
              'Teman',
              'Belajar bersama',
              'Dalam perjalanan',
              'Di kelas',
              'Siap menulis',
            ][i],
          ),
        ],
      ),
      open,
    )
  $$('[data-stat]').forEach(
    (el) =>
      (el.onclick = () => {
        const [n, label, p] = stats[el.dataset.stat]
        open(
          n + ' ' + label,
          `<p>${p}</p><a href="${report}">UN SDG Report 2025 ↗</a>`,
          undefined,
          Number(el.dataset.stat),
        )
      }),
  )
  $$('[data-idea]').forEach((el) => (el.onclick = () => idea(+el.dataset.idea)))
  shelf()
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const el = e.target
          observer.unobserve(el)
          ani(
            el,
            [
              { opacity: 0, translate: '0 60px', filter: 'blur(12px)' },
              { opacity: 1, translate: '0 0', filter: 'blur(0)' },
            ],
            920,
          )
        }
      }),
    { threshold: 0.08 },
  )
  if (!reduce)
    $$(
      '.side h2,.chapter:not(#care) .prose p,.side>span,.numbers button',
    ).forEach((el) => observer.observe(el))
  const rail = $('.rail'),
    links = $$('a', rail),
    sections = links.map((a) => $(a.hash)),
    figures = $$('.spread figure'),
    computer = $('.computer'),
    pin = $('.laptop-pin'),
    copy = $('#care .prose'),
    lastParagraph = $$('#care .prose p').at(-1),
    board = $('.board'),
    planes = $$('.plane[data-speed]'),
    focus = $('.focus-plane'),
    feature = $('.feature'),
    filmButton = $('.film'),
    zoom = $('.zoom'),
    slide = $('.report-slide'),
    stack = $('.print-stack'),
    viewport = $('.report-window'),
    reportCopy = $('.report-copy'),
    prints = $$('.stat-print'),
    counters = prints.map((card) => $('b', card)),
    letterTick = makeLetter(),
    story = $('.story')
  function update() {
    const h = innerHeight,
      r = story.getBoundingClientRect(),
      active = r.top < h * 0.6 && r.bottom > h * 0.4
    rail.hidden = !active
    if (r.top > h * 1.2 || r.bottom < 0) return
    let current = sections.findLastIndex(
      (s) => s.getBoundingClientRect().top <= h * 0.52,
    )
    links.forEach((a, i) => a.classList.toggle('active', i === current))
    letterTick()
    const frame = zoom.getBoundingClientRect()
    if (frame.top <= h + 100 && frame.bottom >= -100) {
      const travel = segment(-frame.top, 0, frame.height - board.offsetHeight)
      const q = reduce ? 1 : smooth(segment(travel, 0, 0.35))
      const fold = reduce ? 0 : smooth(segment(travel, 0.41, 0.55))
      const cardWidth = prints[0]?.offsetWidth || 0
      const dx = stack ? stack.offsetLeft + stack.offsetWidth / 2 - board.clientWidth / 2 : 0
      const dy = stack ? stack.offsetTop + stack.offsetHeight / 2 - board.offsetHeight / 2 : 0
      const fit = Math.min(
        ((innerWidth < 700 ? 0.93 : 0.88) * board.clientWidth) /
          feature.offsetWidth,
        (board.offsetHeight - 2 * Math.max(76, h * 0.1)) / feature.offsetHeight,
      )
      const magnification = mix(
          mix(1, Math.min(4, fit), q),
          cardWidth / feature.offsetWidth,
          fold,
        ),
        reveal = segment(q, 0.5, 0.7)
      for (const plane of planes) {
        plane.style.transform = `scale(${mix(1, Number(plane.dataset.speed), q)})`
        plane.style.opacity = 1 - segment(q, 0.7, 0.97)
      }
      focus.style.transform = `translate(${fold * dx}px,${fold * (dy - cardWidth * 0.1)}px) rotate(${-8 * fold}deg) scale(${magnification})`
      feature.style.setProperty('--fold', fold)
      feature.style.setProperty('--show', reveal)
      feature.style.setProperty('--scale', magnification)
      feature.classList.toggle('playing', q > 0.52 && !reduce)
      filmButton.inert = reveal < 0.4 || fold > 0.15
      if (!reduce) {
        const show = smooth(segment(travel, 0.48, 0.57))
        slide.style.opacity = show
        slide.style.visibility = show ? 'visible' : 'hidden'
        slide.inert = show < 0.8
        const overflow = Math.max(0, reportCopy.offsetHeight - viewport.clientHeight)
        const reading = smooth(segment(travel, 0.63, 0.94))
        reportCopy.style.transform = `translateY(${-overflow * reading}px)`
        $('.source', reportCopy).inert = overflow > 0 && reading < 0.99
        const step = (travel - 0.54) / 0.11
        const activeCard = Math.floor(step + 0.32) - 1
        prints.forEach((card, i) => {
          const enter = clamp((step - i) / 0.82)
          const land = 1 - (1 - enter) ** 3
          const depth = clamp(step - i - 1, 0, 3)
          const tilt = [4, -5, 2, -2][i]
          const y = (1 - land) * h - depth * cardWidth * 0.048
          card.style.transform = `translateY(${y}px) rotate(${mix(tilt * 3, tilt, land)}deg) scale(${1 - depth * 0.035})`
          card.style.visibility = enter ? 'visible' : 'hidden'
          card.inert = i !== activeCard
          const [value] = stats[i]
          const number = parseFloat(value) * smooth(segment(enter, 0.15, 0.94))
          const digits = number.toFixed(value.includes('.') ? 1 : 0)
          const text = digits.replace('.', t('.', ',')) + (value.endsWith('%') ? '%' : '')
          if (counters[i].textContent !== text) counters[i].textContent = text
        })
      }
    }
    const bounds = copy.getBoundingClientRect()
    if (bounds.top < h + 140 && bounds.bottom > 0) {
      const start = Math.min(h * 0.48, h * 0.79 - pin.offsetHeight)
      const opening = reduce
        ? 1
        : smooth(segment(start - bounds.top, 0, Math.max(h * 0.21, start)))
      copy.style.setProperty('--intro', opening)
      const closing = smooth(
        segment(
          lastParagraph.getBoundingClientRect().bottom -
            pin.getBoundingClientRect().bottom,
          -0.105 * h,
          0.08 * h,
        ),
      )
      const amount = reduce ? 1 : Math.min(opening, closing)
      const angle = 88 * (1 - amount),
        shut = 1 - segment(amount, 0.03, 0.33)
      computer.style.setProperty('--lid', `${-angle}deg`)
      computer.style.setProperty('--shut', shut)
      computer.style.setProperty('--reveal', segment(amount, 0.27, 0.65))
      computer.style.setProperty('--depth', mix(0.9, 1, amount))
      computer.style.setProperty('--open', amount)
      computer.classList.toggle('awake', amount > 0.78)
    }
    if (reduce) return
    figures.forEach((f, i) => {
      const y = f.getBoundingClientRect().top
      if (y > h * 1.4 || y < -h) return
      const p = smooth(clamp((h - y) / (h * 0.64)))
      f.style.translate = `${(1 - p) * (i % 2 ? 65 : -65)}vw 0`
      f.style.opacity = clamp(p * 3)
    })
  }
  update()
  document.fonts.ready.then(update)
  addEventListener('scroll', update, { passive: true })
  addEventListener('resize', update)
}