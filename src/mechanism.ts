// Front projections for teaching. Wheel spacing and train ratios are illustrative.
const turn = Math.PI * 2
const repeat = (count: number, draw: (i: number) => string) =>
  Array.from({ length: count }, (_, i) => draw(i)).join('')
const point = (r: number, a: number) =>
  [r * Math.cos(a), r * Math.sin(a)].map((n) => n.toFixed(2)).join(',')
const group = (x: number, y: number, body: string, attrs = '') =>
  `<g transform="translate(${x} ${y})" ${attrs}>${body}</g>`
const ring = (r: number, fill: string, stroke = '#30291f', w = 1) =>
  `<circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const radial = (n: number, body: string) =>
  repeat(n, (i) => `<g transform="rotate(${(i * 360) / n})">${body}</g>`)
export const ticks = (r: number, n = 60) =>
  repeat(
    n,
    (i) =>
      `<path d="M0 -${r}v${i % 5 ? 4 : 10}" stroke="currentColor" stroke-width="${i % 5 ? 1 : 2.5}" transform="rotate(${(i * 360) / n})"/>`,
  )
export function spiral(turns: number, inner: number, outer: number) {
  return (
    'M' + repeat(192, (i) => ' ' + point(inner + ((outer - inner) * i) / 191, (i * turns * turn) / 191))
  )
}
function teeth(r: number, n: number) {
  const edge = repeat(
    n,
    (i) =>
      [
        [-0.5, -3],
        [-0.28, -3],
        [-0.12, 2.5],
        [0.12, 2.5],
        [0.28, -3],
      ]
        .map(([a, b]) => point(r + b, ((i + a) * turn) / n))
        .join(' ') + ' ',
  )
  return 'M' + edge + 'Z'
}
function paint(id: string) {
  const gradient = (name: string, colors: string) =>
    `<linearGradient id="${id + name}" x2="1" y2=".72">${colors
      .split(' ')
      .map((color, i, list) => `<stop offset="${i / (list.length - 1)}" stop-color="#${color}"/>`)
      .join('')}</linearGradient>`
  return (
    '<defs>' +
    gradient('steel', '55575b f2f2ed 909092 fafaf6 888889 555659') +
    gradient('brass', '91642c f8d589 b8833f fce4a2 af7733') +
    gradient('plate', '17191a 545451 282a2b 383939 191b1c') +
    gradient('dial', 'e5d8bf fffef7 cec6b3 f8f6eb') +
    '</defs>'
  )
}
export function movement(id: string) {
  const metal = 'url(#' + id + 'steel)',
    gold = 'url(#' + id + 'brass)',
    plate = 'url(#' + id + 'plate)'
  const jewel = ring(10, metal) + ring(7, gold) + ring(5, '#8e1832', '#ffe4bd', 0.5) + ring(2, '#ed9399')
  const screw =
    ring(8, '#121313') +
    ring(6.5, metal) +
    '<path d="M-6 0H6" stroke="#2a2927" stroke-width="2" transform="rotate(-38)"/>'
  const wheel = (x: number, y: number, r: number, n: number, name: string, body = '', color = gold) => {
    const cut = teeth(r, n)
    return group(
      x,
      y,
      `<g data-wheel="${name}"><path d="${cut}" transform="translate(0 3)" fill="#090a0b" opacity=".7"/>
  <path d="${cut} M-${r - 10} 0 a${r - 10} ${r - 10} 0 1 0 ${(r - 10) * 2} 0a${r - 10} ${r - 10} 0 1 0 -${(r - 10) * 2} 0Z" fill-rule="evenodd" fill="${color}" stroke="#513d22" stroke-width=".65"/>
  ${ring(r - 6, 'none', '#fff4cb', 0.7)}${body || radial(5, `<path d="M-5 0L-2.8 -${r - 10}h5.6L5 0Z" fill="${color}"/>`)}</g>${jewel}`,
    )
  }
  const foundation = group(
    245,
    230,
    ring(210, metal) +
      ring(203, plate) +
      ring(198, 'none', '#e4dfcf', 0.7) +
      ring(187, 'none', '#111', 2) +
      radial(6, group(0, -184, screw)) +
      '<path d="M-160 27Q-174 135 -56 142L-39 89Q-42 46 -130 20Z M136 -84Q189 -6 146 68L98 55Q60 -30 97 -73Z" fill="' +
      metal +
      '" stroke="#161616" stroke-width="2"/>' +
      group(-117, 99, screw) +
      group(137, 39, screw) +
      '<text text-anchor="middle" font-size="9" letter-spacing="2" y="-1" fill="#ddd1bb">1570</text>',
  )
  const winding =
    `<rect x="320" y="224" width="165" height="12" fill="${metal}"/>` +
    group(
      472,
      230,
      `<rect x="-11" y="-32" width="35" height="64" rx="7" fill="${metal}" stroke="#231f1b"/><g data-crown>${repeat(11, (i) => `<path d="M-9 ${i * 5 - 26}h31" stroke="#302e29" stroke-width="2"/>`)}</g>`,
    ) +
    wheel(336, 230, 44, 40, 'wind', '', metal)
  const spring =
    wheel(
      293,
      125,
      69,
      68,
      'barrel',
      ring(58, '#211f1b', '#e8cf91') +
        `<path data-spring d="${spiral(8, 7, 54)}" stroke="${gold}" fill="none" stroke-width="3.4"/>`,
    ) + winding
  const train =
    wheel(178, 151, 49, 48, 'centre') +
    wheel(110, 188, 28, 28, 'third') +
    wheel(104, 246, 31, 30, 'fourth') +
    wheel(154, 282, 30, 30, 'escape')
  const fork = group(
    204,
    298,
    `<g data-wheel="lever"><path d="M-23 -19L-15 -3L0 0L18 6L32 3 M-26 8L-15 -3 M18 6L28 18" stroke="${metal}" stroke-width="6" fill="none"/><path d="M-27 -22l8 4M-30 8h9" stroke="#cf3655" stroke-width="6"/></g>${jewel}`,
  )
  const balance = group(
    297,
    326,
    `<g data-wheel="balance">${ring(75, 'none', gold, 7)}${radial(4, '<path d="M-2.5 0L-2 -74H2L2.5 0" fill="' + gold + '"/>')}${radial(16, group(0, -71, ring(2.7, metal)))}</g><path d="${spiral(10, 6, 61)}" data-hair fill="none" stroke="#a6bacb" stroke-width="1.45"/>${jewel}`,
  )
  const bridge = group(
    297,
    326,
    `<path d="M-9 -14Q-30 10 0 16L86 20L118 -26L80 -31Z" fill="${metal}" stroke="#191819"/>${jewel}` +
      group(90, -6, screw),
  )
  const auto =
    wheel(224, 191, 24, 24, 'reverseA', '', '#ac2e40') +
    wheel(264, 165, 24, 24, 'reverseB', '', '#ac2e40') +
    group(
      245,
      230,
      `<g data-wheel="rotor"><path d="M-177 54A185 185 0 0 0 177 54L11 -16Q0 -24 -11 -16Z" fill="${metal}" stroke="#232322"/>${ring(30, gold) + ring(22, metal) + screw}<path d="M-138 66Q0 231 138 66" stroke="#77746c" fill="none" stroke-width="2"/><text text-anchor="middle" y="104" font-size="13" letter-spacing="4">PERPETUAL</text></g>`,
    )
  const face = group(
    245,
    230,
    ring(217, metal) +
      ring(210, metal) +
      ring(198, plate) +
      ring(193, 'url(#' + id + 'dial)') +
      ticks(183) +
      radial(12, `<rect x="-5" y="-170" width="10" height="30" fill="${metal}" stroke="#423e31"/>`) +
      '<rect x="114" y="-15" width="50" height="30" fill="#fffcf3" stroke="#786e60"/><g text-anchor="middle" fill="#34342f" font-size="20" font-family="Georgia"><text x="139" y="7">15</text><text y="-87" letter-spacing="2">ROLEX</text><text y="-68" font-size="10">OYSTER PERPETUAL DATE</text><text y="101" font-size="10" letter-spacing="2">SWISS</text></g>' +
      [305, 60]
        .map(
          (angle, i) =>
            `<path d="M-6 15L-4 -${i ? 160 : 101}H4L6 15Z" stroke="#151612" fill="${metal}" transform="rotate(${angle})"/>`,
        )
        .join('') +
      '<path data-wheel="seconds" d="M0 35V-175" stroke="#29251f" stroke-width="2"/>' +
      ring(7, metal),
  )
  const layers = [foundation, spring, train, fork, balance + bridge]
  if (id === 'work') layers.push(auto, face)
  return `<svg class="engine" viewBox="0 0 520 460" role="img" aria-label="Illustrated mechanical movement">${paint(id)}${layers.map((l, i) => '<g data-layer="' + i + '">' + l + '</g>').join('')}</svg>`
}
export function drive(root: HTMLElement) {
  const wheels = Array.from(root.querySelectorAll('[data-wheel]')).map(
    (el) => [el.getAttribute('data-wheel')!, el] as const,
  )
  const hair = root.querySelector<SVGElement>('[data-hair]')!
  const spring = root.querySelector<SVGElement>('[data-spring]')!
  const crown = root.querySelector('[data-crown]')!
  let prev = -1
  return (t: number, wind: number, reserve: number, bps = 5.5, amplitude = 205) => {
    const beats = t * bps,
      step = Math.floor(beats),
      phase = Math.sin(beats * Math.PI)
    const angles: Record<string, number> = {
      wind: -wind * 270,
      barrel: (step * 180) / 68,
      centre: (-step * 180) / 48,
      third: (step * 180) / 28,
      fourth: -step * 6,
      escape: step * 6,
      reverseA: wind * 250,
      reverseB: -wind * 250,
      lever: 8 * Math.tanh(phase * 8),
      balance: phase * amplitude,
      rotor: wind * 150,
      seconds: (step * 6) / bps,
    }
    for (const [name, el] of wheels) el.setAttribute('transform', 'rotate(' + angles[name] + ')')
    crown.setAttribute('transform', 'translate(0 ' + ((wind * 50) % 5) + ')')
    hair.setAttribute('transform', 'scale(' + (1 + 0.07 * phase) + ')')
    if (Math.abs(reserve - prev) > 0.01) {
      spring.setAttribute('d', spiral(6 + reserve * 4, 6, 54))
      prev = reserve
    }
  }
}
