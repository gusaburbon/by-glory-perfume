import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations, socialLinks } from '../data/translations';

export const CTA = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    telegram: '',
    email: '',
    comment: '',
    perfume: '',
    oil: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Здесь можно добавить отправку формы
    const message = `Новая заявка от ${formData.name}\n\nWhatsApp: ${formData.whatsapp}\nTelegram: ${formData.telegram}\nEmail: ${formData.email}\nАромат: ${formData.perfume || 'Не выбран'}\nАрома-масло: ${formData.oil || 'Не выбрано'}\nКомментарий: ${formData.comment}`;
    const telegramUrl = `https://t.me/byglory_perfume?text=${encodeURIComponent(message)}`;
    window.open(telegramUrl, '_blank');
    
    // Сброс формы
    setFormData({
      name: '',
      whatsapp: '',
      telegram: '',
      email: '',
      comment: '',
      perfume: '',
      oil: '',
    });
  };

  return (
    <section
      id="cta"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal-dark to-charcoal" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('/2025-11-09 20.24.07.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-sandgold/20 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-4xl lg:text-5xl font-cormorant font-bold text-soft-ivory mb-6 tracking-wide"
          >
            {t.cta.title}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 font-manrope mb-10 max-w-2xl mx-auto"
          >
            {t.cta.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <a
              href={socialLinks.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-sandgold to-lavender text-charcoal font-manrope font-semibold text-base shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 glow-effect-hover"
            >
              {t.cta.buyBtn}
            </a>
            
            <a
              href={socialLinks.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-sandgold/50 text-sandgold font-manrope font-semibold text-base hover:bg-sandgold/10 hover:border-sandgold transition-all duration-300"
            >
              {t.cta.createBtn}
            </a>
          </motion.div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <h3 className="text-2xl md:text-3xl font-cormorant font-bold text-soft-ivory mb-8 text-center">
            {t.cta.formTitle}
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 font-manrope text-sm mb-2">
                  {t.cta.formName}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.cta.formNamePlaceholder}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-charcoal-dark border border-sandgold/30 text-soft-ivory placeholder-gray-500 focus:outline-none focus:border-sandgold transition-colors font-manrope"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-manrope text-sm mb-2">
                  {t.cta.formWhatsApp}
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder={t.cta.formWhatsAppPlaceholder}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-charcoal-dark border border-sandgold/30 text-soft-ivory placeholder-gray-500 focus:outline-none focus:border-sandgold transition-colors font-manrope"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 font-manrope text-sm mb-2">
                  {t.cta.formTelegram}
                </label>
                <input
                  type="text"
                  name="telegram"
                  value={formData.telegram}
                  onChange={handleChange}
                  placeholder={t.cta.formTelegramPlaceholder}
                  className="w-full px-4 py-3 rounded-lg bg-charcoal-dark border border-sandgold/30 text-soft-ivory placeholder-gray-500 focus:outline-none focus:border-sandgold transition-colors font-manrope"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-manrope text-sm mb-2">
                  {t.cta.formEmail}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.cta.formEmailPlaceholder}
                  className="w-full px-4 py-3 rounded-lg bg-charcoal-dark border border-sandgold/30 text-soft-ivory placeholder-gray-500 focus:outline-none focus:border-sandgold transition-colors font-manrope"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 font-manrope text-sm mb-2">
                  {t.cta.formPerfume}
                </label>
                <select
                  name="perfume"
                  value={formData.perfume}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-charcoal-dark border border-sandgold/30 text-soft-ivory focus:outline-none focus:border-sandgold transition-colors font-manrope"
                >
                  <option value="">{t.cta.formPerfume}</option>
                  {t.cta.perfumeOptions.map((perfume) => (
                    <option key={perfume} value={perfume} className="bg-charcoal-dark">
                      {perfume}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-manrope text-sm mb-2">
                  {t.cta.formOil}
                </label>
                <select
                  name="oil"
                  value={formData.oil}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-charcoal-dark border border-sandgold/30 text-soft-ivory focus:outline-none focus:border-sandgold transition-colors font-manrope"
                >
                  <option value="">{t.cta.formOil}</option>
                  {t.cta.oilOptions.map((oil) => (
                    <option key={oil} value={oil} className="bg-charcoal-dark">
                      {oil}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-300 font-manrope text-sm mb-2">
                {t.cta.formComment}
              </label>
              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleChange}
                placeholder={t.cta.formCommentPlaceholder}
                rows="4"
                className="w-full px-4 py-3 rounded-lg bg-charcoal-dark border border-sandgold/30 text-soft-ivory placeholder-gray-500 focus:outline-none focus:border-sandgold transition-colors font-manrope resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full px-8 py-4 rounded-full bg-gradient-to-r from-sandgold to-lavender text-charcoal font-manrope font-semibold text-base shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 glow-effect-hover"
            >
              {t.cta.formSubmit}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
