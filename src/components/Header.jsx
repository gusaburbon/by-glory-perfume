import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export const Header = () => {
  const { lang, toggleLanguage } = useLanguage();
  const t = translations[lang];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-charcoal/80 backdrop-blur-md border-b border-sandgold/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl md:text-3xl font-cormorant font-semibold text-sandgold tracking-wider"
          >
            By Glory
          </motion.div>

          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#catalog"
              className="text-sm font-manrope text-gray-300 hover:text-sandgold transition-colors"
            >
              {t.nav.catalog}
            </a>
            <a
              href="#how"
              className="text-sm font-manrope text-gray-300 hover:text-sandgold transition-colors"
            >
              {t.nav.how}
            </a>
            <a
              href="#reviews"
              className="text-sm font-manrope text-gray-300 hover:text-sandgold transition-colors"
            >
              {t.nav.reviews}
            </a>
          </nav>

          <button
            onClick={toggleLanguage}
            className="px-4 py-2 rounded-full border border-sandgold/30 text-sm font-manrope text-gray-300 hover:border-sandgold hover:text-sandgold transition-all glow-effect-hover"
            aria-label="Toggle language"
          >
            {lang === 'ru' ? 'RU' : 'EN'}
          </button>
        </div>
      </div>
    </motion.header>
  );
};




