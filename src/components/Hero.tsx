import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { MapPin, Sparkles, ArrowDown } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { EASE, WordReveal } from './Reveal';
import PhotoFrame from './PhotoFrame';
import { photoSlots } from '@/config/images';

function KunafaMedallion({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className={className}
      animate={{ rotate: 360 }}
      transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="100" cy="100" r="88" />
        <circle cx="100" cy="100" r="70" strokeDasharray="2 8" />
        <circle cx="100" cy="100" r="52" />
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i * 22.5 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={100 + 70 * Math.cos(a)}
              y1={100 + 70 * Math.sin(a)}
              x2={100 + 88 * Math.cos(a)}
              y2={100 + 88 * Math.sin(a)}
            />
          );
        })}
      </g>
      <text
        x="100"
        y="112"
        textAnchor="middle"
        className="fill-current font-display text-[30px]"
      >
        K
      </text>
    </motion.svg>
  );
}

export default function Hero() {
  const { t, lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yCollage = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen flex-col overflow-hidden bg-cocoa-950"
    >
      {/* ambient light */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 start-1/3 h-[34rem] w-[34rem] rounded-full bg-gold-500/10 blur-[120px]" />
        <div className="absolute bottom-0 -start-32 h-96 w-96 rounded-full bg-pistachio-600/10 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-12 px-5 pb-24 pt-32 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-12 lg:pt-28 xl:px-20">
        {/* ---- copy ---- */}
        <motion.div style={{ y: yText, opacity }} className="relative">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/10 px-4 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-gold-300 sm:text-xs"
          >
            <Sparkles size={13} />
            {t.hero.badge}
          </motion.div>

          <h1 className="mt-7 font-display text-[2.6rem] font-medium leading-[1.08] tracking-tightest text-cream-50 sm:text-6xl lg:text-[4.35rem]">
            <WordReveal text={t.hero.title1} delay={0.3} />
            <br />
            <WordReveal text={t.hero.title2} delay={0.55} accentIndexes={lang === 'en' ? [0, 1, 2] : [0]} accentClass="italic text-gold-400" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85, ease: EASE }}
            className="mt-7 max-w-lg text-base leading-relaxed text-cream-200/80 sm:text-lg"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={() => scrollTo('menu')}
              className="group relative overflow-hidden rounded-full bg-gold-500 px-8 py-4 text-sm font-semibold text-cocoa-950 shadow-xl shadow-gold-600/25 sm:text-base"
            >
              <span className="relative z-10">{t.hero.ctaMenu}</span>
              <span
                className="absolute inset-0 -translate-x-full bg-gold-300 transition-transform duration-500 ease-out group-hover:translate-x-0"
                aria-hidden="true"
              />
            </motion.button>
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={() => scrollTo('location')}
              className="inline-flex items-center gap-2.5 rounded-full border border-cream-50/25 px-8 py-4 text-sm font-semibold text-cream-50 transition-colors hover:border-gold-400/60 hover:text-gold-300 sm:text-base"
            >
              <MapPin size={17} />
              {t.hero.ctaLocation}
            </motion.button>
          </motion.div>
        </motion.div>

        {/* ---- image collage ---- */}
        <motion.div
          style={{ y: yCollage }}
          className="relative mx-auto mt-4 w-full max-w-sm lg:mt-0 lg:max-w-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.0, delay: 0.5, ease: EASE }}
            className="relative"
          >
            {/* main photo tile */}
            <div className="relative ms-auto aspect-[4/5] w-[78%] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50">
              <PhotoFrame
                src={photoSlots.heroKunafa}
                alt="MR.KUNAFA signature kunafa"
                eager
                className="h-full w-full"
                fallback={
                  <div className="flex h-full w-full flex-col items-center justify-center gap-5 bg-gradient-to-br from-cocoa-800 via-cocoa-900 to-cocoa-950">
                    <KunafaMedallion className="h-36 w-36 text-gold-500/50" />
                    <p className="font-display text-xl italic text-gold-300/90">
                      {lang === 'ar' ? 'كنافة مستر' : 'MR.KUNAFA Signature'}
                    </p>
                    <p className="max-w-[16rem] text-center text-[0.7rem] uppercase tracking-[0.3em] text-cream-200/40">
                      {lang === 'ar' ? 'أضف صورة hero-kunafa.jpg' : 'Awaiting hero-kunafa.jpg'}
                    </p>
                  </div>
                }
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa-950/45 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* overlapping secondary tile */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
              className="absolute -bottom-10 start-0 aspect-square w-[42%] overflow-hidden rounded-[1.6rem] border border-gold-500/20 shadow-2xl shadow-black/50 sm:w-[46%]"
            >
              <PhotoFrame
                src={photoSlots.heroBaklava}
                alt="Fresh baklava"
                className="h-full w-full"
                fallback={
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-pistachio-700 via-pistachio-800 to-cocoa-900">
                    <span className="text-4xl" aria-hidden="true">🍯</span>
                    <p className="px-4 text-center text-[0.6rem] uppercase tracking-[0.25em] text-pistachio-100/70">
                      {lang === 'ar' ? 'بقلاوة طازجة' : 'Fresh Baklava'}
                    </p>
                  </div>
                }
              />
            </motion.div>

            {/* floating medallion */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
              className="absolute -top-6 -start-2 sm:-start-6"
            >
              <div className="rounded-full bg-cocoa-900/80 p-2 backdrop-blur-sm animate-float-y">
                <KunafaMedallion className="h-24 w-24 text-gold-400/80" />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* marquee divider */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="relative z-10 border-y border-cream-50/10 bg-cocoa-900/60 py-3.5 backdrop-blur-sm"
      >
        <motion.div
          className="flex w-max gap-10 whitespace-nowrap"
          animate={reduceMotion ? {} : { x: ['0%', '-50%'] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
          dir="ltr"
        >
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex gap-10">
              {(lang === 'ar'
                ? ['كنافة طازجة', 'بقلاوة تركية', 'راح الحلقوم', 'عصائر طازجة', 'قهوة تركية', 'مهلبية']
                : ['Fresh Kunafa', 'Turkish Baklava', 'Turkish Delight', 'Fresh Juices', 'Turkish Coffee', 'Puddings']
              ).map((item, i) => (
                <span key={i} className="flex items-center gap-10 text-xs font-medium uppercase tracking-[0.3em] text-cream-200/60">
                  {item}
                  <span className="h-1 w-1 rounded-full bg-gold-500/70" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.button
        onClick={() => scrollTo('story')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{ opacity }}
        className="absolute bottom-20 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream-200/50 transition-colors hover:text-gold-400"
        aria-label={t.hero.scroll}
      >
        <span className="text-[0.6rem] uppercase tracking-[0.35em]">{t.hero.scroll}</span>
        <motion.span animate={reduceMotion ? {} : { y: [0, 6, 0] }} transition={{ duration: 1.9, repeat: Infinity }}>
          <ArrowDown size={15} />
        </motion.span>
      </motion.button>
    </section>
  );
}
