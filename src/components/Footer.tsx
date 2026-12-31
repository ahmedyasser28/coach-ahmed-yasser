import { ArrowUpRight } from 'lucide-react';
import { AyLogo } from '@/components/brand/AyLogo';
import { buildWhatsAppUrl, SITE_CONFIG, type Locale } from '@/config/site';
import type { SiteContent } from '@/content/translations';

interface FooterProps {
  locale: Locale;
  content: SiteContent['footer'];
  nav: SiteContent['nav'];
}

export function Footer({ locale, content, nav }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#07090C] text-[#929BA5] pb-24 lg:pb-12 pt-16">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <AyLogo size="md" sublabel={content.sublabel} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#929BA5]">
              {content.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-editorial text-[#EEECE6]">
              {content.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#coaching" className="hover:text-[#EEECE6] transition-colors">
                  {nav.coaching}
                </a>
              </li>
              <li>
                <a href="#transformations" className="hover:text-[#EEECE6] transition-colors">
                  {nav.transformations}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#EEECE6] transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#EEECE6] transition-colors">
                  {nav.faq}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-editorial text-[#EEECE6]">
              {content.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#EEECE6] hover:text-[#5B82FF] transition-colors"
                >
                  <span>{content.directWhatsapp}:</span>
                  <span dir="ltr" className="font-mono">
                    {SITE_CONFIG.whatsapp.internationalDisplay}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              {SITE_CONFIG.social.instagram && (
                <li>
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#EEECE6] transition-colors"
                  >
                    <span>{content.instagramLabel}:</span>
                    <span dir="ltr">{SITE_CONFIG.social.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#929BA5]/75">
          <p>
            © {year} {content.rights}
          </p>
          <p dir="ltr" className="font-mono text-[11px] text-[#929BA5]/60">
            AY · PRECISION IN MOTION
          </p>
        </div>
      </div>
    </footer>
  );
}
