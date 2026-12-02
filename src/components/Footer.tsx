import { Instagram, MapPin, Heart } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { INSTAGRAM_URL, GOOGLE_MAPS_URL } from '@/config/contact';

export default function Footer() {
  const { t } = useLanguage();

  const links: { id: string; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'story', label: t.nav.story },
    { id: 'menu', label: t.nav.menu },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'location', label: t.nav.location },
  ];

  return (
    <footer className="relative bg-cocoa-950 border-t border-cream-50/10 pt-16 pb-8">
      <div className="container-px max-w-7xl mx-auto grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center w-9 h-9 rounded-full bg-gold-500 text-cocoa-950">
              <span className="font-display font-semibold text-sm">K</span>
            </span>
            <span className="font-display text-xl font-semibold tracking-wide text-cream-50">
              MR.<span className="text-gold-400">KUNAFA</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-200/60">
            {t.footer.tagline}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center w-10 h-10 rounded-full border border-cream-50/15 text-cream-200/70 hover:text-gold-400 hover:border-gold-500/50 transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={17} />
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center w-10 h-10 rounded-full border border-cream-50/15 text-cream-200/70 hover:text-gold-400 hover:border-gold-500/50 transition-colors"
              aria-label={t.location.directions}
            >
              <MapPin size={17} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
            {t.footer.quickLinks}
          </h3>
          <ul className="mt-5 space-y-3">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => document.getElementById(l.id)?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-sm text-cream-200/70 hover:text-gold-400 transition-colors"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
            {t.footer.visit}
          </h3>
          <p className="mt-5 text-sm leading-relaxed text-cream-200/70">{t.location.address}</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-medium text-gold-400 hover:text-gold-300 transition-colors"
          >
            {t.location.instagram}
          </a>
        </div>
      </div>

      <div className="container-px max-w-7xl mx-auto mt-14 pt-6 border-t border-cream-50/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-cream-200/40">
          © {new Date().getFullYear()} MR.KUNAFA. {t.footer.rights}
        </p>
        <p className="inline-flex items-center gap-1.5 text-xs text-cream-200/40">
          {t.footer.credit}
          <Heart size={11} fill="currentColor" strokeWidth={0} className="text-gold-500/60" />
        </p>
      </div>
    </footer>
  );
}
