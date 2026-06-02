import { motion } from 'framer-motion';
import { categories } from '../data/mockData';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function CategoriesSection() {
  return (
    <section id="collections" className="py-16 sm:py-24 bg-[#FAF3E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#C5A572] text-xs sm:text-sm tracking-[0.3em] uppercase font-medium">
            Nos univers
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#355E3B]">
            Collections <span className="italic font-serif text-[#C5A572]">d exception</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-[#3E2723]/70 text-sm sm:text-base">
            Parcourez nos gammes soigneusement sélectionnées, du thé noir puissant aux infusions délicates.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {categories.map((category) => (
            <motion.a
              key={category.id}
              href="#produits"
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer"
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#355E3B]/90 via-[#355E3B]/30 to-transparent transition-opacity duration-500 group-hover:from-[#3E2723]/95" />
              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                <motion.span
                  className="text-[#C5A572] text-xs tracking-widest uppercase mb-1"
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1 }}
                >
                  {category.count} références
                </motion.span>
                <h3 className="text-white text-xl sm:text-2xl font-light mb-1">{category.name}</h3>
                <p className="text-white/70 text-sm">{category.description}</p>
                <motion.div
                  className="mt-3 flex items-center gap-2 text-[#C5A572] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  Découvrir
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
