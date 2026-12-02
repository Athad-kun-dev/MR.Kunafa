import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { EASE, MaskedReveal, Reveal, SectionHeading, rise, stagger } from './Reveal';
import PhotoFrame from './PhotoFrame';
import { photoSlots } from '@/config/images';
import type { PhotoSlotKey } from '@/config/images';

type DessertKey =
  | 'pistachioTurkishKunafa'
  | 'nutellaKunafa'
  | 'cheeseKunafa'
  | 'mixedTurkishBaklava'
  | 'pistachioBaklava'
  | 'creamWarbat';

const DESSERTS: { key: DessertKey; slot: PhotoSlotKey; tag: string; tone: string }[] = [
  { key: 'pistachioTurkishKunafa', slot: 'dessertPistachioTurkishKunafa', tag: 'Signature', tone: 'bg-pistachio-800' },
  { key: 'nutellaKunafa', slot: 'dessertNutellaKunafa', tag: 'Modern', tone: 'bg-cocoa-800' },
  { key: 'cheeseKunafa', slot: 'dessertCheeseKunafa', tag: 'Classic', tone: 'bg-gold-600' },
  { key: 'mixedTurkishBaklava', slot: 'dessertMixedTurkishBaklava', tag: 'Assorted', tone: 'bg-cocoa-700' },
  { key: 'pistachioBaklava', slot: 'dessertPistachioBaklava', tag: 'Signature', tone: 'bg-pistachio-700' },
  { key: 'creamWarbat', slot: 'dessertCreamWarbat', tag: 'Levantine', tone: 'bg-gold-500' },
];

function DessertFallback({ label, hint, tone }: { label: string; hint: string; tone: string }) {
  return (
    <div className={`flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center ${tone}`}>
      <svg viewBox="0 0 100 100" className="h-14 w-14 text-cream-50/30" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="50" cy="50" r="40" strokeDasharray="3 5" />
          <circle cx="50" cy="50" r="26" />
        </g>
      </svg>
      <p className="font-display text-lg italic text-cream-50/90">{label}</p>
      <p className="text-[0.6rem] uppercase tracking-[0.25em] text-cream-50/40">{hint}</p>
    </div>
  );
}

export default function SignatureDesserts() {
  const { t, lang } = useLanguage();

  return (
    <section id="story" className="relative overflow-hidden bg-cream-50 py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -start-40 top-32 h-96 w-96 rounded-full bg-pistachio-100/70 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-px relative mx-auto max-w-7xl">
        <SectionHeading kicker={t.desserts.kicker} heading={t.desserts.heading} sub={t.desserts.sub} />

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-70px' }}
          className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {DESSERTS.map((d, i) => (
            <motion.article
              key={d.key}
              variants={rise}
              className="group relative"
            >
              <MaskedReveal className="relative aspect-[4/3.4] w-full">
                <div className="h-full w-full overflow-hidden rounded-3xl">
                  <PhotoFrame
                    src={photoSlots[d.slot]}
                    alt={t.desserts.items[d.key].name}
                    className="h-full w-full"
                    fallback={
                      <DessertFallback
                        label={t.desserts.items[d.key].name}
                        hint={lang === 'ar' ? 'بانتظار صورة المنتج' : 'Awaiting product photo'}
                        tone={d.tone}
                      />
                    }
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>

                {/* hover veil + arrow */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-t from-cocoa-950/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span
                  className="absolute end-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream-50 text-cocoa-900 opacity-0 shadow-lg transition-all duration-500 group-hover:opacity-100 group-hover:rotate-45"
                  aria-hidden="true"
                >
                  <ArrowUpRight size={17} />
                </span>
                <span className="absolute start-4 top-4 rounded-full bg-cocoa-950/60 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-cream-50 backdrop-blur">
                  {d.tag}
                </span>
              </MaskedReveal>

              <div className="mt-5 flex items-start gap-3">
                <span className="font-display text-sm text-gold-600/80">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold leading-snug text-cocoa-900 transition-colors group-hover:text-gold-700">
                    {t.desserts.items[d.key].name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cocoa-700/75">
                    {t.desserts.items[d.key].desc}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <Reveal delay={0.1} className="mt-16 text-center">
          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="rounded-full border-2 border-cocoa-900 px-9 py-3.5 text-sm font-semibold text-cocoa-900 transition-colors hover:bg-cocoa-900 hover:text-cream-50"
          >
            {t.common.viewMenu}
          </motion.button>
        </Reveal>
      </div>
    </section>
  );
}
