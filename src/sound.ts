let audio: AudioContext | undefined,
  enabled = false,
  last = -1
const toggle = document.querySelector<HTMLButtonElement>('#clicks')!
export function pulse(ctx: AudioContext, frequency: number, time: number, gain = 0.07) {
  const osc = ctx.createOscillator(),
    volume = ctx.createGain()
  osc.frequency.setValueAtTime(frequency, time)
  osc.frequency.exponentialRampToValueAtTime(frequency * 0.48, time + 0.03)
  volume.gain.setValueAtTime(gain, time)
  volume.gain.exponentialRampToValueAtTime(0.00001, time + 0.045)
  osc.connect(volume).connect(ctx.destination)
  osc.start(time)
  osc.stop(time + 0.05)
}
export function sound(key: 'block' | 'bezel' | 'seat' | 'wind') {
  if (!enabled || !audio || document.hidden) return
  const now = audio.currentTime
  if (now - last < (key === 'block' ? 0.12 : 0.023)) return
  last = now
  const notes = {
    block: [240],
    bezel: [3600, 2200],
    wind: [2700, 3300, 2900, 3500],
    seat: [860, 1820, 1100],
  }
  const ctx = audio
  notes[key].forEach((f, i) => pulse(ctx, f, now + i * (key === 'wind' ? 0.029 : 0.009)))
}
toggle.onclick = () => {
  audio ??= new AudioContext()
  void audio.resume()
  enabled = !enabled
  toggle.textContent = enabled ? 'Clicks on' : 'Clicks off'
  toggle.setAttribute('aria-pressed', String(enabled))
  sound('bezel')
}
