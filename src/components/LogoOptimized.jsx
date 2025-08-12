import React from 'react';
import { motion } from 'framer-motion';

const LogoOptimized = ({ size = 'md', className = '', showText = false, variant = 'colored' }) => {
  const sizes = {
    sm: { container: 'w-8 h-6', text: 'text-sm' },
    md: { container: 'w-12 h-9', text: 'text-lg' },
    lg: { container: 'w-16 h-12', text: 'text-xl' },
    xl: { container: 'w-24 h-18', text: 'text-2xl' },
    xxl: { container: 'w-32 h-24', text: 'text-3xl' }
  };

  // استخدام الصورة كـ Data URL مباشرة
  const logoDataUrl = `data:image/svg+xml;base64,${btoa(`
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${variant === 'white' ? '#ffffff' : '#e9c972'}" />
          <stop offset="100%" style="stop-color:${variant === 'white' ? '#ffffff' : '#d4af37'}" />
        </linearGradient>
      </defs>
      
      <!-- البرج الأيسر المنحني -->
      <path d="M 60 220 Q 60 60 85 60 Q 95 60 95 220" stroke="url(#goldGradient)" stroke-width="8" fill="none" stroke-linecap="round" />
      
      <!-- البرج الثاني -->
      <path d="M 80 220 Q 80 80 105 80 Q 115 80 115 220" stroke="url(#goldGradient)" stroke-width="6" fill="none" stroke-linecap="round" />
      
      <!-- المبنى الرئيسي -->
      <path d="M 130 220 L 130 50 Q 130 40 140 40 L 190 40 Q 200 40 200 50 L 250 50 Q 260 50 260 60 L 320 60 Q 330 60 330 70 L 330 220" stroke="url(#goldGradient)" stroke-width="8" fill="none" stroke-linecap="round" />
      
      <!-- نمط المعينات -->
      <g fill="url(#goldGradient)">
        <polygon points="140,70 165,70 165,85 150,85" />
        <polygon points="140,95 170,95 170,110 155,110" />
        <polygon points="140,120 175,120 175,135 160,135" />
        <polygon points="140,145 180,145 180,160 165,160" />
        <polygon points="140,170 185,170 185,185 170,185" />
        <polygon points="140,195 190,195 190,210 175,210" />
        
        <polygon points="180,85 205,85 205,100 190,100" />
        <polygon points="185,110 210,110 210,125 195,125" />
        <polygon points="190,135 215,135 215,150 200,150" />
        <polygon points="195,160 220,160 220,175 205,175" />
        <polygon points="200,185 225,185 225,200 210,200" />
        
        <polygon points="235,100 255,100 255,115 245,115" />
        <polygon points="240,125 260,125 260,140 250,140" />
        <polygon points="245,150 265,150 265,165 255,165" />
        <polygon points="250,175 270,175 270,190 260,190" />
        
        <polygon points="275,120 295,120 295,135 285,135" />
        <polygon points="280,145 300,145 300,160 290,160" />
        <polygon points="285,170 305,170 305,185 295,185" />
      </g>
      
      <!-- الخط المنحني السفلي -->
      <path d="M 40 220 Q 200 230 360 220" stroke="url(#goldGradient)" stroke-width="10" fill="none" stroke-linecap="round" />
      
      <!-- النص AQAR PLUS -->
      <text x="60" y="270" font-size="24" font-weight="300" fill="none" stroke="url(#goldGradient)" stroke-width="1.5" font-family="Arial, sans-serif" letter-spacing="4">AQAR PLUS</text>
    </svg>
  `)}`;

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className={`${sizes[size].container} relative flex items-center justify-center`}
      >
        <motion.img
          src={logoDataUrl}
          alt="AQAR PLUS Logo"
          className="w-full h-full object-contain"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />
      </motion.div>
      
      {showText && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col"
        >
          <span 
            className={`font-light ${sizes[size].text} tracking-[0.3em] ${variant === 'white' ? 'text-white' : 'text-primary'}`}
          >
            AQAR PLUS
          </span>
          {(size === 'xl' || size === 'xxl') && (
            <span 
              className={`text-xs font-extralight tracking-[0.4em] opacity-80 mt-1 ${variant === 'white' ? 'text-white' : 'text-primary'}`}
            >
              REAL ESTATE MARKETING
            </span>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default LogoOptimized;