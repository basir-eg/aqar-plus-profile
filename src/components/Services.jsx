import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import { 
  HiOutlineUserGroup, 
  HiOutlineCog, 
  HiOutlineTrendingUp, 
  HiOutlineSpeakerphone, 
  HiOutlineTag, 
  HiOutlineCreditCard, 
  HiOutlineColorSwatch, 
  HiOutlineCalendar 
} from 'react-icons/hi';

const Services = () => {
  const { t } = useTranslation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const services = [
    { icon: HiOutlineUserGroup, color: 'from-blue-500 to-blue-600' },
    { icon: HiOutlineCog, color: 'from-green-500 to-green-600' },
    { icon: HiOutlineTrendingUp, color: 'from-purple-500 to-purple-600' },
    { icon: HiOutlineSpeakerphone, color: 'from-red-500 to-red-600' },
    { icon: HiOutlineTag, color: 'from-yellow-500 to-yellow-600' },
    { icon: HiOutlineCreditCard, color: 'from-indigo-500 to-indigo-600' },
    { icon: HiOutlineColorSwatch, color: 'from-pink-500 to-pink-600' },
    { icon: HiOutlineCalendar, color: 'from-teal-500 to-teal-600' },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            {t('services.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t('services.list', { returnObjects: true }).map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                y: -10 
              }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 bg-gradient-to-r ${services[index].color} rounded-full flex items-center justify-center mb-4 mx-auto group-hover:glow`}
              >
                {React.createElement(services[index].icon, {
                  className: "text-white text-2xl"
                })}
              </motion.div>
              
              <h3 className="text-lg font-semibold text-dark mb-3 text-center group-hover:text-primary transition-colors duration-300">
                {service}
              </h3>
              
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto"
              />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
        </motion.div>
      </div>
    </section>
  );
};

export default Services;