import { night } from './studio'
import { sound } from './sound'
import './acoustic'
import './machines'
import './collect'
import { graph, amplitude, rate, daily, adjust, placement, stack } from './bench'
import { watches } from './watches'
import { studies } from './studies'
import { guide, eras, path, stages, emblems } from './knowledge'
import { experiment, reduced, rhythm, beat, regulator } from './experiments'
import { drive } from './mechanism'
import { loupe } from './loupe'
import { rain, beatSound } from './audio'
const $ = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!
const all = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s))
const photos: Record<string, string> = {
  field: '/images/field.webp',
  sub: '/images/sub.webp',
  panda: '/images/panda.webp',
  moon: '/images/moon.webp',
  gmt: '/images/gmt.webp',
  snow: '/images/snow.webp',
}
let selected = 0
function select(index: number) {
  selected = (index + watches.length) % watches.length
  const w = watches[selected]
  night(selected)
  $('#tryTitle').textContent = w.experiment
  cleanup()
  cleanup = experiment(w, $('.demo'))
  press('[data-demo]', selected)
  $('#facts summary').textContent = w.maker + ' ' + w.name + ' · ' + w.ref
  $('#facts div').innerHTML =
    '<p>' +
    w.intro +
    '</p><div class="specs">' +
    w.specs
      .map(
        (v, j) =>
          '<div><small>' +
          ['Case', 'Movement', 'Reserve', 'Water rating'][j] +
          '</small>' +
          v +
          '</div>',
      )
      .join('') +
    '</div><a class="link" href="' +
    w.url +
    '" target="_blank" rel="noreferrer">Maker’s specifications ↗</a>'
  $('#type').textContent = w.type
  $('#ref').textContent = 'Ref. ' + w.ref
  $('h1 span').textContent = w.maker
  $('h1 em').textContent = w.name
  $('#story').textContent = w.story
  $('#number').textContent = '0' + (selected + 1)
  $('.track i').style.transform = 'translateX(' + selected * 100 + '%)'
  const product = $<HTMLImageElement>('#product')
  product.src = photos[w.id]
  product.alt = w.maker + ' ' + w.name
  all('.pin').forEach((p, i) => {
    const [label, x, y] = w.pins[i]
    p.setAttribute('aria-label', label)
    p.style.setProperty(
      '--x',
      50 + (x - 50) * [0.682, 0.661, 0.651, 0.684, 0.68, 0.5115][selected] + '%',
    )
    p.style.setProperty('--y', y + '%')
    p.querySelector('.tag')!.textContent = label
  })
  all('[data-watch]').forEach((b, i) => b.setAttribute('aria-pressed', String(selected === i)))
}

rain($('#rain'))
const motion = (nodes: HTMLElement[], y = 10) => {
  if (!reduced.matches)
    for (const el of nodes)
      el.animate(
        [
          { opacity: 0, transform: 'translateY(' + y + 'px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 430, easing: 'cubic-bezier(.2,.7,.3,1)' },
      )
}
let request = 0
async function change(index: number) {
  const token = ++request
  index = (index + watches.length) % watches.length
  const img = new Image()
  img.src = photos[watches[index].id]
  await img.decode().catch(() => {})
  if (token !== request || selected === index) return
  select(index)
  motion([$('.art'), $('.copy'), ...all('.pin')])
}
all('[data-watch]').forEach((el, i) => (el.onclick = () => change(i)))
$('#next').onclick = () => change(selected + 1)
$('#prev').onclick = () => change(selected - 1)
let swipe = 0
$('.display').addEventListener(
  'touchstart',
  (e) => {
    swipe = e.touches[0].clientX
  },
  { passive: true },
)
$('.display').addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - swipe
  if (Math.abs(dx) > 55) change(selected - Math.sign(dx))
})
const menu = $('#menu')
function expand(open: boolean) {
  menu.setAttribute('aria-expanded', String(open))
  $('#primary').classList.toggle('show', open)
}
menu.onclick = () => expand(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target as Node)) expand(false)
})
function scrollNav() {
  const sections = all('main>section')
  let i = sections.filter((n) => n.getBoundingClientRect().top < innerHeight * 0.35).length - 1
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) i = 3
  all('nav a').forEach((a, j) => a.classList.toggle('active', j === i))
}
addEventListener('scroll', scrollNav, { passive: true })
scrollNav()
const dialog = $<HTMLDialogElement>('dialog'),
  inside = $('#inside')
