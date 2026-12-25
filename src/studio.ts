import './studio.css'
export const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
export const repeat = (n: number, f: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => f(i)).join('')
export function studio(
  id: string,
  title: string,
  tabs: string[],
  draw: (i: number, root: HTMLElement) => void | (() => void),
) {
  const host = el(id)
  host.innerHTML = `<details class="studio"><summary>${title}</summary><div class="tabs">${tabs.map((t) => '<button>' + t + '</button>').join('')}</div><div class="specimen"></div></details>`
  const details = host.querySelector('details')!,
    buttons = host.querySelectorAll('button'),
    root = host.querySelector<HTMLElement>('.specimen')!
  let selected = 0,
    dispose: void | (() => void)
  function show(i: number) {
    dispose?.()
    selected = i
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
    dispose = draw(i, root)
  }
  buttons.forEach((b, i) => (b.onclick = () => show(i)))
  details.ontoggle = () => {
    if (details.open) show(selected)
    else {
      dispose?.()
      dispose = undefined
      root.replaceChildren()
    }
  }
}
let index = 0
export function night(i: number) {
  index = i
  const lit = ![2, 4].includes(i),
    active = el('collection').classList.contains('night')
  el('lumeNote').textContent = active
    ? lit
      ? 'Illustrated lume · ' +
        ['blue dive markers', 'green plots and hands', '', 'blue GMT markers', '', 'field triangles'][i]
      : 'No luminous markers on this dial'
    : ''
  const [x, y, r] = [
    [46.7, 50, 17],
    [47, 47, 20],
    [50, 50, 20],
    [46, 50, 17],
    [50, 50, 20],
    [48, 47, 16],
  ][i]
  const color = i === 1 || i === 5 ? '#9cfbb9' : '#73e5ff'
  el('glow').innerHTML = !lit
    ? ''
    : `<svg viewBox="0 0 100 100"><g transform="translate(${x} ${y}) scale(${r / 20})" fill="${color}" stroke="${color}" stroke-width=".13">
 ${repeat(12, (j) => (i === 1 && j % 3 === 0 && j !== 0 ? '' : `<g transform="rotate(${30 * j})">${!j || i === 5 ? '<path d="M-1.6 -21H1.6L0 -18Z"/>' : j % 3 === 0 || i === 1 ? '<rect x="-.6" y="-21" width="1.2" height="3"/>' : '<circle cy="-20" r="1.35"/>'}</g>`))}
 <path stroke-width="1.35" fill="none" d="M-10 -6L0 0L14 -7"/>
 ${i === 0 ? '<circle cy="-32" r=".9"/>' : ''}</g></svg>`
}
el('night').onclick = () => {
  const on = el('collection').classList.toggle('night')
  el('night').textContent = on ? '☀ Lights on' : '☾ Lights out'
  el('night').setAttribute('aria-pressed', String(on))
  night(index)
}
studio('finish', 'Light on metal', ['Hands', 'Movement plates'], (i, root) => {
  const plate = (fine: boolean) =>
    `<g transform="translate(${fine ? 162 : 0} 0)"><rect x="5" y="8" width="145" height="180" rx="9" fill="url(#metal)"/>${
      fine
        ? `
 ${repeat(45, (n) => `<circle cx="${19 + (n % 9) * 14}" cy="${115 + Math.floor(n / 9) * 15}" r="10" fill="url(#metal)" stroke="#ddd" stroke-width=".4"/>`)}
 <path d="M8 12H147V80Q69 78 8 140Z" stroke="url(#facet)" stroke-width="6" fill="url(#stripes)"/>
 <circle cx="114" cy="42" r="13" fill="#204373" stroke="silver" stroke-width="3"/><path stroke="#99adce" stroke-width="2" d="M106 49l16 -14"/>`
        : ''
    }</g>`
  root.innerHTML = `<svg viewBox="0 0 320 208" aria-label="Two metal surfaces under one lamp"><defs>
 ${['metal', 'facet'].map((k, n) => `<linearGradient id="${k}" x2="${n ? 0 : 1}" y2="${n ? 1 : 0}"><stop stop-color="#676867"/><stop id="shine${n}" offset=".5" stop-color="white"/><stop offset="1" stop-color="#474746"/></linearGradient>`).join('')}
 <pattern id="stripes" width="22" height="150" patternUnits="userSpaceOnUse"><rect width="22" height="150" fill="url(#metal)"/></pattern></defs>
 ${i ? plate(false) + plate(true) : repeat(2, (n) => `<g transform="translate(${80 + 160 * n} 102) rotate(25)"><path d="M0 -98L22 58L0 99L-22 58Z" fill="url(#metal)"/>${n ? '<path id="plane" d="M0 -98L22 58L0 99Z"/>' : ''}<circle cy="58" r="8" fill="#252622"/></g>`)}</svg>
 <div><h3>${i ? 'From raw to finished' : 'Flat or faceted?'}</h3><p>${i ? 'Compare the plain plate with Geneva stripes, overlapping circles of perlage, a polished bevel called anglage and a blued screw.' : 'Drag the lamp across both hands. The flat surface reflects as one. The ridge on a Dauphine hand lets one facet go dark while the other catches light.'}</p><label>Lamp angle<input type="range" min="0" max="100" value="35"/></label></div>`
  const input = root.querySelector('input')!,
    svg = root.querySelector('svg')!
  const move = () => {
    const x = +input.value / 100
    el('shine0').setAttribute('offset', String(x))
    el('shine1').setAttribute('offset', String(1 - x))
    if (!i) el('plane').setAttribute('fill', `hsl(45 5% ${8 + 88 * x}%)`)
  }
  input.oninput = move
  move()
  svg.style.touchAction = 'pan-y'
  svg.onpointerdown = (e) => {
    svg.setPointerCapture(e.pointerId)
    drag(e)
  }
  function drag(e: PointerEvent) {
    if (svg.hasPointerCapture(e.pointerId)) {
      input.value = String((100 * (e.clientX - svg.getBoundingClientRect().left)) / svg.clientWidth)
      move()
    }
  }
  svg.onpointermove = drag
})
