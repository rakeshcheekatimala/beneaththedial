import { spiral } from './mechanism'
const stages = [
  ['Lock', 'A ruby pallet holds a tooth. The balance swings freely.'],
  ['Unlock', 'The returning roller jewel tips the fork and lifts the locking face.'],
  [
    'Impulse',
    'The tooth slides across the ruby, pushing the fork and giving energy back to the balance.',
  ],
  ['Drop', 'The wheel moves freely for a moment. The other stone catches the next tooth.'],
]
const repeat = (n: number, step: number, body: string) =>
  Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * step})">${body}</g>`).join('')
export function loupe(root: HTMLElement, jump: (phase: number) => void) {
  const hub =
    '<circle r="14" fill="url(#silver)" stroke="#222"/><circle r="8" fill="#9b2241" stroke="#fcc77d" stroke-width="2"/><circle r="3" fill="#e5c0b3"/>'
  root.innerHTML = `
 <small>10× loupe · Swiss lever</small>
 <svg viewBox="0 0 540 330" role="img" aria-label="Escape wheel, two ruby pallets, lever and balance roller">
 <defs>
 <linearGradient id="honey" x2="1" y2="1"><stop stop-color="#a67437"/><stop offset=".4" stop-color="#ffdfa1"/><stop offset="1" stop-color="#b98042"/></linearGradient>
 <linearGradient id="silver" x2=".8" y2="1"><stop stop-color="#676864"/><stop offset=".4" stop-color="#f6f4e7"/><stop offset="1" stop-color="#919494"/></linearGradient>
 </defs>
 <g transform="translate(139 156)">
 <circle r="116" fill="none" stroke="#ffffff40" stroke-dasharray="2 6"/>
 <g class="escape" fill="url(#honey)">
 ${repeat(15, 24, '<path d="M84 -20L112 -8L116 0L106 -1L83 -7Z"/>')}
 <circle r="83" stroke="url(#honey)" stroke-width="14" fill="none"/>
 ${repeat(5, 72, '<path d="M0 -7L85 -4V4L0 7Z"/>')}
 </g>${hub}</g>
 <g transform="translate(451 156)">
 <g class="rim">
 <circle r="83" fill="none" stroke="url(#honey)" stroke-width="9"/>${repeat(4, 90, '<path d="M0 -4L83 -2V2L0 4" fill="url(#honey)"/>')}
 <path d="${spiral(8, 9, 61)}" fill="none" stroke="#abbfc9" stroke-width="1.6"/>
 <circle r="31" fill="#484948" stroke="#dbbc82"/>
 <rect x="-42" y="-7" width="18" height="14" rx="4" fill="#da4161" stroke="#ff9baf"/></g>${hub}</g>
 <g transform="translate(328 156)">
 <g class="fork">
 <path d="M-78 -90Q-13 -86 0 -10L63 -9L91 -19L96 -12L74 -4V4L96 12L91 19L63 9L0 10Q-13 86 -78 90L-81 78Q-22 68 -15 0Q-22 -68 -81 -78Z" fill="url(#silver)" stroke="#151614"/>
 <path d="M-99 -83L-100.5 -80.6L-95 -58L-75 -80L-84 -96Z M-99 83L-100.5 80.6L-120.5 84L-89 100L-70 89L-78 77Z" stroke="#ff95a4" stroke-width="2" fill="#bc2648"/>
 </g>${hub}</g>
 <g text-anchor="middle" font-size="15" fill="#dfdfd5" font-family="Mono"><text x="120" y="311">Escape wheel</text><text x="300" y="311">Fork</text><text x="450" y="311">Balance</text></g>
 </svg><div class="row">${stages.map(([s]) => '<button>' + s + '</button>').join('')}</div><p></p>`
  const get = (s: string) => root.querySelector<SVGElement>(s)!
  const wheel = get('.escape'),
    fork = get('.fork'),
    rim = get('.rim'),
    buttons = root.querySelectorAll('button')
  buttons.forEach((b, i) => (b.onclick = () => jump([0.24, 0.52, 0.74, 0.94][i])))
  let previous = -1
  return (beats: number, hold = true) => {
    const n = Math.floor(beats),
      p = beats - n,
      sign = n % 2 ? -1 : 1
    // The short unlocking, impulse and drop intervals are stretched for inspection.
    const progress = (from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)))
    // At lock the active tip meets the pallet at ±42°. One beat advances half a 24° tooth pitch.
    const lift = 0.22 * progress(0.46, 0.58) + 0.78 * progress(0.58, 0.88)
    wheel.setAttribute(
      'transform',
      'rotate(' + (-42 + n * 12 + 9 * progress(0.58, 0.88) + 3 * progress(0.88, 1)) + ')',
    )
    fork.setAttribute('transform', 'rotate(' + (lift * 2 - 1) * 3 * sign + ')')
    rim.setAttribute(
      'transform',
      'rotate(' + sign * (p < 0.46 ? 165 * Math.sin((Math.PI * p) / 0.46) + 8 : 8 - 16 * lift) + ')',
    )
    const i = !hold ? -2 : p < 0.46 ? 0 : p < 0.58 ? 1 : p < 0.88 ? 2 : 3
    if (i !== previous) {
      buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
      root.querySelector('p')!.textContent =
        i < 0
          ? 'Choose a phase to freeze the action. Watch the two red stones take turns holding the wheel.'
          : stages[i][1]
      previous = i
    }
  }
}
