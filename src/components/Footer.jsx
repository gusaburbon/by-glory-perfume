import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { translations, socialLinks } from '../data/translations';

export const Footer = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <footer className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-black/50 border-t border-sandgold/10">
      <div className="max-w-7xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-lg md:text-xl text-gray-300 font-manrope mb-4"
        >
          {t.footer.address}
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 md:gap-6 mb-6 text-sm md:text-base"
        >
          <a
            href={socialLinks.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-sandgold transition-colors font-manrope underline"
          >
            💌 Telegram
          </a>
          <span className="text-gray-600">|</span>
          <a
            href={socialLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-sandgold transition-colors font-manrope underline"
          >
            WhatsApp
          </a>
          <span className="text-gray-600">|</span>
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-sandgold transition-colors font-manrope underline"
          >
            Instagram
          </a>
          <span className="text-gray-600">|</span>
          <a
            href={socialLinks.email}
            className="text-gray-400 hover:text-sandgold transition-colors font-manrope underline"
          >
            Email
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-sm md:text-base text-gray-500 font-manrope italic max-w-2xl mx-auto"
        >
          {t.footer.copyright}
        </motion.p>
      </div>
    </footer>
  );
};




