import { studio, el, repeat } from './studio'
import { spiral } from './mechanism'
import { pulse } from './sound'
const ring = '<circle r="87" fill="#262723" stroke="#d0ab67" stroke-width="5"/>'
const rim = (id: string) =>
  `<g id="${id}"><circle r="70" stroke="#ddb874" stroke-width="6" fill="none"/><path d="M-70 0H70M0 -70V70" stroke="#ddb874" stroke-width="3"/></g>`
const diagram = (body: string) => `<svg viewBox="-110 -110 220 220" aria-hidden="true">${body}</svg>`
const rotate = (id: string, n: number) => el(id).setAttribute('transform', 'rotate(' + n + ')')
function run(root: HTMLElement, fn: (t: number) => void) {
  let frame = 0,
    t = 0,
    last = 0
  const button = root.querySelector<HTMLButtonElement>('button.motion')!
  function draw(now: number) {
    if (last) t += Math.min(0.1, (now - last) / 1000)
    last = now
    fn(t)
    frame = requestAnimationFrame(draw)
  }
  button.onclick = () => {
    if (frame) {
      cancelAnimationFrame(frame)
      frame = last = 0
      button.textContent = 'Play'
    } else {
      button.textContent = 'Pause'
      frame = requestAnimationFrame(draw)
    }
  }
  fn(0)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) button.click()
  return () => cancelAnimationFrame(frame)
}
studio(
  'computing',
  'Mechanical computing',
  ['Perpetual calendar', 'Tourbillon', 'Automatic winding'],
  (i, root) => {
    if (!i) {
      const days = (m: number) =>
        [31, m === 37 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m % 12]
      const point = (n: number, r: number) =>
        [Math.sin((n * Math.PI) / 24) * r, -Math.cos((n * Math.PI) / 24) * r].join(',')
      const teeth = repeat(48, (n) => {
        const r = 89 - (31 - days(n)) * 7
        return (
          [point(n - 0.5, 89), point(n - 0.4, r), point(n + 0.4, r), point(n + 0.5, 89)].join(' ') + ' '
        )
      })
      root.innerHTML =
        diagram(
          `<g id="cam"><polygon points="${teeth}" fill="#d4af6f"/><circle r="58" fill="#262723"/>${repeat(4, (n) => `<circle cy="-37" r="14" fill="#49473f" transform="rotate(${90 * n})"/>`)}</g><path id="fingerCam" d="M-3 -127H3V-94L0 -89L-3 -94Z" fill="#e26745"/>`,
        ) +
        '<div><h3 id="month"></h3><input id="months" type="range" min="0" max="47" value="1" aria-label="Program month"/><button class="link" id="leap">Jump to leap February</button><p>A feeler reads 48 months. Deeper cuts tell the mechanism to skip extra dates. A four-year program assumes a leap day in 2100, so that February needs correction.</p></div>'
      const m = el<HTMLInputElement>('months')
      function show() {
        const j = +m.value
        rotate('cam', -7.5 * j)
        el('fingerCam').setAttribute('transform', 'translate(0 ' + (31 - days(j)) * 7 + ')')
        el('month').textContent =
          new Date(2025, j, 1).toLocaleDateString('en', { month: 'long', year: 'numeric' }) +
          ' · ' +
          days(j) +
          ' days'
      }
      m.oninput = show
      el('leap').onclick = () => {
        m.value = +m.value === 37 ? '1' : '37'
        el('leap').textContent = m.value === '37' ? 'Compare ordinary February' : 'Jump to leap February'
        show()
      }
      show()
      return
    }
    if (i === 1) {
      root.innerHTML =
        diagram(
          ring +
            '<g id="cage">' +
            rim('tourBalance') +
            '<path d="M-80 0H80" stroke="#ccc" stroke-width="8"/><circle cx="60" r="7" fill="#e55b38"/></g>',
        ) +
        '<div><h3 id="bias"></h3><select aria-label="Watch orientation" id="position"><option>Crown down</option><option>Crown up</option><option>12 up</option><option>6 up</option><option>Dial up</option><option>Dial down</option></select><div class="row"><button class="link" id="spin">Engage cage</button><button class="link motion" >Play</button></div><p>Breguet patented the tourbillon in 1801 for pocket watches. One turn per minute averages vertical biases in this example. Horizontal errors remain. Wrist motion already changes orientation.</p></div>'
      let on = false,
        angle = 0,
        last = 0
      const pos = el<HTMLSelectElement>('position')
      function update() {
        const j = pos.selectedIndex
        const bias =
          j >= 4
            ? j === 4
              ? 2
              : -1
            : 5 * Math.cos((([0, 180, 90, 270][j] + angle + 25) * Math.PI) / 180)
        el('bias').textContent =
          bias.toFixed(1) + ' s/d now' + (on ? ' · ' + (j < 4 ? '0' : bias) + ' average' : '')
        rotate('cage', angle)
      }
      el('spin').onclick = () => {
        on = !on
        angle = 0
        el('spin').textContent = on ? 'Stop cage' : 'Engage cage'
        update()
      }
      pos.onchange = update
      return run(root, (t) => {
        if (on) angle += (t - last) * 6
        last = t
        rotate('tourBalance', 150 * Math.sin(t * 4))
        update()
      })
    }
    root.innerHTML =
      diagram(
        ring +
          '<g id="rotor"><path d="M-75 0A75 75 0 0 0 75 0L0 -12Z" fill="#aaa99f"/></g><g id="pawls"><path stroke="#ed7754" stroke-width="5" fill="none" d="M-22 0L-32 -46L-22 -50M22 0L32 -56L22 -50"/></g><g transform="translate(0 -49)"><g id="ratchet"><circle r="22" fill="#d9ab56" stroke="#f1cd88" stroke-width="5" stroke-dasharray="4 2.91"/><path d="M0 0V-21" stroke="#222" stroke-width="3"/></g></g><circle r="8" fill="#e8dbbc"/>',
      ) +
      '<div><h3 id="charge">Wind either way.</h3><div class="row"><button class="pill" id="left">↶ Left</button><button class="pill" id="right">Right ↷</button></div><p>In this simplified Magic Lever, one claw pushes and the other pulls. Follow the black mark. The winding wheel always advances clockwise.</p></div>'
    let n = 0,
      r = 0
    for (const d of [-1, 1])
      el(d < 0 ? 'left' : 'right').onclick = () => {
        r += d * 95
        rotate('rotor', r)
        rotate('pawls', d * 7)
        rotate('ratchet', 18 * ++n)
        el('charge').textContent = n + ' teeth advanced'
      }
  },
)
studio('faults', 'Diagnose the movement', ['Racing', 'Uneven beat', 'Weak swing'], (i, root) => {
  root.innerHTML =
    '<div>' +
    diagram(
      ring +
        rim('faultBalance') +
        '<path id="coil" fill="none" stroke="#b5c4d6" stroke-width="1.6"/><circle r="5" fill="#bc3145"/>',
    ) +
    '<canvas width="600" height="112" aria-label="Simulated timing trace"></canvas></div><div><small>Practice case 0' +
    (i + 1) +
    '</small><h3 id="symptom"></h3><p>' +
    [
      'Two hairspring coils touch. A shorter active spring can make a watch run fast. Sweep the simulated demagnetizer across it.',
      'The intervals alternate long and short. Centre the simulated stud until the two rows meet. The sound exaggerates the gap.',
      'Friction at a dry bearing can steal energy. Which action would restore the swing?',
    ][i] +
    '</p>' +
    (i === 2
      ? '<button class="link" id="wrong">Wind again</button> <button class="link" id="service">Service pivot</button>'
      : `<label>${i ? 'Stud position' : 'Demagnetizer sweep'}<input id="repair" type="range" min="0" max="100" value="0"/></label>`) +
    '<p role="status" id="solution"></p><div class="row"><button class="motion link">Play</button>' +
    (i === 1 ? '<button id="limp" class="link">Hear rhythm</button>' : '') +
    '</div></div>'
  let fixed = false,
    error = 2.4,
    last = -1,
    ctx: AudioContext | undefined
  const g = root.querySelector('canvas')!.getContext('2d')!
  function update() {
    el('symptom').textContent = fixed
      ? 'Stable example'
      : i === 0
        ? '+180 s/d'
        : i === 1
          ? error.toFixed(1) + ' ms'
          : '175° amplitude'
    el('solution').textContent = fixed
      ? [
          'Coils separate. The full spring can breathe again.',
          'Equal intervals. The timing lines overlap.',
          'Cleaning and fresh lubricant reduce friction. Follow the maker’s service advice.',
        ][i] + ' These are examples, not a diagnosis.'
      : ''
    el('coil').setAttribute('d', spiral(10, 6, 58))
    if (!i && !fixed) el('coil').setAttribute('d', spiral(9, 6, 50) + ' M50 0A50 49 0 1 1 49 -6')
  }
  if (i === 2) {
    el('wrong').onclick = () =>
      (el('solution').textContent = 'More stored energy cannot replace the missing lubricant.')
    el('service').onclick = () => {
      fixed = true
      update()
      paint(0)
    }
  } else
    el<HTMLInputElement>('repair').oninput = (e) => {
      const v = +(e.target as HTMLInputElement).value
      error = Math.abs(v - 50) * 0.048
      fixed = i ? error < 0.05 : v === 100
      update()
      paint(0)
    }
  if (i === 1)
    el('limp').onclick = () => {
      if (ctx) {
        void ctx.close()
        ctx = undefined
        el('limp').textContent = 'Hear rhythm'
      } else {
        ctx = new AudioContext()
        const playing = ctx
        void ctx.resume().catch(() => {
          if (ctx === playing) el('limp').click()
        })
        el('limp').textContent = 'Mute'
        if (root.querySelector<HTMLButtonElement>('.motion')!.textContent === 'Play')
          root.querySelector<HTMLButtonElement>('.motion')!.click()
      }
    }
  function paint(t: number) {
    const b = Math.floor(t * 4)
    if (ctx && b !== last) pulse(ctx, b % 2 ? 2200 : 3000, ctx.currentTime + (b % 2 ? error * 0.045 : 0))
    last = b
    rotate('faultBalance', (i === 2 && !fixed ? 175 : 265) * Math.sin(t * Math.PI * 4))
    g.clearRect(0, 0, 600, 112)
    g.fillStyle = '#b94321'
    for (let j = 0; j < 100; j++) {
      const x = j * 6 - ((t * 24) % 12)
      g.fillRect(
        x,
        55 +
          (fixed
            ? 0
            : i === 1
              ? ((j % 2) - 0.5) * error * 17
              : i === 0
                ? 42 - x * 0.14 + 8 * Math.sin(j * 83)
                : 4 * Math.sin(j)),
        4,
        4,
      )
    }
  }
  update()
  const stop = run(root, paint)
  return () => {
    stop()
    void ctx?.close()
    ctx = undefined
  }
})