let cleanup = () => {}
function popup(label: string, title: string, content: string) {
  inside.innerHTML =
    '<div class="legend"><span class="dash"></span>' +
    label +
    '</div><h2 id="modal-title">' +
    title +
    '</h2>' +
    content
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
}
dialog.onclose = () => {
  inside.replaceChildren()
}
dialog.onclick = (e) => {
  if (
    e.target === dialog &&
    (e.clientX < dialog.getBoundingClientRect().left ||
      e.clientX > dialog.getBoundingClientRect().right ||
      e.clientY < dialog.getBoundingClientRect().top ||
      e.clientY > dialog.getBoundingClientRect().bottom)
  )
    dialog.close()
}
function explore(i = selected, pin = -1) {
  const w = watches[i]
  const [title, , , body] = w.pins[pin] || []
  if (pin < 0) {
    dialog.close()
    $('#experiments').scrollIntoView()
    return
  }
  popup(
    w.origin + ' · ' + w.ref,
    title,
    '<p>' + body + '</p><button class="pill" id="more">' + w.experiment + ' →</button>',
  )
  $('#more').onclick = () => explore(i)
}
all('[data-demo]').forEach((el, i) => (el.onclick = () => change(i)))
$('#explore').onclick = () => explore()
all('.pin').forEach((pin, i) => (pin.onclick = () => explore(selected, i)))
const sources = [
  ['Breguet · Tourbillon', 'https://www.breguet.com/en/tourbillon'],
  ['IWC · Perpetual calendar', 'https://www.iwc.com/ww-en/specials/perpetual-calendar-history'],
  ['Seiko · Magic Lever', 'https://www.seikowatches.com/us-en/products/presage/presage-movement-info'],
  [
    'Rolex · Microstella and balance inertia',
    'https://newsroom-content.rolex.com/-/media/project/rolex/newsroom/rolex-newsroom-int/brochures/en/02_rolex_balance_wheel_english_2022.pdf',
  ],
  ['NAWCC · Swiss lever model', 'https://theindex.nawcc.org/Articles/Zoller-SwissEscModel.pdf'],
  [
    'Seiko · V192 tachymeter',
    'https://www.seikowatches.com/us-en/-/media/Files/Common/Seiko/instructions/English/V/V192/V192.pdf',
  ],
  [
    'Seiko · Calendar restrictions vary',
    'https://www.seikowatches.com/instructions/html/SEIKO_4R35_4R36_D_EN/BONDSYxjxrkrin',
  ],
  [
    'Seiko · Water resistance',
    'https://www.seikowatches.com/tw-zh/-/media/Files/Common/Seiko/instructions/English/5/5R67/5R67.pdf',
  ],
  [
    'Science Museum Group · Co-Axial',
    'https://collection.sciencemuseumgroup.org.uk/objects/co8614623/early-omega-de-ville-wristwatch-with-co-axial-escapement-watch',
  ],
  [
    'Patek Philippe · Spiromax',
    'https://static.patek.com/pdf/pressreleases/en/2021_PatekPhilippe_Advanced_Research_Ref_5750.pdf',
  ],
  ['Baltic · 2017 launch', 'https://baltic-watches.com/en/archives/bicompax-001'],
  [
    'Swatch Group · Tissot PRX',
    'https://www.swatchgroup.com/en/services/archive/2021/tissot-prx-powermatic-80',
  ],
  ...watches.map((w) => [w.maker + ' ' + w.name + ' · Specifications & photography', w.url]),
  ['Red Dead Restoration · Ref. 1500 teardown', 'https://www.youtube.com/watch?v=tjd6eZc3oRs'],
  ['Ranfft · Calibre 1570 family', 'https://ranfft.org/caliber/9359-Rolex-1570'],
  [
    'Rolex · The automatic rotor',
    'https://www.rolex.com/watchmaking/features/movements/perpetual-rotor',
  ],
  [
    'Grand Seiko · Spring Drive',
    'https://www.grand-seiko.com/middleeast-en/collections/movement/springdrive',
  ],
  ['IWC · Moon phase displays', 'https://www.iwc.com/ww-en/complications/moon-phase-display'],
  ['Rolex · Care', 'https://www.rolex.com/watch-care-and-service/faq'],
  ['Seiko · Magnetism', 'https://www.seikowatches.com/us-en/customerservice/faq/care-maintenance-5'],
  ['Seiko · Milestones', 'https://www.seikowatches.com/global-en/special/heritage/'],
  ['Grand Seiko · The Snowflake', 'https://www.grand-seiko.com/uk-en/special/dream9stories/vol8/3/'],
  [
    'Apple · 2015 release',
    'https://www.apple.com/newsroom/2015/03/09Apple-Watch-Available-in-Nine-Countries-on-April-24/',
  ],
]
$('#sources').onclick = () =>
  popup(
    'Further reading',
    'Sources',
    '<p>The bench uses the 1570 family name from the restoration. Date movements are also catalogued as 1575, often signed 1570. All drawings are original teaching models.</p>' +
      sources
        .map(
          ([title, url]) =>
            '<a class="item" href="' + url + '" target="_blank" rel="noreferrer">' + title + ' ↗</a>',
        )
        .join(''),
  )
