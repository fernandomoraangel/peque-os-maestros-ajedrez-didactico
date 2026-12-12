// Discreet sound effects (generated with ElevenLabs, stored in public/sounds/).
// Falls back to the gentle procedural Web Audio synth if a sample cannot be loaded.

type SfxName = 'move' | 'capture' | 'star' | 'check' | 'celebration' | 'try-again';

/** Master level: keep everything soft and in the background. */
const MASTER_VOLUME = 0.35;

/** Per-effect balance on top of the master level (files are peak-normalized to -6 dB). */
const SFX_VOLUME: Record<SfxName, number> = {
  move: 0.9,
  capture: 0.85,
  star: 0.6,
  check: 0.7,
  celebration: 0.75,
  'try-again': 0.6,
};

const SFX_NAMES = Object.keys(SFX_VOLUME) as SfxName[];

class SoundManager {
  private ctx: AudioContext | null = null;
  private buffers = new Map<SfxName, AudioBuffer>();
  private failed = new Set<SfxName>();
  private loading: Promise<void> | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx) this.preload(this.ctx);
    return this.ctx;
  }

  /** Fetch and decode every sample once (first sound triggers it; it is a user gesture). */
  private preload(ctx: AudioContext): void {
    if (this.loading) return;
    this.loading = Promise.all(
      SFX_NAMES.map(async (name) => {
        try {
          const res = await fetch(`/sounds/${name}.mp3`);
          if (!res.ok) throw new Error(String(res.status));
          const buf = await ctx.decodeAudioData(await res.arrayBuffer());
          this.buffers.set(name, buf);
        } catch {
          this.failed.add(name);
        }
      })
    ).then(() => undefined);
  }

  /**
   * Play a sample, or the synth fallback if it failed to load. While samples are
   * still loading, it plays as soon as they are ready (only if that is quick).
   */
  private playSample(name: SfxName, synthFallback: () => void): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const play = (buf: AudioBuffer) => {
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      gain.gain.value = MASTER_VOLUME * SFX_VOLUME[name];
      src.buffer = buf;
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    };
    const buf = this.buffers.get(name);
    if (buf) return play(buf);
    if (this.failed.has(name) || !this.loading) return synthFallback();
    const requestedAt = performance.now();
    this.loading.then(() => {
      const ready = this.buffers.get(name);
      if (ready && performance.now() - requestedAt < 400) play(ready);
      else synthFallback();
    });
  }

  public playMove(): void {
    this.playSample('move', () => this.synthMove());
  }

  public playCapture(): void {
    this.playSample('capture', () => this.synthCapture());
  }

  public playStar(): void {
    this.playSample('star', () => this.synthStar());
  }

  public playCheck(): void {
    this.playSample('check', () => this.synthCheck());
  }

  public playCelebration(): void {
    this.playSample('celebration', () => this.synthCelebration());
  }

  public playGentleTryAgain(): void {
    this.playSample('try-again', () => this.synthTryAgain());
  }

  // ---- Procedural fallbacks -------------------------------------------------

  private synthMove(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.08);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  private synthCapture(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.12);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  private synthStar(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const now = ctx.currentTime + idx * 0.07;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.23);
    });
  }

  private synthCheck(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.setValueAtTime(554.37, now + 0.09);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  private synthCelebration(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const now = ctx.currentTime + idx * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    });
  }

  private synthTryAgain(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.16);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  }
}

export const soundManager = new SoundManager();
