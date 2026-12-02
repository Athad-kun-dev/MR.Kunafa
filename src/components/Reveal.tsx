import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

// --- shared variants -------------------------------------------------------

export const rise = {
  hidden: { opacity: 0, y: 34 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay: i * 0.09, ease: EASE },
  }),
};

export const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

export const stagger = (gap = 0.09, delay = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
});

// --- components ------------------------------------------------------------

export function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-70px' }}
      variants={{
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0, transition: { duration: 0.75, delay, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  kicker,
  heading,
  sub,
  align = 'center',
  dark = false,
}: {
  kicker: string;
  heading: ReactNode;
  sub?: string;
  align?: 'center' | 'start';
  dark?: boolean;
}) {
  const alignCls = align === 'center' ? 'text-center mx-auto items-center' : 'text-start items-start';
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-70px' }}
      variants={stagger(0.12)}
      className={`flex max-w-3xl flex-col ${alignCls}`}
    >
      <motion.p
        variants={{
          hidden: { opacity: 0, y: 16 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
        }}
        className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] ${
          dark ? 'text-gold-400' : 'text-gold-600'
        }`}
      >
        <span className="h-px w-8 bg-current" aria-hidden="true" />
        {kicker}
        {align === 'center' && <span className="h-px w-8 bg-current" aria-hidden="true" />}
      </motion.p>
      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 26 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
        }}
        className={`mt-5 font-display text-3xl leading-[1.15] sm:text-4xl lg:text-5xl ${
          dark ? 'text-cream-50' : 'text-cocoa-900'
        }`}
      >
        {heading}
      </motion.h2>
      {sub && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
          }}
          className={`mt-5 max-w-xl text-base leading-relaxed sm:text-lg ${
            dark ? 'text-cream-200/75' : 'text-cocoa-700/80'
          }`}
        >
          {sub}
        </motion.p>
      )}
    </motion.div>
  );
}

// Word-by-word headline reveal
export function WordReveal({
  text,
  className,
  delay = 0,
  accentIndexes = [],
  accentClass = 'text-gold-400',
}: {
  text: string;
  className?: string;
  delay?: number;
  accentIndexes?: number[];
  accentClass?: string;
}) {
  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="visible"
      variants={stagger(0.08, delay)}
      aria-label={text}
    >
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em]" aria-hidden="true">
          <motion.span
            className={`inline-block will-change-transform ${accentIndexes.includes(i) ? accentClass : ''}`}
            variants={{
              hidden: { y: '110%' },
              visible: { y: 0, transition: { duration: 0.8, ease: EASE } },
            }}
          >
            {w}
          </motion.span>
          <span>&nbsp;</span>
        </span>
      ))}
    </motion.span>
  );
}

// Masked image reveal for scroll entrance
export function MaskedReveal({
  children,
  className,
  delay = 0,
  ...rest
}: { children: ReactNode; className?: string; delay?: number } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      className={`overflow-hidden ${className ?? ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: { clipPath: 'inset(8% 6% 8% 6% round 24px)', opacity: 0 },
        visible: {
          clipPath: 'inset(0% 0% 0% 0% round 24px)',
          opacity: 1,
          transition: { clipPath: { duration: 1.0, ease: EASE }, opacity: { duration: 0.6, delay: delay + 0.15 }, delay },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