const press = (selector: string, i: number) =>
  all(selector).forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
select(0)
studies()
function topic(i: number) {
  press('#topics button', i)
  all('.chapter').forEach((el, j) => (el.hidden = i !== j))
}
all('#topics button').forEach((b, i) => (b.onclick = () => topic(i)))
const year = $<HTMLInputElement>('#year')
function timeline() {
  const [date, name, body] = eras[+year.value]
  year.setAttribute('aria-valuetext', String(date))
  $('#epoch').innerHTML =
    '<svg viewBox="-28 -28 56 56" aria-hidden="true"><path d="' +
    emblems[+year.value] +
    '" fill="none" stroke="currentColor" stroke-width="2"/></svg><h3>' +
    date +
    ' · <em>' +
    name +
    '</em></h3><p>' +
    body +
    '</p>'
  press('.years button', +year.value)
}
year.oninput = timeline
all('.years button').forEach(
  (b, i) =>
    (b.onclick = () => {
      year.value = String(i)
      timeline()
    }),
)
timeline()

const tick = beatSound($('#benchSound')),
  labTick = beatSound($('#listen'))
let bps = 5.5
const renderLoupe = loupe($('#loupe'), (p) => {
  pause(true)
  labTime = (Math.floor(labTime * bps) + p) / bps
  renderLoupe(labTime * bps)
})
$<HTMLSelectElement>('#rate').onchange = () => {
  const before = bps
  bps = +$<HTMLSelectElement>('#rate').value / 3600
  labTime *= before / bps
  lab(0, section)
  wake()
}
let cursor: SVGElement | null = null,
  count: HTMLElement | null = null
let mode = 0,
  section = 0,
  paused = reduced.matches,
  slow = false,
  energy = 0.42,
  wind = 0,
  windTarget = 0,
  labTime = 0
const machine = $('#machine'),
  compare = $('#comparison')
