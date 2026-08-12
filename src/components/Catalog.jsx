import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations, socialLinks } from '../data/translations';

const perfumeImages = {
  'Dark Aura': '/dark-aura.jpg',
  'Eternal Touch': '/eternal-touch.jpg',
  'Velvet Moon': '/velvet-moon.jpg',
  'Old Money': '/old-money.jpg',
};

const getPerfumeImage = (perfumeName) =>
  perfumeImages[perfumeName] || '/2025-11-09 20.24.07.jpg';

export const Catalog = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="catalog" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-cormorant font-bold text-soft-ivory mb-4 tracking-wide"
          >
            {t.catalog.title}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-400 font-manrope max-w-2xl mx-auto"
          >
            {t.catalog.subtitle}
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {t.catalog.items.map((perfume, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -12, scale: 1.03 }}
              className="bg-gradient-to-br from-charcoal-dark to-deepblue rounded-2xl overflow-hidden border border-sandgold/20 hover:border-sandgold/50 transition-all duration-300 glow-effect-hover group"
            >
              <div className="relative h-64 overflow-hidden bg-charcoal">
                <img
                  src={getPerfumeImage(perfume.name)}
                  alt={perfume.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback на существующее изображение, если файл не найден
                    if (e.target.src !== window.location.origin + '/2025-11-09 20.24.07.jpg') {
                      e.target.src = '/2025-11-09 20.24.07.jpg';
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-cormorant font-bold text-sandgold mb-2">
                  {perfume.name}
                </h3>
                <p className="text-smoky-rose font-manrope text-sm mb-3 italic">
                  {perfume.notes}
                </p>
                <p className="text-gray-400 font-manrope text-sm mb-4">
                  {perfume.desc}
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href={socialLinks.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-sandgold hover:text-lavender font-manrope underline transition-colors"
                  >
                    {t.catalog.buyBtn}
                  </a>
                  <a
                    href={socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-smoky-rose font-manrope underline transition-colors"
                  >
                    {t.catalog.viewBtn}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};



