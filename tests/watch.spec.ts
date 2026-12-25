import type { Locator } from '@playwright/test'
import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { join } from 'node:path'
const activate = (el: Locator) => (test.info().project.use.hasTouch ? el.tap() : el.click())
test.beforeEach(async ({ page }) => {
  await page.route('https://beneaththedial.test/**', (route) => {
    const file = new URL(route.request().url()).pathname.slice(1) || 'index.html'
    return route.fulfill({ path: join('dist', file) })
  })
  await page.goto('/')
  await page.waitForFunction(() => document.querySelector('#stageText h3'))
})
test.afterEach(async ({ page }) => expect(await page.pageErrors()).toEqual([]))
test('collection, annotated parts and experiments', async ({ page: p }) => {
  for (const [i, name] of [
    'Submariner',
    'Speedtimer',
    'Moonphase',
    'GMT-Master II',
    'Snowflake',
    'Khaki Field',
  ].entries()) {
    await activate(p.locator('[data-watch]').nth(i))
    await expect(p.locator('h1 em')).toHaveText(name)
    await expect(p.locator('.pin')).toHaveCount(3)
    await activate(p.locator('.pin').nth(1))
    await activate(p.locator('#more'))
    await expect(p.locator('.demo')).toBeVisible()
    if ([0, 2, 3, 5].includes(i)) {
      await p.locator('.demo input').press('End')
      await expect(p.locator('.demo output')).toContainText(
        ['59 min', '', 'New moon', 'tomorrow', '', '23:00'][i],
      )
    } else {
      await activate(p.locator('#go'))
      if (i === 1) {
        await expect(p.locator('.demo output')).not.toHaveText('00:00.0')
        await activate(p.locator('#reset'))
        await expect(p.locator('.demo output')).toHaveText('00:00.0')
      } else {
        await p.locator('.demo select').selectOption('8')
        await expect(p.locator('.demo output')).toHaveText('8 steps per second')
      }
    }
    await expect(p.locator('dialog')).not.toBeVisible()
  }
  await activate(p.locator('#next'))
  await expect(p.locator('h1 em')).toHaveText('Submariner')
  await activate(p.locator('#prev'))
  await expect(p.locator('h1 em')).toHaveText('Khaki Field')
})
test('wind, run down, change regulator and enable rain', async ({ page: p }) => {
  await activate(p.locator('#rain'))
  await expect(p.locator('#rain')).toHaveAttribute('aria-pressed', 'true')
  await activate(p.locator('#rain'))
  await activate(p.locator('#drain'))
  await expect(p.locator('#reserve')).toHaveText('Stopped')
  await activate(p.locator('#turn'))
  await expect(p.locator('#reserve')).toHaveText('20%')
  await activate(p.locator('#pause'))
  const balance = p.locator('#machine [data-wheel=balance]')
  const first = await balance.getAttribute('transform')
  await expect.poll(() => balance.getAttribute('transform')).not.toBe(first)
  await activate(p.locator('#slow'))
  await activate(p.getByRole('button', { name: 'Escapement', exact: true }))
  await expect(p.locator('#labText h3')).toContainText('tooth')
  await activate(p.locator('#kinds button').nth(1))
  await expect(p.locator('#comparison')).toContainText('QUARTZ')
  await activate(p.locator('#kinds button').last())
  await expect(p.locator('#comparison')).toContainText('SPRING DRIVE')
})
test('assemble, persist, link to part, download record', async ({ page: p }) => {
  await p.goto('/#bench/04/pallet-stones')
  await expect(p.locator('#definition')).toContainText('red faces')
  await activate(p.locator('#view'))
  await expect(p.locator('#assembly')).toHaveClass('explode')
  await activate(p.locator('#fit'))
  await p.goto('/')
  await p.reload()
  await expect(p.locator('#stageText')).toContainText('Balance assembly')
  for (let i = 0; i < 3; i++) await activate(p.locator('#fit'))
  await expect(p.locator('#result')).toBeVisible()
  await expect(p.locator('#fit')).toBeDisabled()
  await expect(p.locator('#daily')).toHaveText('+22 s/d')
  const weight = p.locator('.weights circle').last()
  const radius = Number(await weight.getAttribute('cx'))
  await p.locator('#adjust').press('Home')
  expect(Number(await weight.getAttribute('cx'))).toBeGreaterThan(radius)
  await expect(p.locator('#daily')).toHaveText('-22 s/d')
  for (let i = 0; i < 20; i++) await p.locator('#adjust').press('ArrowRight')
  await expect(p.locator('#daily')).toHaveText('-2 s/d')
  await activate(p.locator('#plus'))
  await expect(p.locator('#daily')).toHaveText('-1 s/d')
  const download = p.waitForEvent('download')
  await activate(p.locator('#fit'))
  expect((await download).suggestedFilename()).toBe('beneath-the-dial-001.png')
  await activate(p.locator('#undo'))
  await expect(p.locator('#stageText')).toContainText('Mainplate')
})
test('search, guide and timeline', async ({ page: p }) => {
  await activate(p.locator('#search'))
  await p.locator('#query').fill('magnetism')
  await activate(p.locator('#matches button').first())
  await expect(p.locator('details[open] summary')).toContainText('Magnetism')
  await activate(p.locator('#topics button').nth(4))
  await p.locator('#year').press('End')
  await expect(p.locator('#epoch')).toContainText('2026')
  await activate(p.locator('#topics button').last())
  await expect(p.locator('.atlas h3')).toHaveCount(6)
})
test('no horizontal overflow or clipped controls', async ({ page: p }) => {
  for (const width of [320, 375, 412, 760, 768, 951, 1080, 1366, 1680, 2100]) {
    await p.setViewportSize({ width, height: 850 })
    expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    expect(
      await p
        .locator('.tag')
        .evaluateAll((els) => els.every((el) => el.getBoundingClientRect().right <= innerWidth)),
    ).toBeTruthy()
  }
})
test('automated accessibility checks', async ({ page }) => {
  const r = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(r.violations.map((v) => [v.id, ...v.nodes.slice(0, 3).map((n) => n.target)])).toEqual([])
})
test('dive bezel, speed and hidden moons', async ({ page: p }) => {
  await activate(p.locator('[data-action=click]'))
  await expect(p.locator('.demo output')).toContainText('15.5 min')
  await activate(p.locator('[data-action=align]'))
  await expect(p.locator('.bezel')).toHaveAttribute('transform', 'rotate(60)')
  await activate(p.locator('[data-demo="1"]'))
  await activate(p.locator('[data-action=sample]'))
  await expect(p.locator('.feedback')).toContainText('120.0 km/h')
  await activate(p.locator('[data-demo="2"]'))
  await activate(p.locator('[data-action=reveal]'))
  await expect(p.locator('.cover')).toHaveClass(/lifted/)
  await expect(p.locator('.disc>path')).toHaveCount(59)
  await activate(p.locator('[data-action=day]'))
  await expect(p.locator('.demo output')).toContainText('Day 16')
})
test('loupe can hold each phase at every rate', async ({ page: p }) => {
  await activate(p.locator('#path button').nth(3))
  for (const [i, value] of ['18000', '19800', '28800', '36000'].entries()) {
    await p.locator('#rate').selectOption(value)
    const button = p.locator('#loupe button').nth(i)
    await activate(button)
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(p.locator('#pause')).toHaveText('Play')
  }
  await activate(p.locator('#listen'))
  await expect(p.locator('#listen')).toHaveText('Beat on')
  await activate(p.locator('#pause'))
  await activate(p.locator('#slow'))
  const wheel = p.locator('.escape'),
    angle = await wheel.getAttribute('transform')
  await expect.poll(() => wheel.getAttribute('transform')).not.toBe(angle)
})
test('builder, fit, hands, calendar, water and atlas', async ({ page: p }) => {
  const choose = (n: number) => activate(p.locator('#studies button').nth(n))
  await activate(p.locator('#quantity button').last())
  await p.locator('#ritual').selectOption({ index: 1 })
  await p.locator('#budget').selectOption({ index: 1 })
  await expect(p.locator('#picks h3')).toHaveCount(3)
  await p.locator('#wrist').press('Home')
  await activate(p.locator('#fitLink'))
  await expect(p.locator('#verdict')).toContainText('overhang')
  await p.locator('#fitWrist').press('End')
  await expect(p.locator('#verdict')).toContainText('clearance')
  await choose(2)
  await p.locator('#hands').selectOption('Breguet')
  await expect(p.locator('#decodeText')).toContainText('open circle')
  await choose(3)
  await expect(p.locator('#risk')).toContainText('Avoid quick-set')
  await activate(p.locator('#midnight'))
  await expect(p.locator('#calendar')).toHaveText('25')
  await choose(4)
  await activate(p.locator('.water').nth(2))
  await expect(p.locator('#use')).toContainText('diving designation')
  await expect(p.locator('.years button')).toHaveCount(10)
  await expect(p.locator('.atlas details')).toHaveCount(12)
  await activate(p.locator('.atlas summary').nth(1))
  await expect(p.locator('.atlas details').nth(1).locator('p')).toBeVisible()
})
test('parts snap into place and the stack exposes each layer', async ({ page: p }) => {
  const grip = p.locator('.grip')
  await p.locator('#bench').scrollIntoViewIfNeeded()
  if (test.info().project.use.hasTouch) {
    for (let n = 0; n < 5; n++) await grip.press('ArrowRight')
    for (let n = 0; n < 4; n++) await grip.press('ArrowDown')
  } else {
    const target = await p.locator('.socket').boundingBox()
    const from = await grip.boundingBox()
    await p.mouse.move(from!.x + 19, from!.y + 19)
    await p.mouse.down()
    await p.mouse.move(target!.x + 19, target!.y + 19, { steps: 8 })
    await p.mouse.up()
  }
  await expect(p.locator('#stageText')).toContainText('Winding system')
  await activate(p.locator('#view'))
  await p.locator('#assembly [data-layer="0"]').focus()
  await expect(p.locator('#inspect')).toContainText('Mainplate')
})
test('timing diagnostics update the model and ink trace', async ({ page: p }) => {
  await p.goto('/#bench/08/complete')
  await activate(p.locator('#diagnostics summary'))
  const old = await p.locator('#result canvas').evaluate((c) => (c as HTMLCanvasElement).toDataURL())
  await p.locator('#error').press('End')
  await p.locator('#amplitude').press('Home')
  await expect(p.locator('#gap')).toHaveText('2.0 ms')
  await expect(p.locator('#swing')).toHaveText('185°')
  expect(
    await p.locator('#result canvas').evaluate((c) => (c as HTMLCanvasElement).toDataURL()),
  ).not.toBe(old)
})