const landmarks = [
  [472, 230],
  [293, 125],
  [178, 151],
  [204, 298],
  [297, 326],
]
landmarks.forEach(([x, y], i) => {
  const button = document.createElement('button')
  button.className = 'landmark'
  button.style.left = (x / 520) * 100 + '%'
  button.style.top = (y / 460) * 100 + '%'
  button.setAttribute('aria-label', path[i][0])
  button.onclick = () => {
    if (i === 0 && section === 0) $('#turn').click()
    else lab(0, i)
  }
  if (!i) {
    let startY = 0,
      dragged = false
    button.setAttribute('aria-label', 'Wind with the crown')
    button.onpointerdown = (e) => {
      startY = e.clientY
      dragged = false
      button.setPointerCapture(e.pointerId)
    }
    button.onpointermove = (e) => {
      if (!button.hasPointerCapture(e.pointerId)) return
      if (Math.abs(startY - e.clientY) >= 18) {
        startY = e.clientY
        dragged = true
        $('#turn').click()
      }
    }
    button.addEventListener(
      'click',
      (e) => {
        if (dragged && e.detail) {
          e.stopImmediatePropagation()
          dragged = false
        }
      },
      { capture: true },
    )
  }
  machine.append(button)
})
function displayEnergy() {
  $('#reserve').textContent = energy > 0 ? Math.ceil(energy * 100) + '%' : 'Stopped'
  $('.fuel i').style.transform = 'scaleX(' + energy + ')'
  $<HTMLButtonElement>('#turn').disabled = energy >= 0.995
}
function lab(kind: number, index = 0) {
  mode = kind
  section = index
  press('#kinds button', kind)
  press('#path button', index)
  press('.landmark', index)
  for (const s of ['#wind', '#sequence', '#path', '#schematic', '#machine']) $(s).hidden = kind !== 0
  const magnify = !kind && index >= 3
  $('#magnify').hidden = !!kind
  $('#magnify').textContent = magnify ? 'View full movement' : '10× escapement loupe'
  $('#rate').hidden = !!kind
  $('#loupe').hidden = !magnify
  machine.hidden = !!kind || magnify
  if (magnify) {
    renderLoupe(labTime * bps, paused || !energy)
    if (!reduced.matches)
      $('#loupe svg').animate(
        [
          { transform: 'scale(.75)', opacity: 0 },
          { transform: 'scale(1)', opacity: 1 },
        ],
        { duration: 380, easing: 'ease-out' },
      )
  }
  compare.hidden = kind === 0
  if (kind) compare.innerHTML = rhythm(kind === 1 ? 'QUARTZ' : 'SPRING DRIVE')
  const [name, title, body] =
    kind === 0
      ? path[index]
      : kind === 1
        ? [
            'Typical analogue quartz',
            'Count a crystal.',
            'Electricity makes a quartz crystal vibrate 32,768 times a second. A circuit counts those vibrations and sends a pulse to a little motor. Here the motor moves the hand once a second.',
          ]
        : [
            'Spring Drive',
            'Glide between marks.',
            'The mainspring turns a glide wheel that generates electricity. A quartz circuit senses its speed and a magnetic brake gently slows it as needed. No lever stops the train between beats.',
          ]
  $('#labText').innerHTML =
    '<small>' + name + '</small><h3>' + title + '</h3><p>' + body.replace('5½', String(bps)) + '</p>'
  if (kind) $('#labText').insertAdjacentHTML('beforeend', regulator(kind === 1))
  cursor = document.querySelector('[data-cursor]')
  count = document.querySelector('[data-count]')
  $('#forwardStep').textContent =
    index === 4 ? 'Back to winding ↻' : 'Next · ' + path[index + 1][0] + ' →'
  $<HTMLButtonElement>('#backStep').disabled = index === 0
  all('#machine [data-layer]').forEach((layer, i) =>
    layer.classList.toggle('dim', index > 0 && i !== index),
  )
  motion([$('#labText')])
}
all('#kinds button').forEach((b, i) => (b.onclick = () => lab(i)))
$('#magnify').onclick = () => lab(0, section >= 3 ? 0 : 3)
all('#path button').forEach(
  (b, i) =>
    (b.onclick = () => {
      lab(0, i)
      if ($('#mechanics .drawing').getBoundingClientRect().top < 0)
        $('#mechanics .drawing').scrollIntoView({ block: 'center' })
    }),
)
$('#backStep').onclick = () => lab(0, Math.max(0, section - 1))
$('#forwardStep').onclick = () => lab(0, (section + 1) % path.length)
$('#drain').onclick = () => {
  energy = 0
  displayEnergy()
}
$('#turn').onclick = () => {
  energy = Math.min(1, energy + 0.2)
  sound('wind')
  windTarget++
  if (reduced.matches || paused) wind = windTarget
  if (section === 2) lab(0, 0)
  displayEnergy()
}
function pause(value: boolean) {
  paused = value
  $('#pause').textContent = paused ? 'Play' : 'Pause'
}
$('#pause').onclick = () => pause(!paused)
$('#slow').onclick = () => {
  slow = !slow
  $('#slow').setAttribute('aria-pressed', String(slow))
}
pause(paused)
lab(0)
displayEnergy()

let stage = 0,
  exploded = false,
  benchTime = 0,
  benchPaused = reduced.matches
const layers = all('#assembly [data-layer]')
const projectStack = stack(layers),
  place = placement($('#assembly'), layers, () => $('#fit').click())
