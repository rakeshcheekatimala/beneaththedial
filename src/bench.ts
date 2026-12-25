import { stages } from './knowledge'
const slider = document.querySelector<HTMLInputElement>('#adjust')!
const trace = document.querySelector<HTMLCanvasElement>('#result canvas')!.getContext('2d')!
const feedback = document.querySelector<HTMLElement>('#feedback')!
const rateText = document.querySelector<HTMLElement>('#daily')!
const save = document.querySelector<HTMLButtonElement>('#fit')!
const sign = (n: number) => (n > 0 ? '+' : '') + n + ' s/d'
const weights = document.querySelectorAll<SVGElement>('.weights circle')
export const rate = () => 22 + Number(slider.value)
export const daily = () => sign(rate())
const error = document.querySelector<HTMLInputElement>('#error')!
const swing = document.querySelector<HTMLInputElement>('#amplitude')!
export const amplitude = () => +swing.value
let currentTime = 0
error.oninput = swing.oninput = () => {
  document.querySelector('#swing')!.textContent = amplitude() + '°'
  document.querySelector('#gap')!.textContent = (+error.value).toFixed(1) + ' ms'
  graph(currentTime)
}

// Compare a simulated oscillator to a perfect 19,800 vph reference.
// Each point is a beat. Offsets magnify cumulative time gain and alternating beat error.
export function graph(t: number) {
  currentTime = t
  const period = 1 / 5.5,
    beatError = +error.value / 1000
  const actualPeriod = period / (1 + rate() / 86400)
  trace.clearRect(0, 0, 640, 110)
  trace.fillStyle = '#b83c1c'
  const shift = (t / period) % 2
  for (let i = 0; i < 110; i++) {
    const offset = i - 54 - shift
    const timeOffset = offset * (period - actualPeriod) + (((i % 2) - 0.5) * beatError) / 2
    trace.fillRect(320 + offset * 6, 54 - timeOffset * 11600, 4, 3)
  }
}
export function adjust(value: number) {
  slider.value = String(value)
  const qualified = Math.abs(rate()) <= 2
  rateText.textContent = daily()
  weights.forEach((el, i) => el.setAttribute('cx', String((i ? 1 : -1) * (29 - rate() * 0.31))))
  feedback.textContent = qualified
    ? 'Within the ±2 s/d goal. Your record is ready.'
    : rate() > 0
      ? 'Running fast. Move the weights out to increase inertia.'
      : 'Running slow. Move the weights in to reduce inertia.'
  save.disabled = !qualified
  graph(currentTime)
  try {
    localStorage.setItem('watchcraft.trim', slider.value)
  } catch {}
}
slider.oninput = () => adjust(+slider.value)
document.querySelector<HTMLButtonElement>('#minus')!.onclick = () => adjust(+slider.value - 1)
document.querySelector<HTMLButtonElement>('#plus')!.onclick = () => adjust(+slider.value + 1)

export function placement(root: HTMLElement, layers: HTMLElement[], fit: () => void) {
  const handle = document.createElement('button'),
    socket = document.createElement('span')
  handle.className = 'grip'
  socket.className = 'socket'
  handle.setAttribute('aria-label', 'Move part to target')
  handle.textContent = '✥'
  root.append(socket, handle)
  const centres = [
    [245, 230],
    [293, 125],
    [178, 151],
    [204, 298],
    [297, 326],
    [245, 230],
    [245, 230],
  ]
  let stage = 0,
    x = 0,
    y = 0,
    lastX = 0,
    lastY = 0
  function place() {
    const [cx, cy] = centres[stage]
    handle.style.left = ((cx + x) / 520) * 100 + '%'
    handle.style.top = ((cy + y) / 460) * 100 + '%'
    socket.style.left = (cx / 520) * 100 + '%'
    socket.style.top = (cy / 460) * 100 + '%'
    handle.classList.toggle('aligned', Math.hypot(x, y) <= 23)
    layers[stage].style.transform = 'translate(' + x + 'px,' + y + 'px)'
  }
  handle.onpointerdown = (e) => {
    handle.setPointerCapture(e.pointerId)
    lastX = e.clientX
    lastY = e.clientY
    layers[stage].style.transition = 'none'
  }
  handle.onpointermove = (e) => {
    if (!handle.hasPointerCapture(e.pointerId)) return
    const k = 520 / root.clientWidth
    x = Math.max(-80, Math.min(80, x + (e.clientX - lastX) * k))
    y = Math.max(-80, Math.min(80, y + (e.clientY - lastY) * k))
    lastX = e.clientX
    lastY = e.clientY
    place()
  }
  handle.onlostpointercapture = () => {
    if (stage > 6) return
    layers[stage].style.transition = ''
    if (Math.hypot(x, y) <= 23) fit()
  }
  handle.onkeydown = (e) => {
    if (['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      fit()
      return
    }
    if (!e.key.startsWith('Arrow')) return
    e.preventDefault()
    e.stopPropagation()
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 10 : -10
    if (/Right|Left/.test(e.key)) x = Math.max(-80, Math.min(80, x + step))
    else y = Math.max(-80, Math.min(80, y + step))
    place()
    if (Math.hypot(x, y) <= 12) fit()
  }
  return (n: number, explode: boolean) => {
    stage = n
    layers.forEach((l) => {
      l.style.transform = ''
      l.style.transition = ''
    })
    handle.hidden = socket.hidden = explode || stage === 7
    if (!handle.hidden) {
      x = stage % 2 ? 50 : -50
      y = -50
      place()
    }
  }
}

export function stack(layers: HTMLElement[]) {
  const caption = document.querySelector<HTMLElement>('#inspect')!
  let max = 0
  function inspect(i: number) {
    if (caption.hidden || i > max) return
    layers.forEach((layer, j) => layer.classList.toggle('picked', j === i))
    caption.textContent = stages[i][0] + ' · ' + stages[i][2]
  }
  layers.forEach((layer, i) => {
    // Extrude each drawing in its own local coordinates, leaving a live top surface.
    const ns = 'http://www.w3.org/2000/svg'
    const top = document.createElementNS(ns, 'g')
    top.id = 'surface' + i
    while (layer.firstChild) top.appendChild(layer.firstChild)
    for (const d of [8, 5, 2]) {
      const edge = document.createElementNS(ns, 'use')
      edge.setAttribute('href', '#' + top.id)
      edge.setAttribute('transform', 'translate(' + d + ' ' + d + ')')
      edge.setAttribute('class', 'depth')
      layer.append(edge)
    }
    layer.append(top)
    layer.onmouseenter = () => inspect(i)
    layer.onclick = () => inspect(i)
    layer.onfocus = () => inspect(i)
    layer.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        inspect(i)
      }
    }
  })
  return (n: number, open: boolean) => {
    max = Math.min(n, 6)
    caption.hidden = !open
    layers[0].parentElement!.setAttribute('role', open ? 'group' : 'img')
    layers.forEach((layer, i) => {
      layer.classList.remove('picked')
      if (open && i <= max) layer.setAttribute('aria-label', stages[i][0])
      else layer.removeAttribute('aria-label')
      layer.setAttribute('tabindex', open && i <= max ? '0' : '-1')
      layer.setAttribute('role', open && i <= max ? 'button' : 'presentation')
    })
    if (open) inspect(max)
  }
}
