import { sound } from './sound'
import type { Watch } from './watches'
import { ticks } from './mechanism'
const pad = (n: number) => String(n).padStart(2, '0')
export const reduced = matchMedia('(prefers-reduced-motion: reduce)')
export const dial = (content: string) =>
  `<svg class="dial" viewBox="-120 -120 240 240" aria-hidden="true"><circle r="114" fill="#212320" stroke="#a6a29b" stroke-width="4"/>${ticks(105)}${content}<circle r="4" fill="#dfc28d" stroke="#222"/></svg>`
const hand = (name: string, angle: number, len: number, width: number, red = false) =>
  `<path class="${name}" stroke="${red ? '#ff6b43' : '#fffdf6'}" stroke-width="${width}" transform="rotate(${angle})" d="M0 10V-${len}"/>`
const numbers = (n: number) =>
  Array.from(
    { length: 12 },
    (_, i) =>
      `<text fill="#faf8f0" text-anchor="middle" font-size="11" transform="rotate(${i * 30}) translate(0 -82) rotate(${-i * 30})" y="4">${i * n || n * 12}</text>`,
  ).join('')
export function rhythm(id: string) {
  return dial(
    numbers(1) +
      hand('hour', 305, 46, 5) +
      hand('minute', 60, 71, 4) +
      hand('beat', 0, 96, 1.8, true) +
      `<text y="34" text-anchor="middle" fill="white" font-size="9" letter-spacing="1">${id}</text>`,
  )
}
export function beat(root: Element, t: number, bps: number) {
  root
    .querySelector('.beat')!
    .setAttribute('transform', 'rotate(' + (bps ? Math.floor(t * bps) / bps : t) * 6 + ')')
}
const repeat = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join('')
const button = (key: string, label: string) =>
  `<button class="link" data-action="${key}">${label}</button>`
function moonDisc() {
  return `<svg class="dial" viewBox="-120 -120 240 240" aria-label="Two moons behind the dial">
 <circle r="114" fill="#474136"/><g class="disc"><circle r="103" fill="#172639" stroke="#cfa969" stroke-width="4"/>
 ${repeat(59, (i) => `<path transform="rotate(${(i * 360) / 59})" d="M-3 -103v-7h6v7" fill="#cfa969"/>`)}
 ${repeat(66, (i) => `<circle r="${i % 3 ? 0.6 : 1.2}" fill="#eee5c9" cy="${-14 - ((i * 23) % 81)}" transform="rotate(${i * 137.5})"/>`)}
 ${[-62, 62].map((y) => `<g transform="translate(0 ${y})"><circle r="29" fill="#edd59b"/><path d="M-12 -8a6 6 0 1 0 .1 0M8 6a3 3 0 1 0 .1 0M-5 10a4 4 0 1 0 .1 0" fill="#d4b574"/></g>`).join('')}
 </g><g class="cover"><path fill="#e1dbcd" stroke="#aa915f" fill-rule="evenodd" d="M0 -114a114 114 0 1 1 0 228a114 114 0 1 1 0 -228M-94 0A94 94 0 0 1 94 0A47 47 0 0 0 0 0A47 47 0 0 0 -94 0Z"/>
 <text y="56" text-anchor="middle" fill="#494137" font-size="10" letter-spacing="2">MOON PHASE</text></g>
 <circle r="6" fill="#ae8c50"/></svg>`
}
function instrument(id: string) {
  switch (id) {
    case 'moon':
      return moonDisc()
    case 'panda':
      return dial(
        [60, 65, 70, 75, 80, 90, 100, 110, 120, 135, 150, 180, 210, 240, 300, 500]
          .map(
            (k) =>
              `<g transform="rotate(${21600 / k})"><text y="-85" text-anchor="middle" font-size="8" fill="#f5cf97">${k}</text><path d="M0 -94v-6" stroke="#f5cf97"/></g>`,
          )
          .join('') +
          '<circle r="77" fill="#ece9dd"/>' +
          [-43, 43, 0]
            .map(
              (x) =>
                `<g transform="translate(${x} ${x ? 0 : 43})"><circle r="21" fill="#303030"/>${repeat(20, (i) => `<path transform="rotate(${i * 18})" d="M0 -19v${i % 5 ? 1.5 : 3}" stroke="white" stroke-width=".65"/>`)}<text y="-8" fill="white" font-size="5" text-anchor="middle">${x === 43 ? 24 : 60}</text>${x === 43 ? hand('half', 152.5, 15, 1) : ''}</g>`,
            )
            .join('') +
          hand('small', 0, 16, 1.5) +
          hand('minutes', 0, 15, 1.4) +
          '<path d="M0 0L-36 -25M0 0L55 -32" stroke="#61635e" stroke-width="4"/>' +
          hand('timer', 0, 99, 1.8, true),
      )
    case 'snow':
      return rhythm('SECONDS')
    case 'field':
      return dial(
        numbers(1) +
          repeat(
            12,
            (i) =>
              `<text transform="rotate(${i * 30}) translate(0 -58) rotate(${-i * 30})" y="3" text-anchor="middle" fill="#ebbd7f" font-size="9">${i ? i + 12 : 24}</text>`,
          ) +
          hand('local', 90, 76, 4, true) +
          hand('minute', 0, 73, 3),
      )
    case 'gmt':
      return dial(
        numbers(2) +
          hand('home', 150, 74, 2, true) +
          hand('local', 300, 50, 6) +
          hand('minute', 0, 74, 4),
      )
    default:
      return dial(
        '<g class="bezel"><circle r="91" stroke="#403f38" fill="none" stroke-width="27"/>' +
          numbers(5).replace('>60<', '>▲<') +
          ticks(104) +
          '</g>' +
          hand('short', 305, 44, 5) +
          hand('elapsed', 60, 77, 3, true),
      )
  }
}