function projection() {
  projectStack(stage, exploded)
  place(stage, exploded)
  $('#placement').hidden = exploded || stage === 7
  $('#benchSound').hidden = stage !== 7
  $('#assembly').classList.toggle('explode', exploded)
  $('#freeze').hidden = stage < 5
  $('#freeze').textContent = benchPaused ? 'Play' : 'Pause'
  $('#view').hidden = stage === 0
  $('#view').textContent = exploded ? 'Assembled view' : 'Exploded view'
  layers.forEach((layer, i) => {
    layer.style.setProperty('--level', String(i - Math.min(stage, 6) / 2))
    layer.classList.toggle('unfitted', i > stage)
    layer.classList.toggle('pending', stage === i)
  })
}
function showPart(i: number) {
  const part = stages[stage]?.[3][i]
  if (!part) return
  press('#parts button', i)
  $('#definition').textContent = part[1]
}
function assemble(n: number, part = 0) {
  stage = n
  exploded = false
  try {
    localStorage.setItem('watchcraft.stage', String(n))
  } catch {}
  const done = n === 7
  $<HTMLButtonElement>('#fit').disabled = false
  if (done) {
    let trim = 0
    try {
      trim = Number(localStorage.getItem('watchcraft.trim')) || 0
    } catch {}
    adjust(trim)
  } else {
    try {
      localStorage.removeItem('watchcraft.trim')
    } catch {}
  }
  projection()
  $('.progress').innerHTML = stages
    .map((_, i) => '<i class="' + (i < n ? 'fitted' : i === n ? 'current' : '') + '"></i>')
    .join('')
  const [label, title, description, parts] = stages[n] || [
    'Bench record · No. 001',
    'Regulate the first tick.',
    'This free-sprung balance uses paired weights. Adjust the simulated rate until the trace is nearly level, within two seconds per day. The gap between lines shows beat error.',
    [],
  ]
  $('#stageText').innerHTML =
    '<small>' +
    (done ? '' : '0' + (n + 1) + ' / 07 · ') +
    label +
    '</small><h3>' +
    title +
    '</h3><p>' +
    description +
    '</p>'
  $('#result').hidden = !done
  $('#parts').innerHTML = parts.map((p) => '<button>' + p[0] + '</button>').join('')
  all('#parts button').forEach((b, i) => (b.onclick = () => showPart(i)))
  $('#definition').textContent = ''
  showPart(part)
  $('#fit').textContent = done
    ? 'Save record ↓'
    : n === 6
      ? 'Start the watch →'
      : 'Fit ' + label.toLowerCase() + ' →'
  $('#undo').textContent = done ? 'Start over' : 'Back'
  $('#undo').hidden = !n
  motion([$('#stageText')])
}
let saved = 0
try {
  saved = Number(localStorage.getItem('watchcraft.stage'))
} catch {}
assemble(Number.isInteger(saved) && saved >= 0 && saved <= 7 ? saved : 0)
function stageURL() {
  return (
    '#bench/' +
    String(stage + 1).padStart(2, '0') +
    '/' +
    ($('#parts [aria-pressed=true]')?.textContent || 'complete').toLowerCase().replaceAll(' ', '-')
  )
}
function advance(n: number) {
  assemble(n)
  if (location.hash.startsWith('#bench/')) history.replaceState(null, '', stageURL())
}
$('#fit').onclick = () => {
  if (stage === 7) {
    if (Math.abs(rate()) <= 2) record()
    return
  }
  sound('seat')
  advance(stage + 1)
  benchTime = 0
  if (stage === 7) tick(0)
}
$('#undo').onclick = () => advance(stage === 7 ? 0 : stage - 1)
$('#freeze').onclick = () => {
  benchPaused = !benchPaused
  projection()
}
$('#view').onclick = () => {
  exploded = !exploded
  projection()
}
$('#share').onclick = async () => {
  const url = (location.protocol === 'file:' ? '' : location.href.split('#')[0]) + stageURL()
  try {
    await navigator.clipboard.writeText(url)
    $('#share').textContent = 'Copied'
    setTimeout(() => ($('#share').textContent = 'Copy link ↗'), 2000)
  } catch {
    window.prompt('Copy workshop link', url)
  }
}
function deepLink() {
  const [, index, part] = location.hash.split('/')
  if (!location.hash.startsWith('#bench/') || !Number.isInteger(+index) || +index < 1 || +index > 8)
    return
  const parts = stages[+index - 1]?.[3]
  assemble(
    +index - 1,
    Math.max(0, parts?.findIndex((p) => p[0].toLowerCase().replaceAll(' ', '-') === part) ?? 0),
  )
  $('#workshop').scrollIntoView({ behavior: 'instant' })
}
addEventListener('hashchange', deepLink)
deepLink()
function record() {
  const c = document.createElement('canvas')
  c.width = 1500
  c.height = 950
  const g = c.getContext('2d')!
  g.fillStyle = '#f8f7f3'
  g.fillRect(0, 0, 1500, 950)
  g.fillStyle = '#1d1e1b'
  g.font = '600 46px Instrument'
  g.fillText('Beneath the Dial', 88, 110)
  g.font = '25px Mono'
  g.fillText('BENCH RECORD   /   001', 88, 242)
  g.font = '112px SerifText'
  g.fillText('Rolex Oyster', 85, 399)
  g.font = 'italic 112px SerifText'
  g.fillText('Perpetual Date', 85, 509)
  g.font = '30px Instrument'
  g.fillText('Ref. 1500   ·   Calibre 1570 family', 91, 620)
  g.fillText('19,800 beats per hour   ·   ' + daily() + ' simulated', 91, 670)
  g.fillText($<HTMLInputElement>('#collector').value.trim(), 91, 735, 680)
  g.fillRect(90, 780, 1310, 2)
  g.font = '24px Mono'
  g.fillText('7 / 7   ILLUSTRATED ASSEMBLY COMPLETE', 90, 853)
  g.fillText(new Date().toLocaleDateString('en-GB'), 1210, 853)
  g.translate(1110, 397)
  for (let i = 0; i < 60; i++) {
    g.fillRect(-2, -249, 4, i % 5 ? 15 : 36)
    g.rotate(Math.PI / 30)
  }
  g.rotate(-Math.PI / 3)
  g.fillRect(-7, -140, 14, 146)
  g.rotate((Math.PI * 2) / 3)
  g.fillRect(-5, -200, 10, 205)
  g.rotate(Math.PI * 0.56)
  g.fillStyle = '#d74924'
  g.fillRect(-2, -230, 4, 265)
  const a = document.createElement('a')
  a.download = 'beneath-the-dial-001.png'
  a.href = c.toDataURL()
  a.click()
}
const simulate = drive(machine),
  work = drive($('#assembly'))
