import Matter from 'matter-js'
import {
  $,
  $$,
  eyes,
  stamp,
  t,
  clamp,
  reduce,
  arrow,
  smooth,
  segment,
  mix,
} from './shared.js'
import { labels } from './data.js'
const cast = [
  ['yellow', 2],
  ['red', 3],
  ['mint', 0],
  ['orange', 4],
  ['blue', 1],
  ['red', 4],
  ['yellow', 5],
  ['mint', 3],
]
const letters = Array.from('NO POVERTY', (letter) =>
  letter === ' ' ? '<i></i>' : `<b>${letter}</b>`,
).join('')
export const foot = `<footer><div class="base"><div class="wordmark" aria-label="No Poverty"><div aria-hidden="true">${letters}</div></div><div class="boxlid"><h2>${t('A world without poverty starts with us.', 'Dunia tanpa kemiskinan dimulai dari kita.')}</h2></div><div class="toys">${cast.map(([c, s], i) => `<button style="color:var(--${c})" aria-label="${t('Bounce shape', 'Pantulkan bentuk')} ${i + 1}">${stamp(s)}${eyes}</button>`).join('')}</div><div class="footlinks"><button data-info="source">${labels.sources}</button><button data-info="privacy">${labels.policy}</button><a href="#top">${labels.start} ${arrow(-90)}</a></div></div></footer>`
export function physics() {
  const zone = $('footer'),
    base = $('.base'),
    lid = $('.boxlid'),
    toys = $$('.toys button'),
    logo = $('.wordmark'),
    chars = $$('.wordmark b'),
    links = $('.footlinks'),
    { Engine, Bodies, Body, Composite, Sleeping } = Matter
  let w,
    h,
    size,
    world,
    beds,
    free,
    drag = null,
    raf = 0,
    prev = 0,
    accumulator = 0,
    raw = 0,
    progress = 0,
    rewind = null,
    start = null,
    visible = false,
    activeUntil = 0,
    drift = 0
  function reset() {
    world = Engine.create({ enableSleeping: true, positionIterations: 10 })
    world.gravity.y = 0.38
    const wall = (...args) =>
      Bodies.rectangle(...args, { isStatic: true, friction: 0.62 })
    beds = chars.map((el) =>
      wall(0, 0, el.offsetWidth * 0.92, el.offsetHeight * 0.8),
    )
    free = new Array(cast.length).fill(null)
    const logoH = logo.offsetHeight || Math.min(w * 0.145, h * 0.28)
    Composite.add(world.world, [
      wall(w / 2, h + 50, w, 100),
      wall(-35, 0, 70, h * 5),
      wall(w + 35, 0, 70, h * 5),
      ...beds,
      wall(w / 2, h - logoH * 0.55 + 36, w, 72),
    ])
    drag = null
    drift = 0
    rewind = null
    accumulator = 0
    progress = 0
    start = null
    toys.forEach((el) => {
      el.disabled = true
      el.style.pointerEvents = 'none'
    })
  }
  function measure() {
    w = base.clientWidth
    h = base.clientHeight
    size = Math.min(w * 0.115, h * 0.187)
    base.style.setProperty('--diameter', size + 'px')
    delete base.dataset.still
    reset()
    read()
  }
  function wake() {
    if (!raf && visible) raf = requestAnimationFrame(draw)
  }
  function read() {
    const r = zone.getBoundingClientRect()
    visible = r.top < innerHeight + 50 && r.bottom > 0
    const last = raw
    raw = reduce ? 1 : segment(-r.top, 0, Math.max(1, r.height - h))
    if (start && raw <= 0.03) {
      reset()
    } else if (!start && raw > 0.1) {
      start = { time: performance.now(), from: raw }
    } else if (start && raw < last && !drag) {
      if (!rewind) {
        rewind = {
          from: last,
          progress,
          poses: free.map((b) => b && ({ ...b.position, angle: b.angle })),
        }
      }
      rewind.until = performance.now() + 145
    } else if (rewind && raw > last) {
      resume(performance.now())
    }
    wake()
  }
  function resume(now) {
    rewind = null
    start = { time: now, from: progress }
    activeUntil = now + 7000
  }
  function release(i, x, y, r, angle) {
    const body = Bodies.circle(clamp(x, r + 1, w - r - 1), y, r, {
      angle,
      restitution: 0.54,
      friction: 0.42,
      frictionAir: 0.016,
      density: 0.001,
    })
    const spread = clamp(w / 1440, 0.42, 1.15)
    Body.setVelocity(body, {
      x: reduce ? 0 : (-1.6 - i * 2.25) * spread,
      y: reduce ? 0 : -1.4 - i * 0.22,
    })
    Body.setAngularVelocity(body, reduce ? 0 : -0.04)
    Composite.add(world.world, body)
    free[i] = body
    activeUntil = performance.now() + 14000
    toys[i].disabled = reduce
    toys[i].style.pointerEvents = reduce ? 'none' : 'auto'
  }
  function draw(now) {
    raf = 0
    if (!visible) return
    const dt = clamp(now - prev, 0, 65)
    prev = now
    if (rewind && now >= rewind.until) resume(now)
    const back = rewind ? 1 - segment(raw, 0.03, rewind.from) : 0
    const automatic = start
      ? mix(start.from, 1, smooth(clamp((now - start.time) / 6500)))
      : 0
    const target = rewind ? rewind.progress * (1 - back) : start ? Math.max(raw, automatic) : 0
    progress = reduce ? 1 : rewind ? target : mix(progress, target, 1 - Math.exp(-dt / 180))
    if (Math.abs(progress - target) < 0.0003) progress = target
    const lift = smooth(segment(progress, 0.04, 0.36)),
      tip = smooth(segment(progress, 0.2, 0.74)),
      out = smooth(segment(progress, 0.8, 1)),
      scale = 1 - 0.14 * lift,
      theta = ((24 * tip + 8 * out) * Math.PI) / 180
    const endX = w * scale,
      endY = h * (0.94 - 0.58 * lift - 0.95 * out),
      cs = Math.cos(theta),
      sn = Math.sin(theta)
    lid.style.transform = `translate(${endX}px,${endY}px) rotate(${theta}rad) scale(${scale}) translate(-100%,-100%)`
    lid.style.visibility = out === 1 ? 'hidden' : 'visible'
    const done = out > 0.78
    base.classList.toggle('live', done)
    links.inert = !done
    links.style.opacity = segment(out, 0.78, 1)
    if (done && !reduce) drift += dt * 0.000095
    const room = Math.max(0, logo.offsetWidth - w),
      left =
        room > 0
          ? -room * (0.5 + 0.47 * Math.sin(drift))
          : (w - logo.offsetWidth) / 2,
      top = h - logo.offsetHeight * (0.34 + 0.66 * lift)
    logo.style.transform = `translate(${left}px,${top}px)`
    for (const [i, b] of beds.entries()) {
      const el = chars[i]
      Body.setPosition(
        b,
        {
          x: left + el.offsetLeft + el.offsetWidth * 0.5,
          y: top + el.offsetHeight * 0.53,
        },
        true,
      )
    }
    const radius = size * scale * 0.475,
      run = progress < 0.24 ? 0 : segment(progress, 0.24, 0.82) ** 1.25
    for (let i = 0; i < toys.length; i++) {
      if (free[i]) continue
      // Each head rolls to the same lip, then keeps its screen position as Matter takes over.
      const fromEdge = (7.5 - i) / 8,
        travel = Math.min(run, fromEdge),
        along = scale * w * (travel - fromEdge),
        angle = theta + (travel * w * scale) / radius
      const x = endX + along * cs + sn * radius,
        y = endY + along * sn - cs * radius
      if (!rewind && run >= fromEdge) {
        const direct = reduce || (now - start.time < 500 && start.from > 0.85)
        release(
          i,
          direct ? (w * (i + 0.5)) / 8 : x,
          direct ? h * 0.24 : y,
          radius,
          angle,
        )
        continue
      }
      toys[i].style.transform =
        `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${angle}rad) scale(${scale})`
    }
    if (reduce && progress === 1 && !base.dataset.still) {
      for (let i = 0; i < 240; i++) Engine.update(world, 1000 / 60)
      base.dataset.still = 'true'
    }
    if (!reduce && !rewind && free.some(Boolean)) {
      accumulator += dt
      while (accumulator >= 1000 / 60) {
        Engine.update(world, 1000 / 60)
        accumulator -= 1000 / 60
      }
    }
    free.forEach((body, i) => {
      if (!body) return
      if (rewind) {
        const pose = rewind.poses[i]
        const homeX = w * (i + 0.5) / toys.length
        const homeY = h * 0.94 - size * 0.475
        // The arc lifts the toys above the wordmark before they settle on the lid.
        const rise = segment(back, 0, 0.75)
        const raisedY = pose.y - Math.min(h * 0.53, Math.max(0, pose.y - size)) * rise
        const settle = smooth(segment(back, 0.75, 1))
        Sleeping.set(body, false)
        Body.setVelocity(body, { x: 0, y: 0 })
        Body.setAngularVelocity(body, 0)
        Body.setPosition(body, {
          x: mix(pose.x, homeX, smooth(back)),
          y: mix(raisedY, homeY, settle),
        })
        Body.setAngle(body, pose.angle - Math.atan2(Math.sin(pose.angle), Math.cos(pose.angle)) * back)
      }
      const { x, y } = body.position
      toys[i].style.transform =
        `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${body.angle}rad) scale(${rewind ? mix(0.86, 1, smooth(segment(back, 0.75, 1))) : 0.86})`
    })
    if (
      !reduce &&
      (rewind ||
        progress !== target ||
        (start && automatic < 1) ||
        now < activeUntil ||
        drag ||
        done)
    )
      wake()
  }
  toys.forEach((el, i) => {
    el.onpointerdown = (e) => {
      const b = free[i]
      if (!b || drag || rewind) return
      el.setPointerCapture(e.pointerId)
      drag = { i, x: e.clientX, y: e.clientY, vx: 0, vy: 0 }
      Sleeping.set(b, false)
      Body.setStatic(b, true)
      wake()
    }
    el.onpointermove = (e) => {
      if (drag?.i !== i) return
      const r = base.getBoundingClientRect(),
        pad = size * 0.44
      drag.vx = clamp(e.clientX - drag.x, -17, 17)
      drag.vy = clamp(e.clientY - drag.y, -21, 14)
      drag.x = e.clientX
      drag.y = e.clientY
      Body.setPosition(free[i], {
        x: clamp(drag.x - r.left, pad, w - pad),
        y: clamp(drag.y - r.top, pad, h - pad),
      })
    }
    el.onlostpointercapture = () => {
      if (drag?.i !== i) return
      Body.setStatic(free[i], false)
      Body.setVelocity(free[i], { x: drag.vx, y: drag.vy || -15 })
      drag = null
      activeUntil = performance.now() + 7000
      wake()
    }
    el.onclick = (e) => {
      if (!e.detail && free[i]) {
        Sleeping.set(free[i], false)
        Body.setVelocity(free[i], { x: 2, y: -15 })
        wake()
      }
    }
  })
  measure()
  document.fonts.ready.then(measure)
  addEventListener('scroll', read, { passive: true })
  addEventListener('resize', measure)
}