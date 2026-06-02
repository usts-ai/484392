import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const words = ['L', 'art', 'du', 'thé', 'français'];

  return (
    <section id="accueil" ref={ref} className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=1920&q=80"
          alt="Cérémonie du thé"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#355E3B]/70 via-[#3E2723]/50 to-[#1C1C1C]/80" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-4 sm:mb-6"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C5A572]/20 border border-[#C5A572]/40 text-[#C5A572] text-xs sm:text-sm tracking-[0.25em] uppercase backdrop-blur-sm">
            Distributeur officiel Mariages Frères
          </span>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light text-white mb-4 sm:mb-6 leading-tight">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.5 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block mr-2 sm:mr-3 ${i === 4 ? 'text-[#C5A572] italic font-serif' : ''}`}
            >
              {i === 0 ? "L'" : word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="max-w-xl text-base sm:text-lg text-white/80 mb-8 sm:mb-10 leading-relaxed px-2"
        >
          Découvrez une sélection exclusive de thés d exception, cultivés avec passion et servis avec élégance depuis 1854.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <motion.a
            href="#produits"
            className="px-8 py-3.5 bg-[#C5A572] text-[#3E2723] font-semibold rounded-full text-sm sm:text-base hover:bg-[#d4b888] transition-colors"
            whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(197,165,114,0.4)' }}
            whileTap={{ scale: 0.95 }}
          >
            Explorer la collection
          </motion.a>
          <motion.a
            href="#histoire"
            className="px-8 py-3.5 border-2 border-white/40 text-white font-semibold rounded-full text-sm sm:text-base backdrop-blur-sm hover:bg-white/10 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Notre histoire
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-white/60"
          >
            <span className="text-xs tracking-widest uppercase">Défiler</span>
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FAF3E0] to-transparent z-20" />
    </section>
  );
}
