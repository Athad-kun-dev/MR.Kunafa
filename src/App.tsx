import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider } from '@/i18n/LanguageContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SignatureDesserts from '@/components/SignatureDesserts';
import Menu from '@/components/Menu';
import BrandExperience from '@/components/BrandExperience';
import Gallery from '@/components/Gallery';
import LocationSection from '@/components/LocationSection';
import Footer from '@/components/Footer';
import { EASE } from '@/components/Reveal';

function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] grid place-items-center bg-cocoa-950"
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="relative grid place-items-center"
        >
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
            className="h-16 w-16 rounded-full border-2 border-gold-500/20 border-t-gold-500"
          />
          <span className="absolute font-display text-xl text-gold-400">K</span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="text-[0.7rem] font-medium uppercase text-cream-200/70"
        >
          MR.KUNAFA
        </motion.p>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LanguageProvider>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <SignatureDesserts />
        <Menu />
        <BrandExperience />
        <Gallery />
        <LocationSection />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
