let ctx: AudioContext | null = null;

/** Synthesises one strike of a Tibetan singing bowl. Paired, slightly detuned partials create the slow beating. */
export function strikeBowl(base = 174, volume = 0.5): () => void {
  ctx ??= new AudioContext();
  void ctx.resume();
  const audio = ctx;
  const now = audio.currentTime;
  const out = audio.createGain();
  out.gain.value = volume;
  out.connect(audio.destination);
  const partials: [number, number, number][] = [[1, 0.5, 11], [2.74, 0.24, 7.5], [5.18, 0.1, 4], [8.1, 0.04, 1.8]];
  for (const [ratio, amp, decay] of partials) {
    for (const detune of [0, 0.9 * Math.sqrt(ratio)]) {
      const osc = audio.createOscillator();
      const g = audio.createGain();
      osc.frequency.value = base * ratio + detune;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(amp / 2, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(g).connect(out);
      osc.start(now);
      osc.stop(now + decay + 0.1);
    }
  }
  return () => out.gain.setTargetAtTime(0, audio.currentTime, 0.25);
}
