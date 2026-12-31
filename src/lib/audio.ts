/**
 * Respectful Quran Recitation Audio Controller
 * - Authentic recitation by Sheikh Yasser Al-Dosari (Surah An-Najm, verses 39–41).
 * - Disabled by default; starts ONLY upon explicit user interaction.
 * - Never loops; stops naturally at the end of verse 41 and supports clean replay.
 * - Persists cleanly across language switches and scrolling.
 * - Zero background music, zero sound effects, zero pitch/audio alteration.
 */
export type QuranPlaybackStatus = 'idle' | 'playing' | 'paused' | 'ended' | 'error';

export interface QuranState {
  status: QuranPlaybackStatus;
  currentTime: number;
  duration: number;
}

export const QURAN_PASSAGE = {
  src: '/audio/yasser-aldosari-an-najm-39-41.mp3',
  reciter: {
    en: 'Sheikh Yasser Al-Dosari',
    ar: 'الشيخ ياسر الدوسري',
  },
  surah: {
    en: 'Surah An-Najm · Verses 39–41',
    ar: 'سورة النجم · الآيات ٣٩–٤١',
  },
  versesAr: [
    'وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ',
    'وَأَنَّ سَعْيَهُ سَوْفَ يُرَىٰ',
    'ثُمَّ يُجْزَاهُ الْجَزَاءَ الْأَوْفَىٰ',
  ],
} as const;

type Listener = (state: QuranState) => void;

class QuranRecitationPlayer {
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<Listener>();
  private state: QuranState = { status: 'idle', currentTime: 0, duration: 0 };

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(QURAN_PASSAGE.src);
      el.loop = false;
      el.preload = 'none';
      el.volume = 0.92;

      el.addEventListener('timeupdate', () => {
        this.emit({
          status: el.paused ? this.state.status : 'playing',
          currentTime: el.currentTime,
          duration: Number.isFinite(el.duration) ? el.duration : 0,
        });
      });

      el.addEventListener('loadedmetadata', () => {
        this.emit({
          ...this.state,
          duration: Number.isFinite(el.duration) ? el.duration : 0,
        });
      });

      el.addEventListener('ended', () => {
        this.emit({
          status: 'ended',
          currentTime: 0,
          duration: Number.isFinite(el.duration) ? el.duration : this.state.duration,
        });
      });

      el.addEventListener('error', () => {
        this.emit({ ...this.state, status: 'error' });
      });

      this.audio = el;
    }
    return this.audio;
  }

  private emit(next: QuranState): void {
    this.state = next;
    this.listeners.forEach((fn) => fn(this.state));
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getState(): QuranState {
    return this.state;
  }

  public async toggle(): Promise<void> {
    const el = this.ensureAudio();
    if (!el) return;

    if (this.state.status === 'playing') {
      el.pause();
      this.emit({ ...this.state, status: 'paused' });
      return;
    }

    if (this.state.status === 'ended') {
      el.currentTime = 0;
    }

    try {
      await el.play();
      this.emit({
        status: 'playing',
        currentTime: el.currentTime,
        duration: Number.isFinite(el.duration) ? el.duration : this.state.duration,
      });
    } catch {
      this.emit({ ...this.state, status: 'error' });
    }
  }

  public async replay(): Promise<void> {
    const el = this.ensureAudio();
    if (!el) return;
    el.currentTime = 0;
    try {
      await el.play();
      this.emit({
        status: 'playing',
        currentTime: 0,
        duration: Number.isFinite(el.duration) ? el.duration : this.state.duration,
      });
    } catch {
      this.emit({ ...this.state, status: 'error' });
    }
  }
}

export const quranAudio = new QuranRecitationPlayer();
