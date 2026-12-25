import { el, studio, repeat } from './studio'
import { ticks } from './mechanism'
const calibrate = el('calibrate')
calibrate.innerHTML =
  '<details><summary>True size on this screen</summary><p>Match the line to the short edge of a standard bank card (53.98 mm). Use the same zoom and display. No camera needed.</p><div id="scaleLine"></div><input aria-label="Reference width in pixels" type="range" min="100" max="600" value="204" id="pixels"/><button class="link" id="match">Use this scale</button><div hidden id="actual"><div class="tabs">' +
  [36, 38, 40, 42, 44].map((d) => '<button>' + d + ' mm</button>').join('') +
  '</div><div id="physical"><i></i></div><p id="measure"></p></div></details>'
let diameter = 38
const pixels = el<HTMLInputElement>('pixels')
function resize() {
  const scale = +pixels.value / 53.98,
    span = diameter + 8
  el('scaleLine').style.width = pixels.value + 'px'
  const face = el('physical')
  face.style.width = face.style.height = diameter * scale + 'px'
  face.firstElementChild!.setAttribute('style', 'height:' + span * scale + 'px')
  el('measure').textContent =
    diameter + ' mm case · ' + span + ' mm illustrative lug span. Approximate after calibration.'
  calibrate
    .querySelectorAll('#actual button')
    .forEach((b) => b.setAttribute('aria-pressed', String(parseInt(b.textContent!) === diameter)))
}
pixels.oninput = () => {
  el('actual').hidden = true
  resize()
}
el('match').onclick = () => {
  el('actual').hidden = false
  resize()
}
calibrate.querySelectorAll<HTMLButtonElement>('#actual button').forEach(
  (b) =>
    (b.onclick = () => {
      diameter = parseInt(b.textContent!)
      resize()
    }),
)
resize()
window.addEventListener('resize', () => {
  el('actual').hidden = true
})
let boxDraft: string[] = []
studio('boxLab', 'My watch box', ['Three watches'], (_, root) => {
  root.innerHTML =
    '<div><p>Name, case diameter in mm, dial colour and style</p>' +
    repeat(
      3,
      (i) =>
        `<fieldset><legend>0${i + 1}</legend><input maxlength="32" aria-label="Watch ${i + 1} name" placeholder="Watch name"/><input type="number" step="0.1" min="18" max="65" value="40" aria-label="Diameter ${i + 1} in mm"/><select aria-label="Colour ${i + 1}"><option>Dark</option><option>Light</option><option>Colour</option></select><select aria-label="Style ${i + 1}"><option>Sport</option><option>Dress</option><option>Field</option><option>Travel</option></select></fieldset>`,
    ) +
    '</div><div><h3>What earns a place?</h3><p id="critique"></p><button id="boxPNG" class="pill">Save box ↓</button></div>'
  const card = document.createElement('canvas')
  card.width = 1200
  card.height = 650
  function draw() {
    const g = card.getContext('2d')!
    g.fillStyle = '#f7f5ee'
    g.fillRect(0, 0, 1200, 650)
    g.fillStyle = '#292721'
    g.font = '52px SerifText'
    g.fillText('Beneath the Dial   /   My watch box', 60, 90)
    const styles = new Set(),
      tones = new Set(),
      sizes: number[] = []
    let valid = true
    root.querySelectorAll('fieldset').forEach((row, i) => {
      const [model, diam] = row.querySelectorAll('input'),
        [tone, style] = row.querySelectorAll('select')
      styles.add(style.value)
      tones.add(tone.value)
      sizes.push(+diam.value)
      if (!diam.value || !diam.validity.valid) valid = false
      const x = 220 + i * 380
      g.fillStyle = ['#232522', '#dedacf', '#245966'][tone.selectedIndex]
      g.beginPath()
      g.arc(x, 300, Math.max(30, Math.min(150, +diam.value * 2.65)), 0, Math.PI * 2)
      g.fill()
      g.strokeStyle = tone.selectedIndex === 1 ? '#222' : '#fff'
      g.lineWidth = 6
      g.beginPath()
      g.moveTo(x - 35, 278)
      g.lineTo(x, 300)
      g.lineTo(x + 40, 270)
      g.stroke()
      g.fillStyle = '#222'
      g.font = '30px Instrument'
      g.textAlign = 'center'
      g.fillText(model.value || style.value, x, 500, 340)
      g.font = '22px Mono'
      g.fillText(diam.value + ' mm · ' + tone.value + ' · ' + style.value, x, 545)
      g.textAlign = 'start'
    })
    el<HTMLButtonElement>('boxPNG').disabled = !valid
    const note = !valid
      ? 'Enter three sizes from 18 to 65 mm.'
      : styles.size === 1
        ? 'All three are ' +
          String([...styles][0]).toLowerCase() +
          ' watches. Try a ' +
          (styles.has('Dress') ? 'rugged field' : 'slim dress') +
          ' piece for contrast.'
        : tones.size === 1
          ? 'One dial palette ties these together. A different tone would give the box more range.'
          : Math.max(...sizes) - Math.min(...sizes) < 3
            ? 'Similar proportions across three dials. Try a smaller case for a quieter presence.'
            : 'Different sizes, colours and roles. Which one would you still reach for next Saturday?'
    el('critique').textContent = note
    g.font = '24px Instrument'
    g.fillText(note, 60, 610, 1080)
  }
  const fields = Array.from(root.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input,select'))
  fields.forEach((f, i) => {
    if (boxDraft[i] !== undefined) f.value = boxDraft[i]
  })
  root.oninput = () => {
    boxDraft = fields.map((f) => f.value)
    draw()
  }
  draw()
  el('boxPNG').onclick = () => {
    draw()
    const a = document.createElement('a')
    a.download = 'beneath-the-dial-box.png'
    a.href = card.toDataURL()
    a.click()
  }
})
studio('eye', 'Train your eye', ['Case edges', 'Dial printing', 'Seconds hands'], (i, root) => {
  const side = Math.random() < 0.5 ? 0 : 1
  root.innerHTML =
    '<div class="pair">' +
    repeat(2, (j) => {
      const altered = j === side
      return `<svg viewBox="-110 -110 220 220" aria-hidden="true">${i === 0 ? `<path fill="#aaa9a2" stroke="#69665f" d="${altered ? 'M-80 90Q-65 -120 4 -94Q60 -71 81 90Z' : 'M-80 90L-44 -96H42L80 90Z'}"/><path fill="#f5f1e6" d="${altered ? 'M-80 90Q-60 -24 -45 -52L-72 90Z' : 'M-80 90L-44 -96H-20L-64 90Z'}"/><path d="M-20 90L-10 -45H27L40 90" fill="#55534e"/>` : `<circle r="108" fill="#262824"/><g color="#eee" transform="translate(${i === 1 && altered ? 6 : 0} 0)">${ticks(97)}</g><text text-anchor="middle" y="-32" fill="#eee" font-size="14" letter-spacing="2">${i === 1 && altered ? 'D IA L' : 'DIAL'}</text><path d="M-42 -23L0 0L55 -28" fill="none" stroke="white" stroke-width="4"/><path class="sweep" d="M0 15V-90" stroke="#ee6a39" stroke-width="2"/>`}</svg>`
    }) +
    '</div><div><h3>' +
    ['Which edge looks softened?', 'Which print deserves a closer look?', 'Which is mechanical?'][i] +
    '</h3><div class="tabs"><button>Left</button><button>Right</button><button>Cannot tell</button></div><p role="status"></p></div>'
  root
    .querySelectorAll('button')
    .forEach(
      (b, j) =>
        (b.onclick = () =>
          (root.querySelector('p')!.textContent =
            (j === (i === 2 ? 2 : side) ? 'Exactly. ' : 'Look again. ') +
            [
              (side ? 'Right' : 'Left') +
                ' has a rounded shoulder and lost bevel. Compare with the same reference before judging polishing.',
              (side ? 'Right' : 'Left') +
                ' has an off-centre track and uneven spacing. Ask for provenance. This alone cannot prove a redial.',
              'Both hands take eight steps per second. A quartz motor can mimic a high-beat movement. Verify the calibre.',
            ][i])),
    )
  if (i === 2) {
    const animations = Array.from(root.querySelectorAll('.sweep'), (s) =>
      s.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], {
        duration: 60000,
        easing: 'steps(480)',
        iterations: Infinity,
      }),
    )
    const toggle = document.createElement('button')
    toggle.className = 'link'
    toggle.textContent = 'Pause'
    toggle.onclick = () => {
      const play = toggle.textContent === 'Play'
      animations.forEach((a) => (play ? a.play() : a.pause()))
      toggle.textContent = play ? 'Pause' : 'Play'
    }
    root.lastElementChild!.append(toggle)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) toggle.click()
    return () => animations.forEach((a) => a.cancel())
  }
})