test('a quarter turn advances 30 clicks and cannot be reversed', async ({ page: p }) => {
  await p.locator('.demo svg').scrollIntoViewIfNeeded()
  await p.locator('.demo svg').evaluate((face) => {
    const bounds = face.getBoundingClientRect(),
      r = bounds.width * 0.42
    function fire(type: string, theta: number) {
      const event = new PointerEvent(type, {
        pointerId: 1,
        clientX: bounds.x + bounds.width / 2 + r * Math.sin(theta),
        clientY: bounds.y + bounds.height / 2 - r * Math.cos(theta),
      })
      face.dispatchEvent(event)
    }
    // Synthetic pointer events have no native pointer capture.
    face.setPointerCapture = () => {}
    face.hasPointerCapture = () => true
    fire('pointerdown', 0)
    for (let i = 1; i <= 15; i++) fire('pointermove', (-i * 1.58) / 15)
    for (let i = 14; i >= 0; i--) fire('pointermove', (-i * 1.58) / 15)
  })
  await expect(p.locator('.feedback')).toContainText('30 / 120')
  await expect(p.locator('.demo output')).toContainText('Bezel reads 30 min')
})

test('beat transients follow the simulation clock, quarter speed and silence', async ({ page: p }) => {
  await p.evaluate(() => {
    const original = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function () {
      document.body.dataset.beats = String(Number(document.body.dataset.beats || 0) + 1)
      original.call(this)
    }
  })
  await activate(p.locator('#magnify'))
  await p.locator('#rate').selectOption('36000')
  await activate(p.locator('#listen'))
  await activate(p.locator('#pause'))
  const beats = () => p.evaluate(() => Number(document.body.dataset.beats || 0))
  await expect.poll(beats).toBeGreaterThanOrEqual(4)
  await activate(p.locator('#slow'))
  const slowStart = await beats()
  await p.waitForTimeout(900)
  const slowCount = (await beats()) - slowStart
  expect(slowCount).toBeGreaterThanOrEqual(1)
  expect(slowCount).toBeLessThanOrEqual(4)
  await activate(p.locator('#kinds button').nth(2))
  const silentStart = await beats()
  await p.waitForTimeout(500)
  expect(await beats()).toBe(silentStart)
  await activate(p.locator('#kinds button').nth(1))
  await activate(p.locator('#slow'))
  const quartzStart = await beats()
  await expect.poll(beats).toBeGreaterThan(quartzStart)
})
test('brand, tactile sounds, lume and finishing', async ({ page: p }) => {
  await expect(p).toHaveTitle(/Beneath the Dial/)
  await expect(p.locator('[property="og:image"]')).toHaveAttribute('content', /share.png/)
  await activate(p.locator('#clicks'))
  await activate(p.locator('#night'))
  await expect(p.locator('#glow svg')).toBeVisible()
  await activate(p.locator('[data-watch]').nth(2))
  await expect(p.locator('#lumeNote')).toContainText('No luminous')
  await activate(p.locator('#finish summary'))
  await p.locator('#finish input').press('End')
  await expect(p.locator('#shine0')).toHaveAttribute('offset', '1')
  await activate(p.locator('#finish .tabs button').last())
  await expect(p.locator('#stripes')).toHaveCount(1)
})
test('calendar program, gravity, automatic direction', async ({ page: p }) => {
  await activate(p.locator('#computing summary'))
  await expect(p.locator('#month')).toContainText('28 days')
  await activate(p.locator('#leap'))
  await expect(p.locator('#month')).toContainText('29 days')
  await activate(p.locator('#computing .tabs button').nth(1))
  await activate(p.locator('#spin'))
  await expect(p.locator('#bias')).toContainText('0 average')
  await p.locator('#position').selectOption({ index: 4 })
  await expect(p.locator('#bias')).toContainText('2 average')
  await activate(p.locator('#computing .tabs button').nth(2))
  await activate(p.locator('#left'))
  await activate(p.locator('#right'))
  await expect(p.locator('#ratchet')).toHaveAttribute('transform', 'rotate(36)')
})
test('resolve each simulated fault', async ({ page: p }) => {
  await activate(p.locator('#faults summary'))
  await p.locator('#repair').press('End')
  await expect(p.locator('#solution')).toContainText('Coils separate')
  await activate(p.locator('#faults .tabs button').nth(1))
  await activate(p.locator('#limp'))
  await p.locator('#repair').evaluate((n) => {
    ;(n as HTMLInputElement).value = '50'
    n.dispatchEvent(new Event('input'))
  })
  await expect(p.locator('#solution')).toContainText('Equal intervals')
  await activate(p.locator('#faults .tabs button').last())
  await activate(p.locator('#wrong'))
  await expect(p.locator('#solution')).toContainText('cannot replace')
  await activate(p.locator('#service'))
  await expect(p.locator('#solution')).toContainText('lubricant')
})
test('physical scale, box critique, eye training', async ({ page: p }) => {
  await activate(p.locator('#studies button').nth(1))
  await activate(p.locator('#calibrate summary'))
  await activate(p.locator('#match'))
  await activate(p.locator('#actual button').last())
  expect(await p.locator('#physical').evaluate((n) => n.clientWidth + 8)).toBeCloseTo(166, 0)
  await activate(p.locator('#boxLab summary'))
  await expect(p.locator('#critique')).toContainText('sport')
  await p.locator('#boxLab select').nth(1).selectOption('Dress')
  await expect(p.locator('#critique')).toContainText('palette')
  await activate(p.locator('#boxLab summary'))
  await expect(p.locator('#critique')).toHaveCount(0)
  await activate(p.locator('#boxLab summary'))
  await expect(p.locator('#boxLab select').nth(1)).toHaveValue('Dress')
  const saved = p.waitForEvent('download')
  await activate(p.locator('#boxPNG'))
  expect((await saved).suggestedFilename()).toContain('box.png')
  await activate(p.locator('#eye summary'))
  for (let i = 0; i < 3; i++) {
    await activate(p.locator('#eye>.studio>.tabs button').nth(i))
    await activate(p.locator('#eye .pair+div button').nth(2))
    await expect(p.locator('#eye [role=status]')).not.toBeEmpty()
  }
})
test('mic denial and ear test', async ({ page: p }) => {
  await p.evaluate(() =>
    Object.defineProperty(navigator, 'mediaDevices', {
      value: { getUserMedia: () => Promise.reject(new Error('denied')) },
    }),
  )
  await activate(p.locator('#listenLab summary'))
  await activate(p.locator('#mic'))
  await expect(p.locator('#reading')).toContainText('unavailable')
  await activate(p.locator('#listenLab>.studio>.tabs button').last())
  await activate(p.locator('#sample'))
  await activate(p.locator('#listenLab .specimen button').last())
  await expect(p.locator('#guess')).toHaveText(/Correct|Listen again/)
  await activate(p.locator('#another'))
  await expect(p.locator('#guess')).toContainText('begin')
})
for (const hz of [1, 5, 5.5, 6, 8, 10])
  test('detect ' + hz + ' Hz and release microphone', async ({ page: p }) => {
    await p.evaluate((hz) => {
      Object.defineProperty(navigator, 'mediaDevices', {
        value: {
          async getUserMedia() {
            const ac = new AudioContext()
            const dest = ac.createMediaStreamDestination(),
              s = ac.createBufferSource()
            const buffer = ac.createBuffer(1, ac.sampleRate * 7, ac.sampleRate)
            for (let t = 0.45; t < 7; t += 1 / hz)
              for (let j = 0; j < 500; j++)
                buffer.getChannelData(0)[Math.floor(t * ac.sampleRate) + j] =
                  0.5 * Math.sin(j * 0.32) * Math.exp(-j / 80)
            s.buffer = buffer
            s.connect(dest)
            await ac.resume()
            s.start()
            Object.assign(window, { track: dest.stream.getAudioTracks()[0] })
            return dest.stream
          },
        },
      })
    }, hz)
    await activate(p.locator('#listenLab summary'))
    await activate(p.locator('#mic'))
    await expect(p.locator('#reading')).toContainText(
      hz === 1 ? '1 Hz quartz' : (hz * 3600).toLocaleString('en-US'),
      { timeout: 6500 },
    )
    await activate(p.locator('#listenLab summary'))
    await p.waitForFunction(() => Reflect.get(window, 'track').readyState === 'ended')
  })

