import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { EASE, MaskedReveal, Reveal, SectionHeading, rise, stagger } from './Reveal';
import PhotoFrame from './PhotoFrame';
import { photoSlots } from '@/config/images';
import type { PhotoSlotKey } from '@/config/images';

type GalleryTag = 'kunafa' | 'pistachio' | 'baklava' | 'sweets' | 'drinks';

const ITEMS: {
  slot: PhotoSlotKey;
  tag: GalleryTag;
  emoji: string;
  tone: string;
  span?: string;
}[] = [
  { slot: 'gallery01', tag: 'kunafa', emoji: '🥮', tone: 'bg-gradient-to-br from-gold-300 via-gold-500 to-cocoa-700' },
  { slot: 'gallery02', tag: 'pistachio', emoji: '🌿', tone: 'bg-gradient-to-br from-pistachio-300 via-pistachio-500 to-pistachio-800', span: 'row-span-2' },
  { slot: 'gallery03', tag: 'baklava', emoji: '🍯', tone: 'bg-gradient-to-br from-cream-200 via-gold-400 to-gold-700' },
  { slot: 'gallery04', tag: 'sweets', emoji: '🍬', tone: 'bg-gradient-to-br from-cream-100 via-gold-200 to-pistachio-400' },
  { slot: 'gallery05', tag: 'drinks', emoji: '🥤', tone: 'bg-gradient-to-br from-cocoa-300 via-cocoa-600 to-cocoa-900', span: 'row-span-2' },
  { slot: 'gallery06', tag: 'kunafa', emoji: '🧀', tone: 'bg-gradient-to-br from-cream-100 via-cream-300 to-gold-500' },
  { slot: 'gallery07', tag: 'baklava', emoji: '🥐', tone: 'bg-gradient-to-br from-gold-200 via-gold-400 to-pistachio-600' },
  { slot: 'gallery08', tag: 'drinks', emoji: '🧊', tone: 'bg-gradient-to-br from-pistachio-100 via-cocoa-300 to-cocoa-600' },
  { slot: 'gallery05', tag: 'sweets', emoji: '🍮', tone: 'bg-gradient-to-br from-cream-200 via-gold-300 to-cocoa-500' },
];

const FILTERS: (GalleryTag | 'all')[] = ['all', 'kunafa', 'pistachio', 'baklava', 'sweets', 'drinks'];

export default function Gallery() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<GalleryTag | 'all'>('all');
  const [selected, setSelected] = useState<number | null>(null);

  const visible = ITEMS.map((item, i) => ({ ...item, i })).filter(
    (item) => filter === 'all' || item.tag === filter
  );
  const selectedIsReal = selected !== null;

  return (
    <section id="gallery" className="relative overflow-hidden bg-cream-50 py-24 sm:py-32">
      <div className="container-px relative mx-auto max-w-7xl">
        <SectionHeading kicker={t.gallery.kicker} heading={t.gallery.heading} sub={t.gallery.sub} />

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap justify-center gap-2">
            {FILTERS.map((tag) => (
              <button
                key={tag}
                onClick={() => setFilter(tag)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 sm:text-sm ${
                  filter === tag
                    ? 'bg-cocoa-900 text-cream-50 shadow-md'
                    : 'border border-cocoa-900/10 bg-white text-cocoa-800/70 hover:border-gold-500/50 hover:text-cocoa-900'
                }`}
                aria-pressed={filter === tag}
              >
                {tag === 'all' ? t.menu.all : t.gallery.tags[tag]}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div
          layout
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[170px] sm:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.button
                layout
                key={`${item.slot}-${item.i}`}
                variants={rise}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
                onClick={() => setSelected(item.i)}
                className={`group relative overflow-hidden rounded-2xl ${item.span ?? ''}`}
                aria-label={t.gallery.tags[item.tag]}
              >
                <div className={`absolute inset-0 ${item.tone}`} aria-hidden="true" />
                <PhotoFrame
                  src={photoSlots[item.slot]}
                  alt={t.gallery.tags[item.tag]}
                  className="absolute inset-0"
                  fallback={
                    <span
                      className="absolute inset-0 grid place-items-center text-5xl drop-shadow-md"
                      aria-hidden="true"
                    >
                      {item.emoji}
                    </span>
                  }
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-cocoa-950/0 transition-colors duration-500 group-hover:bg-cocoa-950/25"
                  aria-hidden="true"
                />
                <span className="absolute bottom-3 start-3 rounded-full bg-cocoa-950/55 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-cream-50 backdrop-blur">
                  {t.gallery.tags[item.tag]}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1} className="mt-8 text-center">
          <p className="text-xs italic text-cocoa-700/50">{t.gallery.disclaimer}</p>
        </Reveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIsReal && selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-cocoa-950/92 p-6 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 12 }}
              transition={{ duration: 0.4, ease: EASE }}
              className={`relative aspect-square w-full max-w-lg overflow-hidden rounded-3xl shadow-2xl ${ITEMS[selected].tone}`}
              onClick={(e) => e.stopPropagation()}
            >
              <PhotoFrame
                src={photoSlots[ITEMS[selected].slot]}
                alt={t.gallery.tags[ITEMS[selected].tag]}
                className="h-full w-full"
                fallback={
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="text-8xl" aria-hidden="true">
                      {ITEMS[selected].emoji}
                    </span>
                  </div>
                }
              />
              <button
                onClick={() => setSelected(null)}
                className="absolute end-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cocoa-950/60 text-cream-50 transition-colors hover:bg-cocoa-950"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
