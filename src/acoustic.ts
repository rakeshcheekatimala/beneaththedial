import { el, studio } from './studio'
import { pulse } from './sound'
const rates = [1, 5, 5.5, 6, 8, 10]
const name = (hz: number) => (hz === 1 ? '1 Hz quartz' : (hz * 3600).toLocaleString('en-US') + ' vph')
export function classify(times: number[]) {
  const gaps = times.slice(1).map((t, i) => t - times[i])
  if (gaps.length < 4) return 0
  const median = [...gaps].sort((a, b) => a - b)[Math.floor(gaps.length / 2)]
  return (
    rates.find(
      (hz) =>
        Math.abs(median * hz - 1) < 0.038 &&
        gaps.filter((g) => Math.abs(g * hz - 1) < 0.075).length >= 0.78 * gaps.length,
    ) || 0
  )
}
studio('listenLab', 'Listen to your watch', ['Microphone', 'Blind ear test'], (i, root) => {
  let ctx: AudioContext | undefined,
    stream: MediaStream | undefined,
    serial = 0,
    timer = 0,
    processor: AudioWorkletNode | undefined
  function stop() {
    serial++
    clearTimeout(timer)
    processor?.disconnect()
    processor?.port.close()
    stream?.getTracks().forEach((t) => t.stop())
    stream = undefined
    if (ctx) void ctx.close()
    ctx = undefined
  }
  if (i) {
    const options = [1, 5.5, 8, 10]
    let answer = -1,
      played = false
    root.innerHTML = `<div><h3>Which rhythm?</h3><p>Four seconds, one movement. Count the pulses in a second or listen for the spaces between them.</p><button class="pill" id="sample">Play sample</button> <button class="link" id="another">New round</button></div><div><div class="tabs">${options.map((h) => '<button>' + name(h) + '</button>').join('')}</div><p role="status" id="guess"></p></div>`
    const choices = root.querySelectorAll<HTMLButtonElement>('.tabs button')
    function round() {
      stop()
      played = false
      answer = (answer + 1 + Math.floor(Math.random() * (answer === -1 ? 4 : 3))) % 4
      el('guess').textContent = 'Play the sample to begin.'
      choices.forEach((b) => (b.disabled = true))
    }
    round()
    el('another').onclick = round
    el('sample').onclick = () => {
      stop()
      ctx = new AudioContext()
      const playing = ctx
      void ctx.resume().catch(() => {
        if (ctx === playing) el('guess').textContent = 'Audio unavailable. Try again.'
      })
      const hz = options[answer]
      for (let j = 0; j < hz * 4; j++)
        pulse(ctx, hz === 1 ? 1200 : j % 2 ? 2900 : 2400, ctx.currentTime + 0.05 + j / hz)
      choices.forEach((b) => (b.disabled = false))
      played = true
      el('guess').textContent = 'Choose a rhythm.'
    }
    choices.forEach(
      (b, j) =>
        (b.onclick = () => {
          if (played) {
            el('guess').textContent =
              j === answer
                ? 'Correct. ' + name(options[j]) + ' gives ' + options[j] + ' pulses per second.'
                : 'Listen again. That choice is ' +
                  (options[j] > options[answer] ? 'faster.' : 'slower.')
          }
        }),
    )
    return stop
  }
  root.innerHTML =
    '<div><canvas width="640" height="205" aria-label="Detected transients over six seconds"></canvas><p id="reading" role="status">Waiting for a signal.</p></div><div><h3>Find the beat.</h3><p>Turn off other sounds. Hold the watch close to the microphone in a quiet room. A repeated tap or background rhythm can fool this estimate.</p><button class="pill" id="mic">Listen for 15 seconds</button><p>Processed here only. No recording or upload. This estimates cadence, not accuracy.</p></div>'
  const button = el('mic'),
    status = el('reading'),
    g = root.querySelector('canvas')!.getContext('2d')!
  function paint(now: number, times: number[]) {
    g.fillStyle = '#292b28'
    g.fillRect(0, 0, 640, 205)
    for (let j = 0; j < 7; j++) {
      g.fillStyle = '#50514f'
      g.fillRect(20 + j * 100, 20, 1, 165)
    }
    g.fillStyle = '#ff976e'
    for (const t of times) g.fillRect(620 - (now - t) * 100, 45, 3, 115)
  }
  paint(0, [])
  function finish(message: string) {
    stop()
    button.textContent = 'Listen for 15 seconds'
    status.textContent = message
  }
  button.onclick = async () => {
    if (ctx) {
      finish('Stopped.')
      return
    }
    const token = ++serial
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw Error()
      ctx = new AudioContext()
      void ctx.resume().catch(() => {
        if (token === serial) finish('Audio unavailable. Try again.')
      })
      button.textContent = 'Stop listening'
      status.textContent = 'Waiting for microphone permission…'
      const live = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, autoGainControl: false, noiseSuppression: false },
      })
      if (token !== serial) {
        live.getTracks().forEach((t) => t.stop())
        return
      }
      stream = live
      const filter = ctx.createBiquadFilter()
      filter.type = 'highpass'
      filter.frequency.value = 850
      // Keep PCM on the audio thread. Only pulse timestamps leave the processor.
      const moduleURL = URL.createObjectURL(
        new Blob(
          [
            `
 class Detector extends AudioWorkletProcessor {
  constructor(){super();this.floor=.00001;this.peak=0;this.last=-1;this.count=0;this.times=[]}
  process(inputs){
   const data=inputs[0][0]
   if(!data)return true
   for(const a of data){
    const now=this.count++/sampleRate
    this.floor+=.0006*(Math.abs(a)-this.floor)
    this.peak=Math.max(this.peak*.9998,Math.abs(a))
    if(now>.2&&now-this.last>.072&&Math.abs(a)>Math.max(.0005,this.floor*7,this.peak*.32)){
     this.times.push(now);this.last=now
    }
   }
   if(this.count%2048<data.length){
    const now=this.count/sampleRate
    this.times=this.times.filter(t=>now-t<6)
    this.port.postMessage({times:this.times,now})
   }
   return true
  }
 }
 registerProcessor('watch-pulses',Detector)
 `,
          ],
          { type: 'text/javascript' },
        ),
      )
      try {
        await ctx.audioWorklet.addModule(moduleURL)
      } finally {
        URL.revokeObjectURL(moduleURL)
      }
      if (token !== serial) return
      processor = new AudioWorkletNode(ctx, 'watch-pulses')
      ctx.createMediaStreamSource(live).connect(filter).connect(processor)
      processor.connect(ctx.destination)
      let reading = 'Listening…'
      status.textContent = reading
      processor.port.onmessage = ({ data: { now, times } }) => {
        paint(now, times)
        const hz = classify(times)
        const next = hz ? 'Estimated cadence · ' + name(hz) : 'Listening for a steady rhythm…'
        if (next !== reading) status.textContent = reading = next
      }
      timer = window.setTimeout(
        () =>
          finish(
            reading.startsWith('Estimated') ? reading : 'No steady cadence. Move closer and try again.',
          ),
        15000,
      )
      live.getAudioTracks()[0].onended = () => {
        if (token === serial) finish('Microphone disconnected.')
      }
    } catch {
      if (token === serial)
        finish('Microphone unavailable. Check permission and HTTPS, or try the ear test.')
    }
  }
  const hide = () => {
    if (document.hidden && ctx) finish('Stopped.')
  }
  document.addEventListener('visibilitychange', hide)
  return () => {
    stop()
    document.removeEventListener('visibilitychange', hide)
  }
})
