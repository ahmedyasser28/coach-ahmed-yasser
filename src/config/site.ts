export type Locale = 'en' | 'ar';

/**
 * Centralized site configuration.
 * Update WhatsApp number, social links, or audio settings here without editing components.
 */
export const SITE_CONFIG = {
  brandName: 'Coach Ahmed Yasser',
  brandNameAr: 'كوتش أحمد ياسر',
  experienceYears: 4,
  whatsapp: {
    localDisplay: '01093660368',
    internationalDisplay: '+20 109 366 0368',
    e164: '201093660368',
    baseUrl: 'https://wa.me/201093660368',
    messages: {
      en: "Hi Coach Ahmed, I'm interested in your online coaching and would like to know more about getting started.",
      ar: 'أهلاً كوتش أحمد، أنا مهتم بالأونلاين كوتشينج معاك وحابب أعرف تفاصيل الاشتراك وإزاي أبدأ.',
    } as Record<Locale, string>,
  },
  social: {
    /**
     * Verified handle spotted on Coach Ahmed Yasser's supplied promotional asset (IMG_9964.JPG).
     * Leave any link empty string to hide it automatically in the UI.
     */
    instagram: 'https://www.instagram.com/ahmed.yasser.28',
    instagramHandle: '@ahmed.yasser.28',
  },
  audio: {
    /**
     * Optional external licensed track URL. When empty, the built-in procedural
     * Web Audio atmospheric ambient synthesizer is used — zero broken files or
     * copyrighted audio required.
     */
    ambientTrackUrl: '',
    defaultMuted: true,
  },
} as const;

export function buildWhatsAppUrl(locale: Locale, customMessage?: string): string {
  const message = customMessage ?? SITE_CONFIG.whatsapp.messages[locale];
  return `${SITE_CONFIG.whatsapp.baseUrl}?text=${encodeURIComponent(message)}`;
}
