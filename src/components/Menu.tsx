import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Coffee, CupSoda, IceCream, Leaf, Sparkles, Croissant } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { EASE, Reveal, SectionHeading } from './Reveal';
import type { CategoryKey } from './menuData';
import { CATEGORY_ORDER, MENU } from './menuData';

const CATEGORY_ICONS: Record<CategoryKey, typeof Sparkles> = {
  kunafa: Sparkles,
  turkishBaklava: Croissant,
  arabicBaklava: Croissant,
  turkishDelight: IceCream,
  turkishPudding: IceCream,
  freshJuices: CupSoda,
  mojito: Leaf,
  hotDrinks: Coffee,
  coldDrinks: CupSoda,
};

export { CATEGORY_ICONS };

export default function Menu() {
  const { t } = useLanguage();
  const [active, setActive] = useState<CategoryKey | 'all'>('all');

  const visible = useMemo(
    () => (active === 'all' ? MENU : MENU.filter((m) => m.category === active)),
    [active]
  );

  const categories: (CategoryKey | 'all')[] = ['all', ...CATEGORY_ORDER];

  return (
    <section id="menu" className="relative overflow-hidden bg-cocoa-950 py-24 sm:py-32">
      {/* faint arabesque lattice */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(60deg, #f9f1e0 0 1px, transparent 1px 110px), repeating-linear-gradient(-60deg, #f9f1e0 0 1px, transparent 1px 110px)',
        }}
        aria-hidden="true"
      />
      <div className="container-px relative mx-auto max-w-7xl">
        <SectionHeading kicker={t.menu.kicker} heading={t.menu.heading} sub={t.menu.sub} dark />

        <Reveal delay={0.1} className="mt-12">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((c) => {
              const Icon = c === 'all' ? Sparkles : CATEGORY_ICONS[c];
              const label = c === 'all' ? t.menu.all : t.menu.categories[c];
              const isActive = active === c;
              return (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-300 sm:text-sm ${
                    isActive
                      ? 'text-cocoa-950'
                      : 'border border-cream-50/15 text-cream-200/70 hover:border-gold-500/40 hover:text-gold-300'
                  }`}
                  aria-pressed={isActive}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-pill"
                      className="absolute inset-0 rounded-full bg-gold-500"
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    <Icon size={13} />
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div
          layout
          className="mx-auto mt-14 grid max-w-5xl gap-x-14 gap-y-1 sm:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.div
                layout
                key={item.key}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="group flex items-baseline gap-3 border-b border-cream-50/10 py-3.5"
              >
                <span className="font-body text-[0.95rem] text-cream-100/90 transition-colors group-hover:text-gold-300">
                  {t.menu.items[item.key as keyof typeof t.menu.items]}
                </span>
                <span
                  className="flex-1 -translate-y-1 border-b border-dotted border-cream-50/20"
                  aria-hidden="true"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1} className="mt-10 text-center">
          <p className="text-xs italic text-cream-200/45">{t.menu.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
