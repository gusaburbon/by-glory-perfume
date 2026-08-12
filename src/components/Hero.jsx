import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { translations, socialLinks } from '../data/translations';

export const Hero = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient with texture */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-dark to-charcoal" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('/2025-11-09 20.24.07.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'overlay',
        }}
      />
      
      {/* Decorative glow effects */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-sandgold/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-lavender/10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl md:text-5xl lg:text-6xl font-cormorant font-bold text-soft-ivory mb-6 leading-tight tracking-wide"
            >
              {t.hero.title}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-gray-300 mb-8 font-manrope leading-relaxed max-w-xl"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <a
                href={socialLinks.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-sandgold to-lavender text-charcoal font-manrope font-semibold text-sm md:text-base shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 glow-effect-hover"
              >
                {t.hero.createBtn}
              </a>
              
              <a
                href="#catalog"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-sandgold/50 text-sandgold font-manrope font-semibold text-sm md:text-base hover:bg-sandgold/10 hover:border-sandgold transition-all duration-300"
              >
                {t.hero.catalogBtn}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-wrap gap-4 text-sm text-gray-400 font-manrope"
            >
              <a href={socialLinks.telegram} className="hover:text-sandgold transition-colors underline">
                Telegram
              </a>
              <a href={socialLinks.whatsapp} className="hover:text-sandgold transition-colors underline">
                WhatsApp
              </a>
              <a href={socialLinks.instagram} className="hover:text-sandgold transition-colors underline">
                Instagram
              </a>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative"
          >
            <div className="relative w-full h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/2025-11-09 20.24.07.jpg"
                alt="Premium perfume bottles collection"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
            </div>
            
            {/* Floating decorative element */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-8 -right-8 w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-sandgold/30 shadow-2xl"
            >
              <img
                src="/2025-11-09 20.24.07.jpg"
                alt="Amber glass bottles"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};



