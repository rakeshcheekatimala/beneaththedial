const get = (id: string) => document.getElementById(id)!
const input = (id: string) => get(id) as HTMLInputElement
const choice = (id: string) => (get(id) as HTMLSelectElement).selectedIndex
function tabs(selector: string, change: (n: number) => void) {
  const buttons = document.querySelectorAll<HTMLButtonElement>(selector)
  function pick(n: number) {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)))
    change(n)
  }
  buttons.forEach((b, i) => (b.onclick = () => pick(i)))
  pick(0)
  return pick
}
export function studies() {
  const study = tabs('#studies button', (i) =>
    document.querySelectorAll<HTMLElement>('.study').forEach((el, j) => (el.hidden = j !== i)),
  )
  get('fitLink').onclick = () => {
    study(1)
    get('studies').scrollIntoView({ block: 'center' })
  }
  // Pairs of compact and roomier everyday watches, followed by dress and tool options.
  const picks = [
    ['Casio A158', 'Casio AE-1200', 'Casio MQ-24', 'G-Shock DW-5600'],
    ['Timex Marlin 34', 'Invicta Pro Diver 8926OB', 'Timex Marlin 34', 'Boderry Voyager Automatic'],
    [
      'Hamilton Khaki Field Quartz 33',
      'Tissot PRX Quartz 40',
      'Tissot Everytime Quartz',
      'Citizen Promaster Eco-Drive Diver',
    ],
    [
      'Seiko 5 Sports 36',
      'Seiko 5 Sports SRPE55',
      'Orient Bambino 38',
      'Hamilton Khaki Field Mechanical',
    ],
    ['Grand Seiko SBGX261', 'Grand Seiko SBGV221', 'Cartier Tank Must Quartz', 'Breitling Aerospace'],
    ['Tudor Black Bay 54', 'Grand Seiko Snowflake', 'Nomos Orion', 'Rolex Submariner'],
  ]
  const reasons = [
    [
      'A light digital case fits a narrow wrist.',
      'A wide digital map gives world time room to breathe.',
      'The sparse analogue face slips under a cuff.',
      'A protective resin shell takes the knocks of outdoor use.',
    ],
    [
      'A compact vintage shape makes winding a morning habit.',
      'The bold hands are easy to find against the dark dial.',
      'The domed crystal and leather strap suit a shirt cuff.',
      'A legible field dial suits a weekend away.',
    ],
    [
      'A short field case keeps the crown clear of your hand.',
      'The integrated bracelet spreads the design across the wrist.',
      'Thin markers leave a suit-friendly dial quiet.',
      'Light powers the movement, so there is no winding before a swim.',
    ],
    [
      'A small automatic with a day display for work.',
      'A 40 mm dial balances generous markers with a simple bezel.',
      'A compact dress case and domed crystal soften formal wear.',
      'A winding ritual pairs with a clear military scale.',
    ],
    [
      'A restrained 37 mm case houses a high-accuracy quartz movement.',
      'Look for this larger 9F quartz model pre-owned.',
      'A slim rectangular profile makes room under a cuff.',
      'Analogue hands and digital timing suit travel. Look pre-owned.',
    ],
    [
      'A compact diver with a short reach across the wrist.',
      'Light titanium balances the broad dial and its gliding seconds.',
      'Slender hands and quiet markers suit formal wear.',
      'A one-way timing bezel makes elapsed time easy to read.',
    ],
  ]
  let trio = false
  function build() {
    const i = choice('budget') * 2 + choice('ritual'),
      size = +input('wrist').value,
      first = size < 16.5 ? 0 : 1
    const slots = trio ? [first, 2, 3] : [first]
    get('size').textContent = size + ' cm'
    get('picks').innerHTML = slots
      .map((j, k) => {
        const alternate = i === 1 && !first && k === 1
        return (
          '<div><small>' +
          ['Everyday', 'Dress', 'Tool'][k] +
          '</small><h3>' +
          (alternate ? 'Orient Bambino 38 · pre-owned' : picks[i][j]) +
          '</h3><p>' +
          (alternate ? 'A curved dial and fine markers make a quieter second option.' : reasons[i][j]) +
          '</p></div>'
        )
      })
      .join('')
  }
  tabs('#quantity button', (i) => {
    trio = !!i
    build()
  })
  for (const id of ['budget', 'ritual']) get(id).onchange = build
  function fit() {
    const values = ['fitWrist', 'diameter', 'span'].map((id) => +input(id).value)
    const [cm, d, l] = values
    const measured = +input('flat').value
    const width = measured >= 35 && measured <= 85 ? measured : cm * 3
    document
      .querySelectorAll('#studios article:nth-child(2) output')
      .forEach((o, i) => (o.textContent = values[i] + (i ? ' mm' : ' cm')))
    const y = width * 1.65
    get('skin').setAttribute('y', String(-y))
    get('skin').setAttribute('height', String(y * 2))
    get('sizeCase').setAttribute('r', String(d * 1.65 - 3))
    get('sizeMarks').setAttribute('transform', 'scale(' + d * 0.014 + ')')
    get('limits').setAttribute('d', `M-152 -${y}h304M-152 ${y}h304`)
    get('ends').setAttribute('d', `M-39 -${l * 1.65}v${l * 3.3}M39 -${l * 1.65}v${l * 3.3}`)
    get('ends').setAttribute('stroke', l > width ? '#b3431f' : '#777569')
    get('verdict').textContent =
      l <= d
        ? 'Choose a lug span longer than the case for this example.'
        : Math.abs((width - l) / 2).toFixed(1) +
          ' mm ' +
          (l > width ? 'of overhang' : 'of clearance') +
          ' on each side.'
  }
  for (const id of ['wrist', 'fitWrist', 'diameter', 'span', 'flat'])
    input(id).oninput = () => {
      if (id === 'wrist' || id === 'fitWrist') {
        input(id === 'wrist' ? 'fitWrist' : 'wrist').value = input(id).value
        build()
      }
      fit()
    }
  fit()
  const zones = document.querySelectorAll<SVGElement>('[data-zone]')
  const highlight = tabs('#zones button', (i) => {
    zones.forEach((el, j) => el.classList.toggle('lit', i === j))
    get('decodeText').textContent = [
      'The strap attaches between these projections. Their length changes how the watch wears.',
      'A ring set into the bezel carries the scale. The bezel beneath it may turn.',
      'This sloping inner wall bridges the edge of the dial and the crystal.',
      'Separate markers mounted above the dial catch light and cast small shadows.',
      [
        'A divided circle supports luminous paint on the hour hand.',
        'A taper with a central ridge catches light on two faces.',
        'A segmented outline resembles a stained-glass window.',
        'An open circle sits near the tip of each fine hand.',
      ][choice('hands')],
      choice('crystal')
        ? 'The raised curve of this acrylic cover can distort the dial near the rim.'
        : 'This flat sapphire cover carries a date magnifier. Compare the side profiles below the dial.',
    ][i]
  })
  zones.forEach((el, i) => (el.onclick = () => highlight(i)))
  function redraw() {
    const hands = [
      '<path d="M-2 8V-42H2V8M0 -64L-4 -50H4Z"/><circle cy="-44" r="9" fill="#212221" stroke-width="2"/><path d="M0 -44V-53M-8 -40L0 -44L8 -40"/>',
      '<path d="M0 9L-6 -10L0 -65L6 -10Z"/>',
      '<path d="M-2 8V-30Q-13 -43 0 -64Q13 -43 2 -30V8Z" fill="none" stroke-width="2"/><path d="M0 -30V-63M-5 -43H5"/>',
      '<path d="M0 8V-42M0 -54V-65" stroke-width="2"/><circle cy="-48" r="6" fill="none" stroke-width="2"/>',
    ][choice('hands')]
    get('handPair').innerHTML =
      '<g transform="rotate(-55)">' +
      hands +
      '</g><g transform="rotate(60) scale(.74 1.25)">' +
      hands +
      '</g>'
    get('glass').setAttribute(
      'd',
      choice('crystal') ? 'M-88 167Q0 129 88 167V174H-88Z' : 'M-88 165H40Q57 148 74 165H88V174H-88Z',
    )
    get('lens').style.display = choice('crystal') ? 'none' : ''
  }
  redraw()
  for (const id of ['hands', 'crystal'])
    get(id).onchange = () => {
      redraw()
      highlight(id === 'hands' ? 4 : 5)
    }
  const hours = input('hours')
  function calendar() {
    const h = +hours.value
    get('clockText').textContent =
      String(Math.floor(h) % 24).padStart(2, '0') + ':' + String((h % 1) * 60).padStart(2, '0')
    get('dateHand').setAttribute('transform', 'rotate(' + h * 15 + ')')
    get('dateWheel').setAttribute(
      'transform',
      'rotate(' + (Math.max(0, Math.min(1, h - 23)) * 360) / 31 + ')',
    )
    get('finger').setAttribute('transform', 'translate(' + (h >= 21 && h <= 27 ? 0 : 12) + ' 0)')
    get('calendar').textContent = h >= 24 ? '25' : '24'
    get('risk').textContent =
      h >= 21 && h <= 27
        ? 'Avoid quick-set. The gold finger is engaged with the calendar teeth. Forcing another change can strain them.'
        : 'Outside the example window. The date drive has space to disengage.'
  }
  hours.oninput = calendar
  calendar()
  get('midnight').onclick = () => {
    hours.value = +hours.value >= 24 ? '23.75' : '24'
    calendar()
  }
  tabs(
    '.water',
    (i) =>
      (get('use').textContent = [
        'Think incidental splashes. Keep it away from immersion unless explicitly allowed.',
        'Swimming may be permitted if the seals are sound and the maker agrees.',
        'Even a 200 m rating may only cover surface water sports. Check for a specific diving designation.',
        'Use only within the diving limits and instructions for that model. Ask for a pressure test if service history is unknown.',
      ][i]),
  )
  tabs('#clean button', (i) => {
    get('ritualText').textContent = [
      'Check the manual, seals and crown. Keep leather and untested vintage watches dry.',
      'Use a soft, clean microfibre cloth to lift fingerprints and loose dirt.',
      'Only if washing is approved, use mild soapy water and a soft brush on metal links. Keep the crown secured.',
      'If washed, rinse gently as directed. Pat dry and let moisture between the links evaporate.',
    ][i]
    get('tool').innerHTML = [
      '<circle cx="195" cy="56" r="14" fill="none" stroke="#ce522f" stroke-width="4"/>',
      '<path d="M125 18h54l-6 59h-60Z"/>',
      '<path d="M210 28l65 -23 3 9-65 23v11h-29V28Z"/>',
      '<path d="M50 30l50 -20 20 50-50 20Z"/>',
    ][i]
  })
}
