import { SITE_CONFIG } from '@/config/site';

/**
 * Optional ambient audio engine.
 * - Muted by default; only initialized on an explicit user click.
 * - If SITE_CONFIG.audio.ambientTrackUrl is provided, streams that track.
 * - Otherwise generates a refined, subtle dark-atmospheric pad using Web Audio API
 *   (no copyrighted music, no broken placeholder MP3s).
 */
class CoachingAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private oscillators: OscillatorNode[] = [];
  private isPlaying = false;

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    await this.play();
    return true;
  }

  public getState(): boolean {
    return this.isPlaying;
  }

  public async play(): Promise<void> {
    if (SITE_CONFIG.audio.ambientTrackUrl) {
      if (!this.audioEl) {
        this.audioEl = new Audio(SITE_CONFIG.audio.ambientTrackUrl);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.25;
      }
      try {
        await this.audioEl.play();
        this.isPlaying = true;
      } catch {
        this.isPlaying = false;
      }
      return;
    }

    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 260;
      filter.Q.value = 1.4;

      this.masterGain.connect(filter);
      filter.connect(this.ctx.destination);

      // Deep restrained athletic sub-drone chord (A1 + E2 + A2 slightly detuned)
      const freqs = [55, 82.41, 110.2];
      freqs.forEach((f, idx) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.value = f;

        const g = this.ctx.createGain();
        g.gain.value = idx === 0 ? 0.42 : 0.14;
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start();
        this.oscillators.push(osc);
      });
    }

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.08, now, 0.45);
    }
    this.isPlaying = true;
  }

  public pause(): void {
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
    this.isPlaying = false;
  }

  public playTick(): void {
    if (!this.isPlaying || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(190, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(95, this.ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.025, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.07);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch {
      // ignore subtle feedback errors
    }
  }
}

export const audioEngine = new CoachingAudioEngine();
