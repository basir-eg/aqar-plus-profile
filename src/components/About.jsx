import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import { HiOutlineUser, HiOutlineCalendar, HiOutlineStar, HiOutlineOfficeBuilding } from 'react-icons/hi';

const About = () => {
  const { t } = useTranslation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-light to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            {t('about.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Chairman Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mr-4">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-white">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-dark">{t('about.chairman')}</h3>
                  <p className="text-gray-600 font-medium">Chairman & CEO</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {t('about.description')}
              </p>
            </div>

            {/* Achievements Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-white"
              >
                <HiOutlineStar className="text-4xl mb-3" />
                <h4 className="font-semibold mb-2">Certified PMP</h4>
                <p className="text-sm opacity-90">Project Management Professional</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <HiOutlineOfficeBuilding className="text-4xl text-primary mb-3" />
                <h4 className="font-semibold text-dark mb-2">Civil Engineer</h4>
                <p className="text-sm text-gray-600">Bachelor's Degree</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Journey Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-dark mb-6 flex items-center">
                <HiOutlineCalendar className="text-primary mr-3 text-3xl" />
                {t('about.journey')}
              </h3>
              
              <div className="space-y-6">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative pl-8 border-l-4 border-primary pb-6"
                >
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-dark mb-2">2018</h4>
                    <p className="text-gray-700 text-sm">
                      Started as <strong>Mazid Real Estate Marketing</strong>
                    </p>
                  </div>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative pl-8 border-l-4 border-secondary"
                >
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4">
                    <h4 className="font-semibold text-dark mb-2">2024</h4>
                    <p className="text-gray-700 text-sm">
                      Rebranded to <strong>AQAR PLUS Real Estate Marketing</strong>
                    </p>
                  </div>
                </motion.div>
              </div>
              
              <p className="text-gray-700 leading-relaxed mt-6">
                {t('about.journeyText')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;