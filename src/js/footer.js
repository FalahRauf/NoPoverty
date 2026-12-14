import Matter from 'matter-js'
import {
  $,
  $$,
  colors,
  eyes,
  stamp,
  t,
  mark,
  clamp,
  reduce,
  arrow,
} from './shared.js'
import { labels } from './data.js'
export const foot = `<footer><div class="base"><div class="boxlid"><h2>${t('Who could you ask today?', 'Siapa yang bisa kamu tanya hari ini?')}</h2><p>${t('Start with a conversation. Ask a school, library or neighbourhood kitchen what they need this week.', 'Mulai dengan obrolan. Tanyakan ke sekolah, perpustakaan, atau dapur warga apa yang mereka butuhkan minggu ini.')}</p><div class="packing" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<b style="color:var(--${colors[i % 5]});--turn:${i * 37}deg">${stamp(i % 5)}${eyes}</b>`).join('')}</div></div><div class="toys">${Array.from({ length: 21 }, (_, i) => `<button style="color:var(--${colors[i % 5]});--d:${7 + (i % 4) * 1.8}" aria-label="${t('Bounce shape', 'Pantulkan bentuk')} ${i + 1}">${stamp(i % 5)}${eyes}</button>`).join('')}</div><div class="footlinks"><button data-info="source">${labels.sources}</button><button data-info="privacy">${labels.policy}</button><a href="#top">${labels.start} ${arrow(-90)}</a></div><div class="wordmark">${mark}</div></div></footer>`
export function physics() {
  const zone = $('footer'),
    base = $('.base'),
    toys = $$('.toys button'),
    logo = $('.wordmark'),
    links = $('.footlinks'),
    { Engine, Bodies, Body, Composite } = Matter
  const lid = $('.boxlid')
  let frame,
    world,
    balls,
    drag = null,
    last = 0,
    live = false,
    spent = 0,
    progress = 0
  function reset() {
    const w = base.clientWidth,
      h = base.clientHeight,
      floor = links.offsetTop - 8
    world = Engine.create({ enableSleeping: true })
    world.gravity.y = 0.77
    const wall = (...args) => Bodies.rectangle(...args, { isStatic: true })
    balls = toys.map((el, i) => {
      const r = el.offsetWidth * 0.45
      return Bodies.circle(
        (((i % 7) + 0.5) * w) / 7,
        progress > 0.8
          ? -r - Math.floor(i / 7) * h * 0.32 - (i % 3) * 32
          : Math.max(-r, h * 0.36 - r - Math.floor(i / 7) * h * 0.26),
        r,
        {
          restitution: 0.59,
          friction: 0.52,
          frictionAir: 0.008,
          angle: i * 0.43,
        },
      )
    })
    Composite.add(world.world, [
      wall(w / 2, floor + 40, w, 80),
      wall(-30, h / 2, 60, h * 5),
      wall(w + 30, h / 2, 60, h * 5),
      ...balls,
    ])
    drag = null
    spent = 0
    if (reduce) for (let i = 0; i < 350; i++) Engine.update(world, 1000 / 60)
  }
  function step(time) {
    frame = 0
    const dt = clamp(time - last, 0, 34)
    last = time
    spent += dt
    if (!reduce) {
      Engine.update(world, 1000 / 60)
      if (dt > 24) Engine.update(world, 1000 / 60)
    }
    balls.forEach(({ position, angle }, i) => {
      toys[i].style.transform =
        `translate(-50%,-50%) translate(${position.x}px,${position.y}px) rotate(${angle}rad)`
    })
    if (live && !reduce && (spent < 12500 || drag))
      frame = requestAnimationFrame(step)
  }
  function wake() {
    spent = 0
    if (!frame) frame = requestAnimationFrame(step)
  }
  toys.forEach((el, i) => {
    el.onpointerdown = (e) => {
      if (reduce || !balls) return
      el.setPointerCapture(e.pointerId)
      drag = { i, x: e.clientX, y: e.clientY, vx: 0, vy: 0 }
      Body.setStatic(balls[i], true)
      wake()
    }
    el.onpointermove = (e) => {
      if (drag?.i !== i) return
      const r = base.getBoundingClientRect(),
        s = el.offsetWidth / 2
      drag.vx = clamp(e.clientX - drag.x, -19, 19)
      drag.vy = clamp(e.clientY - drag.y, -22, 15)
      drag.x = e.clientX
      drag.y = e.clientY
      Body.setPosition(balls[i], {
        x: clamp(drag.x - r.x, s, r.width - s),
        y: clamp(drag.y - r.y, s, links.offsetTop - s - 10),
      })
    }
    el.onlostpointercapture = () => {
      if (drag?.i !== i) return
      Body.setStatic(balls[i], false)
      Body.setVelocity(balls[i], { x: drag.vx, y: drag.vy || -16 })
      drag = null
      wake()
    }
    el.onclick = (e) => {
      if (!reduce && !e.detail && balls) {
        Body.setVelocity(balls[i], { x: 2, y: -15 })
        wake()
      }
    }
    if (reduce) el.disabled = true
  })
  function update() {
    const r = zone.getBoundingClientRect(),
      p = reduce ? 1 : clamp(-r.top / Math.max(1, r.height - base.clientHeight))
    progress = p
    const q = clamp((p - 0.03) / 0.74)
    lid.style.transform = `translateY(${-q * 145}%) rotate(${q * 17}deg)`
    lid.style.visibility = q >= 1 ? 'hidden' : ''
    logo.style.translate = `0 ${(1 - p) * 83}%`
    links.style.opacity = clamp((p - 0.55) / 0.3)
    links.inert = p < 0.65
    if (p > 0.35 && r.top < innerHeight) {
      if (!live) {
        live = true
        reset()
        wake()
      }
    } else if (live) {
      live = false
      cancelAnimationFrame(frame)
      frame = 0
    }
    base.classList.toggle('live', live)
  }
  update()
  addEventListener('scroll', update, { passive: true })
  addEventListener('resize', () => {
    if (live) {
      reset()
      wake()
    }
    update()
  })
}
