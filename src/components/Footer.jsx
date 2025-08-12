import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi';
import Logo from './Logo';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Logo size="xxl"  showText={false} />
            <p className="text-gray-400 mt-4">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-primary mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <HiOutlinePhone className="text-primary" />
                <span>+20 106 298 0109</span>
              </div>
              <div className="flex items-center space-x-3">
                <HiOutlineMail className="text-primary" />
                <span>info@aqarplus.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <HiOutlineLocationMarker className="text-primary" />
                <span>Cairo, Egypt</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-primary mb-4">Quick Links</h4>
            {['home', 'about', 'services', 'achievements', 'contact'].map((link) => (
              <a
                key={link}
                href={`#${link}`}
                className="block py-2 text-gray-400 hover:text-primary transition-colors capitalize"
              >
                {t(`nav.${link}`)}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center">
          <p className="text-gray-400">
            &copy; 2025 AQAR PLUS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;