import { motion } from 'framer-motion';
import { products } from '../data/mockData';

export default function ProductGrid() {
  return (
    <section id="produits" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-16 gap-4"
        >
          <div>
            <span className="text-[#C5A572] text-xs sm:text-sm tracking-[0.3em] uppercase font-medium">
              Sélection
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#355E3B]">
              Nos thés <span className="italic font-serif text-[#C5A572]">phares</span>
            </h2>
          </div>
          <motion.button
            className="self-start sm:self-auto px-6 py-2.5 border border-[#355E3B]/30 text-[#355E3B] rounded-full text-sm font-medium hover:bg-[#355E3B] hover:text-white transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tout le catalogue
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#FAF3E0] aspect-square mb-4">
                {product.badge && (
                  <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#355E3B] text-[#FAF3E0] text-xs font-medium rounded-full">
                    {product.badge}
                  </span>
                )}
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.div
                  className="absolute inset-0 bg-[#355E3B]/0 group-hover:bg-[#355E3B]/20 transition-colors duration-500 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.button
                    className="px-6 py-3 bg-white text-[#355E3B] font-semibold rounded-full text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl"
                    whileTap={{ scale: 0.95 }}
                  >
                    Ajouter au panier
                  </motion.button>
                </motion.div>
              </div>

              <div className="space-y-1">
                <span className="text-[#C5A572] text-xs tracking-wider uppercase">{product.category}</span>
                <h3 className="text-lg sm:text-xl font-medium text-[#3E2723] group-hover:text-[#355E3B] transition-colors">
                  {product.name}
                </h3>
                <p className="text-[#3E2723]/60 text-sm line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xl font-semibold text-[#355E3B]">
                    {product.price.toFixed(2).replace('.', ',')} €
                  </span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#C5A572]" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