export function experiment(w: Watch, root: HTMLElement) {
  const id = w.id,
    chrono = id === 'panda',
    glide = id === 'snow'
  const settings: Record<string, [string, number, number, number]> = {
    sub: ['Elapsed minutes', 0, 59, 15],
    moon: ['Days since new moon', 0, 59, 15],
    field: ['Hour of day', 0, 23, 15],
    gmt: ['Offset from home in hours', -12, 14, 6],
  }
  const [label, min, max, value] = settings[id] || []
  const extras: Record<string, string> = {
    sub: button('click', '↶ One click') + button('align', 'Align triangle'),
    moon: button('reveal', 'Lift the dial') + button('day', 'Next day →'),
    panda: button('reset', 'Reset') + button('sample', 'Try 30 seconds'),
    snow: '<select aria-label="Compare movement"><option value="0">Spring Drive</option><option value="1">Quartz</option><option value="8">Mechanical</option></select>',
  }
  root.innerHTML = `<div>${instrument(id)}</div><div><small>${w.maker} · ${w.name}</small><h3>${w.experiment}</h3><p>${w.prompt}</p><output></output>
 ${label ? `<input type="range" aria-label="${label}" min="${min}" max="${max}" value="${value}"/>` : ''}
 <div class="row">${chrono || glide ? '<button class="pill" id="go">Start</button>' : ''}${extras[id] || ''}</div><p class="feedback"></p></div>`
  const out = root.querySelector('output')!,
    feedback = root.querySelector<HTMLElement>('.feedback')!
  const action = (key: string) => root.querySelector<HTMLButtonElement>('[data-action=' + key + ']')!
  const rotate = (key: string, angle: number, offset = '') =>
    root.querySelector('.' + key)!.setAttribute('transform', offset + 'rotate(' + angle + ')')
  if (chrono || glide) {
    const go = root.querySelector<HTMLButtonElement>('#go')!
    let elapsed = 0,
      start = 0,
      playing = false,
      frame = 0,
      bps = 0
    const time = () => elapsed + (playing ? (performance.now() - start) / 1000 : 0)
    const draw = () => {
      const t = time()
      if (glide) {
        beat(root, t, bps)
        const message = bps
          ? bps + ' step' + (bps === 1 ? '' : 's') + ' per second'
          : 'Continuous motion'
        if (out.value !== message) out.value = message
      } else {
        const fifths = Math.floor(t * 5),
          seconds = fifths / 5
        rotate('timer', fifths * 1.2)
        rotate('minutes', Math.floor(seconds / 60) * 6, 'translate(0 43) ')
        rotate('small', Math.floor(Date.now() / 1000) * 6, 'translate(-43 0) ')
        const reading = pad(Math.floor(t / 60)) + ':' + pad(Math.floor(t % 60)) + '.' + (fifths % 5) * 2
        if (out.value !== reading) out.value = reading
        const result =
          playing || !t
            ? ''
            : seconds > 0 && seconds < 60
              ? (3600 / seconds).toFixed(1) +
                ' km/h · 3,600 ÷ ' +
                seconds +
                ' s' +
                (seconds < 7.2 ? ' · beyond the printed scale' : '')
              : 'Try a time between 7.2 and 60 seconds to read the ring.'
        if (feedback.textContent !== result) feedback.textContent = result
      }
      if (playing || (chrono && !reduced.matches)) frame = requestAnimationFrame(draw)
    }
    const refresh = () => {
      cancelAnimationFrame(frame)
      draw()
    }
    go.onclick = () => {
      elapsed = time()
      start = performance.now()
      playing = !playing
      go.textContent = playing ? (chrono ? 'Stop' : 'Pause') : 'Start'
      refresh()
    }
    if (glide) {
      const choose = root.querySelector('select')!
      choose.onchange = () => {
        bps = Number(choose.value)
        refresh()
      }
      if (!reduced.matches) go.click()
    } else {
      action('reset').id = 'reset'
      for (const [key, seconds] of [
        ['reset', 0],
        ['sample', 30],
      ] as const)
        action(key).onclick = () => {
          playing = false
          elapsed = seconds
          go.textContent = 'Start'
          refresh()
        }
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) refresh()
      else cancelAnimationFrame(frame)
    })
    observer.observe(root)
    refresh()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }
  const input = root.querySelector('input')!
  let clicks = 0
  function update() {
    const n = +input.value
    if (id === 'sub') {
      rotate('elapsed', 60 + n * 6)
      rotate('short', 305 + n * 0.5)
      rotate('bezel', 60 - clicks * 3)
      out.value = n + ' min · Bezel reads ' + ((n + clicks / 2) % 60) + ' min'
      feedback.textContent = clicks
        ? clicks +
          ' / 120 clicks · ' +
          (n + clicks / 2 >= 60
            ? 'The scale wraps after one hour. It cannot count full revolutions.'
            : 'A bump moves zero earlier, making the indicated interval longer.')
        : 'Drag the ring counterclockwise. One click shifts the reading by half a minute.'
    } else if (id === 'moon') {
      rotate('disc', -90 + (n * 360) / 59)
      out.value =
        'Day ' +
        n +
        ' · ' +
        [
          'New moon',
          'Waxing crescent',
          'First quarter',
          'Waxing gibbous',
          'Full moon',
          'Waning gibbous',
          'Last quarter',
          'Waning crescent',
        ][Math.round((n * 16) / 59) % 8]
    } else if (id === 'field') {
      rotate('local', n * 30)
      out.value = pad(n) + ':00 · ' + (n % 12 || 12) + (n < 12 ? ' am' : ' pm')
    } else {
      rotate('local', (10 + n) * 30)
      out.value =
        'Local ' +
        pad((34 + n) % 24) +
        ':00 · ' +
        (n >= 0 ? '+' : '') +
        n +
        ' h' +
        (n >= 14 ? ' · tomorrow' : n < -10 ? ' · yesterday' : '')
    }
    input.setAttribute('aria-valuetext', out.value)
  }
  if (id === 'moon') {
    const reveal = action('reveal')
    reveal.onclick = () => {
      const open = root.querySelector('.cover')!.classList.toggle('lifted')
      reveal.textContent = open ? 'Replace dial' : 'Lift the dial'
      reveal.setAttribute('aria-pressed', String(open))
    }
    action('day').onclick = () => {
      input.value = String((+input.value + 1) % 60)
      update()
    }
  }
  if (id === 'sub') {
    const face = root.querySelector('svg')!
    face.style.touchAction = 'none'
    face.style.cursor = 'grab'
    const angle = (e: PointerEvent) => {
      const box = face.getBoundingClientRect()
      return (
        (Math.atan2(e.clientY - box.y - box.height / 2, e.clientX - box.x - box.width / 2) * 180) /
        Math.PI
      )
    }
    let last = 0,
      remainder = 0
    face.onpointerdown = (e) => {
      last = angle(e)
      remainder = 0
      face.setPointerCapture(e.pointerId)
    }
    face.onpointermove = (e) => {
      if (!face.hasPointerCapture(e.pointerId)) return
      const a = angle(e)
      if (((last - a + 540) % 360) - 180 < -1) sound('block')
      remainder = Math.max(0, remainder + ((last - a + 540) % 360) - 180)
      last = a
      if (remainder >= 3) {
        sound('bezel')
        clicks = (clicks + Math.floor(remainder / 3)) % 120
        remainder %= 3
        update()
      }
    }
    action('click').onclick = () => {
      sound('bezel')
      clicks = (clicks + 1) % 120
      update()
    }
    action('align').onclick = () => {
      clicks = 0
      update()
    }
  }
  input.oninput = update
  update()
  return () => {}
}
// One second of the timing circuit. The count is slowed with the dial.
export function regulator(quartz: boolean) {
  return (
    '<div class="regulator"><div class="meter"><small>Quartz reference</small><small>32,768 Hz</small></div>' +
    '<svg viewBox="0 0 320 64" aria-hidden="true"><path d="M0 32H320" stroke="#72756e" stroke-dasharray="2 4"/>' +
    '<path d="M0 32' +
    Array.from({ length: 10 }, () => 'q8 -40 16 0t16 0').join('') +
    '" stroke="#bda878" stroke-width="1.2" fill="none"/>' +
    '<path data-cursor d="M0 0v64" stroke="#fd7853" stroke-width="2"/></svg>' +
    '<div class="meter"><small data-count></small><small>' +
    (quartz ? 'Motor pulse' : 'Continuous brake') +
    '</small></div></div>'
  )
}
