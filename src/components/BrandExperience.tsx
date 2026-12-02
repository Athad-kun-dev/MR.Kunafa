import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Bike, ShoppingBag, Store } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { EASE, MaskedReveal, Reveal, rise, stagger } from './Reveal';
import PhotoFrame from './PhotoFrame';
import { photoSlots } from '@/config/images';

export default function BrandExperience() {
  const { t, lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yPhotoA = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : -28, reduceMotion ? 0 : 28]);
  const yPhotoB = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : 22, reduceMotion ? 0 : -22]);

  const stats = [
    { icon: Store, value: t.experience.stats.dineIn.value, label: t.experience.stats.dineIn.label },
    { icon: ShoppingBag, value: t.experience.stats.takeaway.value, label: t.experience.stats.takeaway.label },
    { icon: Bike, value: t.experience.stats.delivery.value, label: t.experience.stats.delivery.label },
  ];

  return (
    <section id="experience" className="relative overflow-hidden bg-cream-100 py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -end-40 bottom-0 h-96 w-96 rounded-full bg-gold-200/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        ref={ref}
        className="container-px relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20"
      >
        {/* photo mosaic */}
        <div className="relative order-2 grid grid-cols-2 gap-4 lg:order-1">
          <MaskedReveal className="col-span-2 h-56 sm:h-72" style={{ y: yPhotoA }}>
            <div className="h-full w-full overflow-hidden rounded-3xl">
              <PhotoFrame
                src={photoSlots.experienceCounter}
                alt={lang === 'ar' ? 'طقم المحل' : 'The MR.KUNAFA counter'}
                className="h-full w-full"
                fallback={
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-cocoa-700 via-cocoa-800 to-cocoa-950">
                    <span className="text-4xl" aria-hidden="true">🧿</span>
                    <p className="font-display text-lg italic text-cream-50/90">
                      {lang === 'ar' ? 'تجربة المحل' : 'The Counter Experience'}
                    </p>
                    <p className="text-[0.6rem] uppercase tracking-[0.25em] text-cream-50/40">
                      {lang === 'ar' ? 'بانتظار experience-counter.jpg' : 'Awaiting experience-counter.jpg'}
                    </p>
                  </div>
                }
                imgClassName="transition-transform duration-700 hover:scale-[1.05]"
              />
            </div>
          </MaskedReveal>

          <MaskedReveal delay={0.1} style={{ y: yPhotoB }}>
            <div className="h-44 w-full overflow-hidden rounded-3xl sm:h-56">
              <PhotoFrame
                src={photoSlots.gallery03}
                alt={lang === 'ar' ? 'حلويات بالفستق' : 'Pistachio sweets'}
                className="h-full w-full"
                fallback={
                  <div className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-pistachio-400 to-pistachio-800`}>
                    <span className="text-3xl" aria-hidden="true">🌿</span>
                    <p className="text-[0.6rem] uppercase tracking-[0.25em] text-cream-50/60">
                      {lang === 'ar' ? 'فستق حلبي' : 'Aleppo Pistachio'}
                    </p>
                  </div>
                }
                imgClassName="transition-transform duration-700 hover:scale-[1.05]"
              />
            </div>
          </MaskedReveal>

          <MaskedReveal delay={0.2} style={{ y: yPhotoB }}>
            <div className="h-44 w-full overflow-hidden rounded-3xl sm:h-56">
              <PhotoFrame
                src={photoSlots.gallery06}
                alt={lang === 'ar' ? 'مشروبات' : 'Fresh drinks'}
                className="h-full w-full"
                fallback={
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-gold-300 to-gold-600">
                    <span className="text-3xl" aria-hidden="true">🥤</span>
                    <p className="text-[0.6rem] uppercase tracking-[0.25em] text-cocoa-900/70">
                      {lang === 'ar' ? 'عصائر طازجة' : 'Fresh Juices'}
                    </p>
                  </div>
                }
                imgClassName="transition-transform duration-700 hover:scale-[1.05]"
              />
            </div>
          </MaskedReveal>
        </div>

        {/* copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-gold-600">
              <span className="h-px w-8 bg-current" aria-hidden="true" />
              {t.experience.kicker}
            </p>
            <h2 className="mt-5 font-display text-3xl leading-[1.15] text-cocoa-900 sm:text-4xl lg:text-5xl">
              {t.experience.heading}
            </h2>
          </Reveal>

          <div className="mt-6 space-y-4">
            {t.experience.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 * (i + 1)}>
                <p className="text-base leading-relaxed text-cocoa-800/80 sm:text-lg">{p}</p>
              </Reveal>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger(0.09)}
            className="mt-10 grid grid-cols-3 gap-3 sm:gap-4"
          >
            {stats.map((s, i) => (
              <motion.div
                key={i}
                variants={rise}
                className="rounded-2xl bg-white/85 p-4 text-center shadow-[0_2px_14px_rgba(61,31,19,0.06)] backdrop-blur sm:p-5"
              >
                <s.icon className="mx-auto text-gold-600" size={21} />
                <p className="mt-2.5 font-display text-sm font-semibold text-cocoa-900 sm:text-base">
                  {s.value}
                </p>
                <p className="mt-1 text-[0.68rem] text-cocoa-700/70 sm:text-xs">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
