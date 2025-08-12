import React from 'react';
import { motion } from 'framer-motion';
import logoImage from '../assets/aqar-plus-logo.png';

const Logo = ({ size = 'md', className = '', showText = false, variant = 'colored' }) => {
  const sizes = {
    sm: { container: 'w-8 h-6', text: 'text-sm' },
    md: { container: 'w-12 h-9', text: 'text-lg' },
    lg: { container: 'w-16 h-12', text: 'text-xl' },
    xl: { container: 'w-20 h-15', text: 'text-2xl' },
    xxl: { container: 'w-24 h-18', text: 'text-3xl' }
  };

  const logoStyle = variant === 'white' ? {
    filter: 'brightness(0) invert(1)'
  } : {};

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <motion.div className={`${sizes[size].container} flex items-center justify-center`}>
        <motion.img
          src={logoImage}
          alt="AQAR PLUS Logo"
          className="w-full h-full object-contain"
          style={logoStyle}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        />
      </motion.div>
      
      {showText && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <span 
            className={`font-light ${sizes[size].text} tracking-wider ${
              variant === 'white' ? 'text-white' : 'text-primary'
            }`}
          >
            AQAR PLUS
          </span>
        </motion.div>
      )}
    </div>
  );
};

export default Logo;