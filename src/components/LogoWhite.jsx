import React from 'react';
import { motion } from 'framer-motion';

const LogoWhite = ({ size = 'md', className = '', showText = false }) => {
  const sizes = {
    sm: { container: 'w-8 h-6', text: 'text-sm' },
    md: { container: 'w-12 h-9', text: 'text-lg' },
    lg: { container: 'w-16 h-12', text: 'text-xl' },
    xl: { container: 'w-24 h-18', text: 'text-2xl' },
    xxl: { container: 'w-32 h-24', text: 'text-3xl' }
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className={`${sizes[size].container} relative flex items-center justify-center`}
      >
        {/* SVG أبيض للخلفيات الداكنة */}
        <svg 
          viewBox="0 0 400 300" 
          className="w-full h-full object-contain"
          fill="none"
        >
          <defs>
            <linearGradient id="whiteGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#ffffff'}} />
              <stop offset="100%" style={{stopColor: '#f0f0f0'}} />
            </linearGradient>
          </defs>

          {/* البرج الأيسر المنحني */}
          <motion.path
            d="M 60 220 Q 60 60 85 60 Q 95 60 95 220"
            stroke="url(#whiteGradient)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.2 }}
          />

          {/* البرج الثاني */}
          <motion.path
            d="M 80 220 Q 80 80 105 80 Q 115 80 115 220"
            stroke="url(#whiteGradient)"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.4 }}
          />

          {/* المبنى الرئيسي */}
          <motion.path
            d="M 130 220 L 130 50 Q 130 40 140 40 L 190 40 Q 200 40 200 50 L 250 50 Q 260 50 260 60 L 320 60 Q 330 60 330 70 L 330 220"
            stroke="url(#whiteGradient)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.6 }}
          />
          
          {/* نمط المعينات */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            fill="url(#whiteGradient)"
          >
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
          </motion.g>

          {/* الخط المنحني السفلي */}
          <motion.path
            d="M 40 220 Q 200 230 360 220"
            stroke="url(#whiteGradient)"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 2 }}
          />

          {/* النص AQAR PLUS */}
          <motion.text
            x="60"
            y="270"
            fontSize="24"
            fontWeight="300"
            fill="none"
            stroke="url(#whiteGradient)"
            strokeWidth="1.5"
            fontFamily="Arial, sans-serif"
            letterSpacing="4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
          >
            AQAR PLUS
          </motion.text>
        </svg>
      </motion.div>
      
      {showText && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col"
        >
          <span 
            className={`font-light ${sizes[size].text} tracking-[0.3em] text-white`}
          >
            AQAR PLUS
          </span>
          {(size === 'xl' || size === 'xxl') && (
            <span 
              className={`text-xs font-extralight tracking-[0.4em] opacity-80 mt-1 text-white`}
            >
              REAL ESTATE MARKETING
            </span>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default LogoWhite;