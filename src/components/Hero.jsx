import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaPlay } from 'react-icons/fa';
import { HiOutlineOfficeBuilding, HiOutlineUserGroup, HiOutlineTrendingUp } from 'react-icons/hi';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import Logo from './Logo';

const Hero = () => {
  const { t } = useTranslation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  const stats = [
    { icon: HiOutlineOfficeBuilding, value: 63, suffix: '+', label: t('hero.stats.projects') },
    { icon: HiOutlineTrendingUp, value: 6, suffix: '+', label: t('hero.stats.experience') },
    { icon: HiOutlineUserGroup, value: 1000, suffix: '+', label: t('hero.stats.clients') },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(233, 201, 114, 0.1) 0%, transparent 50%), 
                           radial-gradient(circle at 80% 20%, rgba(233, 201, 114, 0.1) 0%, transparent 50%)`
        }} />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-2xl md:text-4xl text-primary mb-6 font-light">
            {t('hero.subtitle')}
          </h2>
          
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('hero.description')}
          </p>

        </motion.div>

        {/* Stats */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.2 + index * 0.2 }}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 text-center border border-white/10"
            >
              <stat.icon className="text-4xl text-primary mx-auto mb-4" />
              <div className="text-3xl font-bold text-white mb-2">
                {inView && (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2}
                    delay={1.5 + index * 0.2}
                  />
                )}
                <span>{stat.suffix}</span>
              </div>
              <p className="text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-primary rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-primary rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;