import { motion } from 'framer-motion';

export default function NewsletterSection() {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, #355E3B 0%, transparent 50%), radial-gradient(circle at 80% 50%, #C5A572 0%, transparent 50%)',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-[#C5A572] text-xs sm:text-sm tracking-[0.3em] uppercase font-medium">
            Newsletter
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#355E3B]">
            Restez informé de nos <span className="italic font-serif text-[#C5A572]">nouveautés</span>
          </h2>
          <p className="mt-4 text-[#3E2723]/60 text-sm sm:text-base max-w-xl mx-auto">
            Recevez en exclusivité nos offres, nos nouvelles collections et nos conseils de dégustation.
          </p>

          <motion.form
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Votre adresse e-mail"
              className="flex-1 px-5 py-3.5 rounded-full border border-[#355E3B]/20 bg-[#FAF3E0]/50 text-[#3E2723] placeholder:text-[#3E2723]/40 focus:outline-none focus:border-[#355E3B]/50 focus:ring-2 focus:ring-[#355E3B]/10 transition-all text-sm sm:text-base"
            />
            <motion.button
              type="submit"
              className="px-8 py-3.5 bg-[#355E3B] text-[#FAF3E0] font-semibold rounded-full text-sm sm:text-base hover:bg-[#2a4a2f] transition-colors whitespace-nowrap"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {"S'inscrire"}
            </motion.button>
          </motion.form>

          <p className="mt-4 text-[#3E2723]/40 text-xs">
            En vous inscrivant, vous acceptez notre politique de confidentialité.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
        >
          {[
            {
              icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 8h14M5 8a2 2 0 1 1 0-4h14a2 2 0 1 1 0 4M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
                  <path d="M9 12h6" />
                </svg>
              ),
              title: 'Livraison offerte',
              desc: 'Dès 50 € d achat en France métropolitaine',
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              ),
              title: 'Qualité garantie',
              desc: 'Produits 100 % authentiques Mariages Frères',
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              ),
              title: 'Conseil expert',
              desc: 'Notre équipe vous guide dans vos choix',
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-[#FAF3E0]/80 transition-colors duration-300 group"
              whileHover={{ y: -4 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-full bg-[#355E3B]/10 text-[#355E3B] flex items-center justify-center mb-4 group-hover:bg-[#355E3B] group-hover:text-[#FAF3E0] transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="text-[#355E3B] font-medium mb-1">{item.title}</h3>
              <p className="text-[#3E2723]/60 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
