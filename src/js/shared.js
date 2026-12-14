export const $ = (sel, root = document) => root.querySelector(sel)
export const $$ = (sel, root = document) =>
  Array.from(root.querySelectorAll(sel))
export const clamp = (x, min = 0, max = 1) => Math.max(min, Math.min(x, max))
export const mix = (a, b, t) => a + (b - a) * t
export const smooth = (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2)
export const segment = (x, a, b) => clamp((x - a) / (b - a))
export const mod = (n, d) => ((n % d) + d) % d
export const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
export const colors = ['yellow', 'red', 'mint', 'blue', 'orange']
export function pref(k, value) {
  try {
    if (value == null) return localStorage.getItem('np:' + k)
    localStorage.setItem('np:' + k, value)
  } catch {
    return null
  }
}
export const id =
  (new URLSearchParams(location.search).get('lang') || pref('lang')) === 'id'
export const t = (en, indo) => (id ? indo : en)
export const photo = (file, alt = '', load = 'lazy') =>
  `<img src="${globalThis.photos?.[file] || '/photos/' + file + '.webp'}" loading="${load}" draggable="false" alt="${alt}">`
export const arrow = (dir = 0) =>
  `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style="rotate:${dir}deg"><path d="M4 12h16m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"/></svg>`
export const arrows = (key = '') =>
  `<div class="arrows ${key}"><button data-step="-1" aria-label="${t('Previous', 'Sebelumnya')}">${arrow(180)}</button><button data-step="1" aria-label="${t('Next', 'Berikutnya')}">${arrow()}</button></div>`
export const eyes =
  '<span class="eyes" aria-hidden="true"><i></i><i></i></span>'
export function arc(label, key) {
  return `<svg viewBox="0 0 1000 300" class="arc" aria-hidden="true"><defs><path id="${key}" d="M-300 405 A2200 2200 0 0 1 1300 405"/></defs><text><textPath text-anchor="middle" startOffset="50%" href="#${key}">${label}</textPath></text></svg>`
}
export function shape(type = 0) {
  const count = 144,
    coords = []
  for (let i = 0; i < count; i++) {
    const a = (i * Math.PI * 2) / count,
      x = Math.cos(a),
      y = Math.sin(a)
    const r = [
      1,
      0.9 + 0.105 * Math.cos(9 * a),
      0.82 + 0.17 * Math.cos(12 * a),
      0.87 + 0.14 * Math.cos(6 * a),
      0.82 - 0.18 * Math.cos(4 * a),
      0.89 / (x ** 6 + y ** 6) ** (1 / 6),
    ][type]
    coords.push(r * 100 * x, r * 100 * y)
  }
  return coords
}
export const pathOf = (points) =>
  'M' + points.map((n) => n.toFixed(2)).join(' ') + 'Z'
export const stamp = (i = 0) =>
  `<svg viewBox="-102 -102 204 204" class="stamp" aria-hidden="true"><path fill="currentColor" d="${pathOf(shape(i))}"/></svg>`
export const mark = `<span class="logotype" aria-hidden="true">N<span class="o">${eyes}</span> POVERTY</span>`
export const ani = (
  el,
  frames,
  duration,
  delay = 0,
  easing = 'cubic-bezier(.16,1,.3,1)',
) =>
  !reduce && el.animate(frames, { duration, delay, easing, fill: 'backwards' })
export function listenDrag(el, move, finish) {
  let start,
    last,
    moved = false
  el.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return
    start = last = e
    moved = false
  })
  el.addEventListener('pointermove', (e) => {
    if (!start || e.pointerId !== start.pointerId) return
    const dx = e.clientX - start.clientX
    if (!moved) {
      if (Math.abs(dx) < 6) return
      moved = true
      el.setPointerCapture(e.pointerId)
      el.classList.add('drag')
    }
    move(
      e.clientX - last.clientX,
      dx,
      ((e.clientX - last.clientX) / Math.max(e.timeStamp - last.timeStamp, 8)) *
        1000,
    )
    last = e
  })
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture'])
    el.addEventListener(ev, (e) => {
      if (!start || start.pointerId !== e.pointerId) return
      const dx = last.clientX - start.clientX
      start = null
      el.classList.remove('drag')
      if (moved) finish(dx)
    })
  el.addEventListener(
    'click',
    (e) => {
      if (moved && e.detail) {
        e.preventDefault()
        e.stopImmediatePropagation()
        moved = false
      }
    },
    true,
  )
}
