import { motion } from 'framer-motion';
import { testimonials } from '../data/mockData';

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FAF3E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#C5A572] text-xs sm:text-sm tracking-[0.3em] uppercase font-medium">
            Témoignages
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#355E3B]">
            Ce que disent nos <span className="italic font-serif text-[#C5A572]">clients</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(53,94,59,0.15)' }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-[#355E3B]/5 transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" className="w-4 h-4 text-[#C5A572]" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-[#3E2723]/80 text-sm sm:text-base leading-relaxed mb-6">
                {testimonial.text}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#355E3B]/10 flex items-center justify-center text-[#355E3B] font-semibold text-sm">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[#355E3B] font-medium text-sm">{testimonial.name}</div>
                  <div className="text-[#3E2723]/50 text-xs">{testimonial.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
