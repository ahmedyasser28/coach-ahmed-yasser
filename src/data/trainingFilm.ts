import type { Locale } from '@/config/site';

export interface TrainingClipConfig {
  id: string;
  /** Desktop 1080p WebM source (local path or external CDN/Blob URL) */
  desktopWebm: string;
  /** Optional Desktop 1080p MP4 H.264 source */
  desktopMp4?: string;
  /** Mobile 720p WebM source (loaded only on viewports < 768px) */
  mobileWebm: string;
  /** Optional Mobile 720p MP4 H.264 source */
  mobileMp4?: string;
  /** High-resolution WebP poster frame */
  poster: string;
  durationLabel: string;
  caption: Record<Locale, string>;
}

/**
 * Data-driven Training Film configuration.
 * To replace or add training footage in the future without touching component code:
 * - Add/update an entry in TRAINING_CLIPS with local (/generated/videos/...) or external URLs.
 * - Keep every static deployed file under 20 MB for Cloudflare Pages Free compatibility.
 */
export const TRAINING_CLIPS: TrainingClipConfig[] = [
  {
    id: 'discipline-in-motion-01',
    desktopWebm: '/generated/videos/training-montage-1080p.webm',
    mobileWebm: '/generated/videos/training-montage-mobile.webm',
    poster: '/generated/videos/training-montage-poster.webp',
    durationLabel: '00:18',
    caption: {
      en: 'Authentic gym training footage — Coach Ahmed Yasser executing the same structure, focus, and progressive discipline he builds for every client.',
      ar: 'لقطات حقيقية من تمرين كوتش أحمد ياسر — نفس الالتزام والتركيز والنظام اللي بيبنيه مع كل متدرب.',
    },
  },
];
