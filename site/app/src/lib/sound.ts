/** Tiny synthesised interface sounds. Silent until the visitor switches them on. */
let ctx: AudioContext | null = null;
let on = false;

export function soundOn(): boolean {
  return on;
}

export function setSound(value: boolean): void {
  on = value;
  if (typeof window === "undefined") return;
  if (value && !ctx) {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctor) ctx = new Ctor();
  }
  if (value) void ctx?.resume();
}

function burst(duration: number, frequency: number, gain: number, delay = 0): void {
  if (!on || !ctx) return;
  const length = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = frequency;
  filter.Q.value = 1.2;
  const volume = ctx.createGain();
  volume.gain.value = gain;
  source.connect(filter).connect(volume).connect(ctx.destination);
  source.start(ctx.currentTime + delay);
}

/** Projector tick, for hovers. */
export function tick(): void {
  burst(0.03, 2600, 0.12);
}

/** Two-part shutter, for page changes. */
export function shutter(): void {
  burst(0.05, 1400, 0.3);
  burst(0.07, 900, 0.25, 0.09);
}
