import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import { HiOutlineStar, HiOutlineUserGroup, HiOutlineNewspaper, HiOutlineChartBar, HiOutlineLightBulb } from 'react-icons/hi';

const Achievements = () => {
  const { t } = useTranslation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const achievementIcons = [HiOutlineStar, HiOutlineUserGroup, HiOutlineLightBulb, HiOutlineNewspaper, HiOutlineChartBar];

  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-dark via-gray-900 to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            {t('achievements.title')}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-6">
            {t('achievements.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {t('achievements.milestones', { returnObjects: true }).map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center"
                >
                  {React.createElement(achievementIcons[index % achievementIcons.length], {
                    className: "text-white text-2xl"
                  })}
                </motion.div>
                <div className="flex-1">
                  <p className="text-gray-300 leading-relaxed">{milestone}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Numbers Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-24 h-24 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 glow"
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor"/>
              </svg>
            </motion.div>
            <h3 className="text-xl font-semibold text-white mb-2">63+ Projects</h3>
            <p className="text-gray-400">Successfully Marketed</p>
          </div>

          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-24 h-24 bg-gradient-to-r from-secondary to-primary rounded-full flex items-center justify-center mx-auto mb-4 glow"
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor"/>
              </svg>
            </motion.div>
            <h3 className="text-xl font-semibold text-white mb-2">6+ Years</h3>
            <p className="text-gray-400">Of Excellence</p>
          </div>

          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-24 h-24 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 glow"
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" fill="currentColor"/>
              </svg>
            </motion.div>
            <h3 className="text-xl font-semibold text-white mb-2">100% Satisfaction</h3>
            <p className="text-gray-400">Client Success Rate</p>
          </div>
        </motion.div>

        {/* Media Coverage */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-8">Featured In</h3>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {['Al-Nahar TV', 'Sada El-Balad TV', 'Al-Hadath Al-Youm'].map((media, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1 }}
                className="glass rounded-lg px-6 py-3"
              >
                <span className="text-primary font-semibold">{media}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;