test('search opens the exact studio lesson', async ({ page: p }) => {
  await activate(p.locator('#search'))
  await p.locator('#query').fill('Tourbillon')
  await activate(p.locator('#matches button').filter({ hasText: 'Tourbillon' }).first())
  await expect(p.locator('#computing .tabs button').nth(1)).toHaveAttribute('aria-pressed', 'true')
  await expect(p.locator('#computing .specimen')).toBeVisible()
})
test('open studios and lights out pass automated accessibility checks', async ({ page }) => {
  for (const id of ['night', 'finish', 'computing', 'listenLab', 'faults', 'eye', 'boxLab'])
    await activate(page.locator('#' + id + (id === 'night' ? '' : ' summary')))
  const r = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(r.violations.map((v) => [v.id, ...v.nodes.map((n) => n.target)])).toEqual([])
})
test('silence times out and releases the microphone', async ({ page: p }) => {
  await p.evaluate(() =>
    Object.defineProperty(navigator, 'mediaDevices', {
      value: {
        async getUserMedia() {
          const ac = new AudioContext()
          const dest = ac.createMediaStreamDestination()
          Object.assign(window, { track: dest.stream.getAudioTracks()[0] })
          return dest.stream
        },
      },
    }),
  )
  await activate(p.locator('#listenLab summary'))
  await activate(p.locator('#mic'))
  await expect(p.locator('#reading')).toContainText('No steady cadence', { timeout: 19000 })
  expect(await p.evaluate(() => Reflect.get(window, 'track').readyState)).toBe('ended')
})
test('both balances move independently of workshop amplitude', async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: 'no-preference' })
  await activate(p.locator('#computing summary'))
  await activate(p.locator('#computing .tabs button').nth(1))
  await activate(p.locator('#faults summary'))
  await p.waitForFunction(
    () =>
      ['tourBalance', 'faultBalance'].every(
        (id) =>
          Number.parseFloat(document.getElementById(id)?.getAttribute('transform')?.slice(7) ?? '0') !==
          0,
      ),
    undefined,
    { timeout: 3500 },
  )
  await expect(p.locator('#swing')).toHaveText('260°')
  expect(
    await p.evaluate(() => {
      const ids = Array.from(document.querySelectorAll('[id]'), (n) => n.id)
      return ids.filter((id, i) => ids.indexOf(id) !== i)
    }),
  ).toEqual([])
})
