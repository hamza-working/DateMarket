/**
 * Tiny synthesized sound effects (Web Audio). No audio files, no music.
 * Everything is generated in the browser at very low volume and only after the visitor
 * presses the sound button (browsers block audio before a user gesture anyway).
 */
export type Effect = "wind" | "rustle" | "chime" | "chimeHigh" | "tick" | "warm";

export interface Sfx {
  /** Must be called from a click/tap handler: creates and resumes the audio context. */
  unlock: () => void;
  play: (effect: Effect) => void;
  dispose: () => void;
}

const MASTER_VOLUME = 0.5;

function makeNoise(ctx: AudioContext): AudioBuffer {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

export function createSfx(): Sfx {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let noise: AudioBuffer | null = null;

  const ensure = (): AudioContext | null => {
    if (typeof window === "undefined" || typeof window.AudioContext === "undefined") return null;
    if (!ctx) {
      ctx = new window.AudioContext();
      master = ctx.createGain();
      master.gain.value = MASTER_VOLUME;
      master.connect(ctx.destination);
      noise = makeNoise(ctx);
    }
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  };

  /** Filtered noise burst with an attack/release envelope. */
  const burst = (c: AudioContext, at: number, opts: { type: BiquadFilterType; from: number; to: number; q: number; peak: number; attack: number; release: number }) => {
    if (!noise || !master) return;
    const src = c.createBufferSource();
    src.buffer = noise;
    const filter = c.createBiquadFilter();
    filter.type = opts.type;
    filter.Q.value = opts.q;
    filter.frequency.setValueAtTime(opts.from, at);
    filter.frequency.exponentialRampToValueAtTime(opts.to, at + opts.attack + opts.release);
    const gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(opts.peak, at + opts.attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + opts.attack + opts.release);
    src.connect(filter).connect(gain).connect(master);
    src.start(at, Math.random() * 0.8);
    src.stop(at + opts.attack + opts.release + 0.05);
  };

  /** Soft bell: a fundamental plus two quiet overtones with a long decay. */
  const bell = (c: AudioContext, at: number, freq: number, peak = 0.05, decay = 1.8) => {
    if (!master) return;
    for (const [mult, level] of [[1, 1], [2.01, 0.3], [3.02, 0.12]] as const) {
      const osc = c.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq * mult;
      const gain = c.createGain();
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(peak * level, at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + decay / mult);
      osc.connect(gain).connect(master);
      osc.start(at);
      osc.stop(at + decay / mult + 0.05);
    }
  };

  const play = (effect: Effect) => {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime + 0.02;
    switch (effect) {
      case "wind":
        burst(c, t, { type: "bandpass", from: 280, to: 900, q: 0.7, peak: 0.07, attack: 0.6, release: 1.2 });
        break;
      case "rustle":
        for (let i = 0; i < 14; i++) {
          burst(c, t + i * 0.055 + Math.random() * 0.03, { type: "highpass", from: 3200, to: 4200, q: 0.5, peak: 0.012 + Math.random() * 0.02, attack: 0.012, release: 0.05 });
        }
        break;
      case "chime":
        bell(c, t, 523.25);
        bell(c, t + 0.14, 659.25, 0.04);
        break;
      case "chimeHigh":
        bell(c, t, 587.33);
        bell(c, t + 0.14, 783.99, 0.04);
        break;
      case "tick":
        bell(c, t, 1318.5, 0.03, 0.12);
        break;
      case "warm":
        bell(c, t, 261.63, 0.05, 2.4);
        bell(c, t + 0.1, 329.63, 0.04, 2.4);
        bell(c, t + 0.2, 392, 0.035, 2.6);
        break;
    }
  };

  return {
    unlock: () => {
      ensure();
    },
    play,
    dispose: () => {
      if (ctx) void ctx.close();
      ctx = null;
      master = null;
      noise = null;
    },
  };
}
