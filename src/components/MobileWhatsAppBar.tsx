import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface MobileWhatsAppBarProps {
  locale: Locale;
  content: SiteContent['mobileBar'];
}

export function MobileWhatsAppBar({ locale, content }: MobileWhatsAppBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#090B0E]/95 px-4 py-3 backdrop-blur-md sm:hidden">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#EEECE6]/90">
          {content.label}
        </span>
        <a
          href={buildWhatsAppUrl(locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 bg-[#345DDF] px-4 text-xs font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{content.cta}</span>
        </a>
      </div>
    </div>
  );
}