let labVisible = false,
  benchVisible = false,
  last = 0,
  frame = 0
function update(at: number) {
  frame = 0
  if (document.hidden || dialog.open || (!labVisible && !benchVisible)) {
    last = 0
    return
  }
  const dt = last ? (at - last) / 1000 : 0
  last = at
  if (labVisible) {
    const interval = paused ? 0 : dt * (slow ? 0.25 : 1)
    const hz = mode === 1 ? 1 : bps
    const beforeBeat = Math.floor(labTime * hz)
    if (mode) {
      labTime += interval
      beat(compare, labTime, mode === 1 ? 1 : 0)
      const fraction = labTime % 1
      cursor?.setAttribute('transform', 'translate(' + fraction * 320 + ' 0)')
      if (count) count.textContent = String(Math.floor(fraction * 32768)).padStart(5, '0') + ' cycles'
    } else {
      if (energy > 0) {
        const before = Math.ceil(energy * 100)
        labTime += interval
        energy = Math.max(0, energy - interval / 280)
        if (before !== Math.ceil(energy * 100)) displayEnergy()
      }
      wind += (windTarget - wind) * (1 - Math.exp(-dt * 7))
      if (section >= 3) renderLoupe(labTime * bps, paused || !energy)
      else simulate(labTime, wind, energy, bps)
    }
    if (mode !== 2 && Math.floor(labTime * hz) !== beforeBeat)
      labTick(Math.floor(labTime * hz), mode === 1)
  }
  if (benchVisible) {
    const before = Math.floor(benchTime * 5.5)
    if (stage >= 5 && !benchPaused) benchTime += dt * (stage === 7 ? 1 + rate() / 86400 : 1)
    if (stage === 7) {
      if (before !== Math.floor(benchTime * 5.5) && !exploded) tick(Math.floor(benchTime * 5.5))
      graph(benchTime)
    }
    work(
      stage >= 5 ? benchTime : 0,
      stage >= 5 ? Math.sin(benchTime * 1.4) * 0.65 : 0,
      0.64,
      5.5,
      amplitude(),
    )
  }
  if ((labVisible && !paused && (mode || energy > 0)) || (benchVisible && stage >= 5 && !benchPaused))
    wake()
  else last = 0
}
function wake() {
  if (!frame) frame = requestAnimationFrame(update)
}
const observer = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.target.id === 'bench') benchVisible = e.isIntersecting
    else labVisible = e.isIntersecting
  }
  last = 0
  wake()
})
observer.observe($('#bench'))
observer.observe($('#mechanics .spread'))
document.addEventListener('click', wake)
dialog.addEventListener('close', wake)
document.addEventListener('visibilitychange', () => {
  last = 0
  wake()
})
reduced.addEventListener('change', () => {
  pause(reduced.matches)
  benchPaused = reduced.matches
  projection()
  wake()
})

