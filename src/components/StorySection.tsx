import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function StorySection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

  const stats = [
    { value: '170+', label: 'Années de savoir-faire' },
    { value: '800+', label: 'Thés et infusions' },
    { value: '40+', label: 'Pays exportés' },
    { value: '4.9', label: 'Note clients' },
  ];

  return (
    <section id="histoire" ref={ref} className="py-16 sm:py-24 bg-[#355E3B] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <span className="text-[#C5A572] text-xs sm:text-sm tracking-[0.3em] uppercase font-medium">
              Heritage
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight">
              L excellence du thé,{' '}
              <span className="italic font-serif text-[#C5A572]">depuis 1854</span>
            </h2>
            <p className="mt-6 text-white/75 text-sm sm:text-base leading-relaxed">
              La Boutique du Thé est fière de distribuer les créations légendaires de Mariages Frères,
              maison parisienne reconnue mondialement pour son art du thé. Chaque feuille est sélectionnée
              avec le plus grand soin pour vous offrir une expérience sensorielle unique.
            </p>
            <p className="mt-4 text-white/60 text-sm sm:text-base leading-relaxed">
              De nos ateliers parisiens à votre tasse, nous perpétuons une tradition d excellence
              et de raffinement qui fait de chaque dégustation un moment d exception.
            </p>

            <motion.div
              className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center sm:text-left"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <div className="text-2xl sm:text-3xl font-light text-[#C5A572]">{stat.value}</div>
                  <div className="text-white/50 text-xs sm:text-sm mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            <motion.a
              href="#produits"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#C5A572] text-[#3E2723] font-semibold rounded-full text-sm hover:bg-[#d4b888] transition-colors"
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir nos thés
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
          </motion.div>

          <motion.div
            className="relative order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative overflow-hidden rounded-2xl aspect-[4/5] sm:aspect-[3/4]">
              <motion.img
                style={{ y: imageY }}
                src="https://images.unsplash.com/photo-1515823064-d6e0c046ca28?w=1200&q=80"
                alt="Thé vert en infusion"
                className="w-full h-[120%] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#355E3B]/40 to-transparent" />
            </div>
            <motion.div
              className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-[#FAF3E0] rounded-xl p-4 sm:p-6 shadow-2xl max-w-[200px] sm:max-w-[240px]"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ scale: 1.05, rotate: -2 }}
            >
              <p className="text-[#355E3B] text-sm italic font-serif leading-relaxed">
                {"\"Le thé est un art de vivre, une invitation au voyage.\""}
              </p>
              <p className="text-[#C5A572] text-xs mt-2 font-medium">— Mariages Frères</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
