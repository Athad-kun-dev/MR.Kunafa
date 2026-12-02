import { motion } from 'framer-motion';
import { MapPin, Instagram, MessageCircle, Clock, Navigation } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Reveal, SectionHeading, EASE, rise, stagger } from './Reveal';
import { GOOGLE_MAPS_URL, INSTAGRAM_URL, WHATSAPP_NUMBER } from '@/config/contact';

export default function LocationSection() {
  const { t } = useLanguage();

  const whatsappHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}`
    : INSTAGRAM_URL;

  const cards = [
    {
      icon: MapPin,
      label: t.location.addressLabel,
      content: t.location.address,
      href: GOOGLE_MAPS_URL,
      cta: t.location.directions,
      external: true,
    },
    {
      icon: Instagram,
      label: t.location.follow,
      content: t.location.instagram,
      href: INSTAGRAM_URL,
      cta: '@mrkunafadubai',
      external: true,
    },
    {
      icon: Clock,
      label: t.location.hoursLabel,
      content: t.location.hours,
      href: undefined,
      cta: undefined,
      external: false,
    },
  ];

  return (
    <section id="location" className="relative py-24 sm:py-32 bg-cocoa-950 overflow-hidden">
      <div
        className="absolute top-0 end-0 w-96 h-96 rounded-full bg-pistachio-500/8 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="container-px max-w-7xl mx-auto relative">
        <SectionHeading kicker={t.location.kicker} heading={t.location.heading} dark />

        <div className="mt-14 grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-stretch">
          {/* Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger(0.1)}
            className="flex flex-col gap-4"
          >
            {cards.map((c, i) => {
              const Inner = (
                <>
                  <span className="grid place-items-center w-11 h-11 rounded-2xl bg-gold-500/15 text-gold-400 shrink-0">
                    <c.icon size={20} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[0.65rem] uppercase tracking-[0.25em] text-cream-200/50">
                      {c.label}
                    </span>
                    <span className="mt-1 block text-cream-100 font-medium leading-relaxed">
                      {c.content}
                    </span>
                    {c.cta && (
                      <span className="mt-1.5 inline-flex items-center gap-1 text-sm text-gold-400 font-semibold">
                        {c.cta}
                        <Navigation size={12} />
                      </span>
                    )}
                  </span>
                </>
              );
              const cls =
                'flex items-start gap-4 rounded-2xl border border-cream-50/10 bg-cocoa-900/60 p-5 hover:border-gold-500/40 transition-colors text-start';
              return (
                <motion.div key={i} variants={rise}>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {Inner}
                    </a>
                  ) : (
                    <div className={cls}>{Inner}</div>
                  )}
                </motion.div>
              );
            })}

            <motion.div variants={rise} className="mt-2 flex flex-col sm:flex-row gap-3">
              {WHATSAPP_NUMBER ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-cocoa-950 transition-all hover:-translate-y-0.5 hover:brightness-110"
                >
                  <MessageCircle size={17} />
                  {t.location.orderWhatsapp}
                </a>
              ) : (
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-cocoa-950 transition-all hover:-translate-y-0.5 hover:bg-gold-400"
                >
                  <Instagram size={17} />
                  {t.common.orderNow}
                </a>
              )}
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-50/25 px-7 py-3.5 text-sm font-semibold text-cream-50 transition-all hover:-translate-y-0.5 hover:bg-cream-50/10"
              >
                <MapPin size={17} />
                {t.location.directions}
              </a>
            </motion.div>
          </motion.div>

          {/* Map — embedded via Google Maps without API key */}
          <Reveal delay={0.15} className="min-h-[320px] lg:min-h-0">
            <div className="h-full min-h-[320px] overflow-hidden rounded-3xl border border-cream-50/10 shadow-2xl">
              <iframe
                title="MR.KUNAFA location map"
                src="https://www.google.com/maps?q=Al%20Muraqqabat%2C%20Deira%2C%20Dubai%2C%20UAE&output=embed"
                className="h-full min-h-[320px] w-full grayscale-[0.3] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