function search() {
  popup(
    'Beneath the Dial',
    'Search',
    '<input id="query" type="search" placeholder="Try winding, panda or moon phase" aria-label="Search watches and guide"/><div id="matches"></div>',
  )
  const entries = [
    ...watches.map((w, i) => ({
      label: w.maker + ' ' + w.name,
      category: w.type,
      keywords: JSON.stringify(w),
      open: () => {
        change(i)
        explore(i)
      },
    })),
    ...path.map(([label, title, body], i) => ({
      label,
      category: 'How it works',
      keywords: title + body,
      open: () => {
        dialog.close()
        lab(0, i)
        $('#mechanics').scrollIntoView()
      },
    })),
    ...stages.map(([label, title, body, parts], i) => ({
      label,
      category: 'Workshop',
      keywords: title + body + JSON.stringify(parts),
      open: () => {
        dialog.close()
        advance(i)
        $('#workshop').scrollIntoView()
      },
    })),
    ...Object.entries(guide).flatMap(([category, items], i) =>
      items.map(([label, keywords], j) => ({
        label,
        category,
        keywords,
        open: () => {
          dialog.close()
          topic(i)
          const entry = $<HTMLDetailsElement>('#entry-' + i + '-' + j)
          entry.open = true
          entry.scrollIntoView({ block: 'center' })
        },
      })),
    ),
    ...all('#studies button').map((b, i) => ({
      label: b.textContent!,
      category: 'Field guide',
      keywords: all('.study')[i].textContent!,
      open: () => {
        dialog.close()
        b.click()
        $('#studies').scrollIntoView()
      },
    })),
    ...all('details.studio').flatMap((panel) =>
      Array.from(panel.querySelectorAll<HTMLButtonElement>(':scope > .tabs button')).map((button) => ({
        label: button.textContent!,
        category: panel.querySelector('summary')!.textContent!,
        keywords: 'Studio',
        open: () => {
          dialog.close()
          const details = panel as HTMLDetailsElement
          if (details.open) button.click()
          else {
            details.addEventListener('toggle', () => button.click(), { once: true })
            details.open = true
          }
          requestAnimationFrame(() => panel.scrollIntoView({ block: 'start' }))
        },
      })),
    ),
    ...['1996 – 2026', 'Around the world'].map((label, i) => ({
      label,
      category: 'Field guide',
      keywords: i ? $('.atlas').textContent || '' : JSON.stringify(eras),
      open: () => {
        dialog.close()
        if (!i) topic(4)
        $(i ? '.atlas' : '.timeline').scrollIntoView()
      },
    })),
  ]
  const field = $<HTMLInputElement>('#query')
  function filter() {
    const q = field.value.trim().toLowerCase()
    const hits = entries
      .filter((e) => (e.label + ' ' + e.category + ' ' + e.keywords).toLowerCase().includes(q))
      .sort((a, b) => Number(b.label.toLowerCase() === q) - Number(a.label.toLowerCase() === q))
    $('#matches').innerHTML =
      hits
        .map((e) => '<button class="item">' + e.label + '<small>' + e.category + '</small></button>')
        .join('') || '<p>No matches. Try a watch name or part.</p>'
    all('#matches button').forEach((b, i) => (b.onclick = hits[i].open))
  }
  field.oninput = filter
  filter()
  field.focus()
}
$('#search').onclick = search
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') expand(false)
  if (dialog.open || e.target instanceof HTMLInputElement) return
  if (e.key === '/') {
    e.preventDefault()
    search()
  }
  if ($('.stage').getBoundingClientRect().bottom > innerHeight * 0.4) {
    if (e.key === 'ArrowLeft') change(selected - 1)
    if (e.key === 'ArrowRight') change(selected + 1)
  }
})
