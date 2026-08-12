import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export const Reviews = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="reviews" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative">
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
            {t.reviews.title}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-400 font-manrope max-w-2xl mx-auto"
          >
            {t.reviews.subtitle}
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-3 gap-6 md:gap-8"
        >
          {t.reviews.items.map((review, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-gradient-to-br from-charcoal-dark to-deepblue p-6 md:p-8 rounded-2xl border border-smoky-rose/20 hover:border-smoky-rose/40 transition-all duration-300 glow-effect-hover relative"
            >
              <div className="absolute top-4 left-4 text-3xl opacity-20">"</div>
              {review.video && (
                <div className="mb-4 rounded-xl overflow-hidden relative z-10 video-no-sound">
                  <video
                    src={review.video}
                    className="w-full h-auto max-h-48 md:max-h-56 object-contain"
                    controls
                    controlsList="nodownload nofullscreen"
                    playsInline
                    muted
                    onVolumeChange={(e) => {
                      e.target.muted = true;
                    }}
                    onLoadedMetadata={(e) => {
                      e.target.muted = true;
                      e.target.volume = 0;
                    }}
                  />
                </div>
              )}
              <blockquote className="text-gray-300 font-manrope text-base md:text-lg italic leading-relaxed mb-4 relative z-10">
                {review.text}
              </blockquote>
              <cite className="text-smoky-rose font-manrope text-sm not-italic">
                — {review.author}
              </cite>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

