import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Instagram, MapPin } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const NAV_SECTIONS = ['home', 'story', 'menu', 'gallery', 'location'] as const;
type SectionId = (typeof NAV_SECTIONS)[number];

export default function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const navLabels: Record<SectionId, string> = {
    home: t.nav.home,
    story: t.nav.story,
    menu: t.nav.menu,
    gallery: t.nav.gallery,
    location: t.nav.location,
  };

  const scrollTo = (id: SectionId) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-cream-50/90 shadow-[0_1px_0_0_rgba(61,31,19,0.08)] backdrop-blur-md py-2'
            : 'bg-transparent py-4'
        }`}
      >
        {/* scroll progress */}
        <motion.span
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-gold-600 via-gold-400 to-pistachio-500 rtl:origin-right"
          aria-hidden="true"
        />

        <div className="container-px max-w-7xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={() => scrollTo('home')}
            className="flex items-center gap-2.5 group"
            aria-label="MR.KUNAFA home"
          >
            <span className="grid place-items-center w-9 h-9 rounded-full bg-cocoa-900 text-gold-400 group-hover:bg-cocoa-800 transition-colors">
              <span className="font-display font-semibold text-sm">K</span>
            </span>
            <span className="font-display text-lg sm:text-xl font-semibold tracking-wide text-cocoa-900">
              MR.<span className="text-gold-600">KUNAFA</span>
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
            {NAV_SECTIONS.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-sm font-medium text-cocoa-800/80 hover:text-gold-600 transition-colors tracking-wide"
              >
                {navLabels[id]}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center rounded-full border border-cocoa-900/15 overflow-hidden text-xs font-semibold">
              {(['en', 'ar'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1.5 transition-colors ${
                    lang === l
                      ? 'bg-cocoa-900 text-cream-50'
                      : 'text-cocoa-800/70 hover:text-cocoa-900'
                  }`}
                  aria-pressed={lang === l}
                >
                  {l === 'en' ? 'EN' : 'ع'}
                </button>
              ))}
            </div>

            <a
              href="https://www.instagram.com/mrkunafadubai"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:grid place-items-center w-9 h-9 rounded-full border border-cocoa-900/15 text-cocoa-800 hover:text-gold-600 hover:border-gold-500/50 transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>

            <button
              onClick={() => scrollTo('location')}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-cocoa-900 text-cream-50 px-5 py-2.5 text-sm font-semibold hover:bg-cocoa-800 transition-colors"
            >
              <MapPin size={15} />
              {t.nav.contact}
            </button>

            <button
              onClick={() => setOpen(true)}
              className="lg:hidden grid place-items-center w-10 h-10 rounded-full border border-cocoa-900/15 text-cocoa-900"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-cocoa-950/95 backdrop-blur-sm lg:hidden"
          >
            <div className="container-px h-full flex flex-col">
              <div className="flex items-center justify-between py-5">
                <span className="font-display text-lg font-semibold text-cream-50">
                  MR.<span className="text-gold-400">KUNAFA</span>
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="grid place-items-center w-10 h-10 rounded-full border border-cream-50/20 text-cream-50"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex-1 flex flex-col justify-center gap-2" aria-label="Mobile">
                {NAV_SECTIONS.map((id, i) => (
                  <motion.button
                    key={id}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * i, duration: 0.4 }}
                    onClick={() => scrollTo(id)}
                    className={`text-start font-display text-3xl py-3 text-cream-50 hover:text-gold-400 transition-colors border-b border-cream-50/10 ${
                      lang === 'ar' ? 'text-end' : ''
                    }`}
                  >
                    {navLabels[id]}
                  </motion.button>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pb-10 flex flex-col gap-3"
              >
                <a
                  href="https://www.google.com/maps/search/?api=1&query=MR.KUNAFA+Al+Muraqqabat+Deira+Dubai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 text-cocoa-950 px-6 py-3.5 font-semibold"
                >
                  <MapPin size={17} />
                  {t.nav.contact}
                </a>
                <a
                  href="https://www.instagram.com/mrkunafadubai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-50/25 text-cream-50 px-6 py-3.5 font-semibold"
                >
                  <Instagram size={17} />
                  @mrkunafadubai
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
