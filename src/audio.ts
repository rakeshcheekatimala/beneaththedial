// A rolling noise bed under two independent layers of filtered droplets.
export function rain(toggle: HTMLButtonElement) {
  let context: AudioContext | undefined,
    master: GainNode,
    enabled = false,
    timer = 0
  function init() {
    const ac = new AudioContext()
    context = ac
    master = ac.createGain()
    master.gain.value = 0
    master.connect(ac.destination)
    for (const [seconds, freq, gain, pan] of [
      [11, 460, 0.155, 0],
      [13, 2300, 0.045, -0.55],
      [17, 3900, 0.032, 0.55],
    ]) {
      const buffer = ac.createBuffer(1, ac.sampleRate * seconds, ac.sampleRate)
      const data = buffer.getChannelData(0)
      let drops = 0
      for (let i = 0; i < data.length; i++) {
        if (Math.random() < 18 / ac.sampleRate) drops += Math.random() * 0.9
        drops *= 0.998
        data[i] = (Math.random() * 2 - 1) * (0.55 + drops)
      }
      const source = ac.createBufferSource(),
        filter = ac.createBiquadFilter(),
        level = ac.createGain(),
        stereo = ac.createStereoPanner()
      source.buffer = buffer
      source.loop = true
      stereo.pan.value = pan
      filter.type = pan ? 'bandpass' : 'lowpass'
      filter.frequency.value = freq
      filter.Q.value = 0.65
      level.gain.value = gain
      source.connect(filter).connect(level).connect(stereo).connect(master)
      source.start()
    }
  }
  function sync() {
    if (!context) return
    clearTimeout(timer)
    const on = enabled && !document.hidden
    if (on) void context.resume()
    const now = context.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setTargetAtTime(on ? 1 : 0, now, on ? 0.35 : 0.12)
    if (!on) timer = window.setTimeout(() => context?.suspend(), 750)
  }
  toggle.onclick = () => {
    if (!context) init()
    enabled = !enabled
    toggle.setAttribute('aria-label', enabled ? 'Rain on' : 'Rain off')
    toggle.setAttribute('aria-pressed', String(enabled))
    toggle.querySelector('#rainState')!.textContent = enabled ? 'on' : 'off'
    sync()
  }
  document.addEventListener('visibilitychange', sync)
}

// Short decaying impacts model the unlocking, impulse and landing sounds.
// One clock drives both drawing and sound, with no independent interval timer.
export function beatSound(button: HTMLButtonElement) {
  let ac: AudioContext | undefined,
    on = false
  let buffers: AudioBuffer[] = []
  button.onclick = () => {
    if (!ac) {
      ac = new AudioContext()
      const ctx = ac
      buffers = [2450, 3150, 1250].map((hz, index) => {
        const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.047), ctx.sampleRate)
        const data = buffer.getChannelData(0)
        for (const [delay, gain] of index === 2
          ? [
              [0, 0.075],
              [0.007, 0.03],
            ]
          : [
              [0, 0.08],
              [0.003, 0.05],
              [0.009, 0.12],
            ]) {
          for (let i = Math.round(delay * ctx.sampleRate); i < data.length; i++) {
            const t = i / ctx.sampleRate - delay,
              a = t * hz * Math.PI * 2
            data[i] +=
              gain *
              Math.exp(-t * 260) *
              (Math.sin(a) + 0.45 * Math.sin(1.53 * a) + 0.7 * (Math.random() - 0.5))
          }
        }
        return buffer
      })
    }
    on = !on
    if (on) void ac.resume()
    else void ac.suspend()
    button.textContent = on ? 'Beat on' : 'Beat off'
    button.setAttribute('aria-pressed', String(on))
  }
  return (n: number, quartz = false) => {
    if (!on || !ac || document.hidden) return
    const source = ac.createBufferSource()
    source.buffer = buffers[quartz ? 2 : n % 2]
    source.connect(ac.destination)
    source.start()
  }
}
