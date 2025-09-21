import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp, FaInstagram, FaBuilding, FaHeart, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const openWhatsApp = () => {
    const phoneNumber = '7411306758';
    const message = 'Hello! I would like to connect with you regarding your portfolio.';
    const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const socialLinks = [
    {
      icon: FaGithub,
      name: 'GitHub',
      url: 'https://github.com/dashboard',
      color: 'hover:text-gray-800 dark:hover:text-gray-200'
    },
    {
      icon: FaLinkedin,
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/anagadarshan/',
      color: 'hover:text-blue-600'
    },
    {
      icon: FaInstagram,
      name: 'Instagram',
      url: 'https://www.instagram.com/_darshhhh_04/',
      color: 'hover:text-pink-600'
    },
    {
      icon: FaBuilding,
      name: 'Ambinix Ventures',
      url: 'https://www.ambinixventures.in/',
      color: 'hover:text-purple-600'
    },
    {
      icon: FaWhatsapp,
      name: 'WhatsApp',
      onClick: openWhatsApp,
      color: 'hover:text-green-600'
    }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 dark:bg-dark-900 text-white">
      <div className="container-custom">
        <div className="py-12">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold gradient-text mb-4">
                  A Nagadarshan
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                  AI & Full-Stack Enthusiast passionate about building intelligent applications 
                  and creating AI agents to solve real-world problems.
                </p>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    social.onClick ? (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.2, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={social.onClick}
                        className={`w-10 h-10 bg-gray-800 dark:bg-dark-700 rounded-lg flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 hover:bg-primary-600`}
                        aria-label={social.name}
                      >
                        <social.icon size={18} />
                      </motion.button>
                    ) : (
                      <motion.a
                        key={index}
                        whileHover={{ scale: 1.2, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-10 h-10 bg-gray-800 dark:bg-dark-700 rounded-lg flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 hover:bg-primary-600`}
                        aria-label={social.name}
                      >
                        <social.icon size={18} />
                      </motion.a>
                    )
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Quick Links */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  {footerLinks.map((link, index) => (
                    <li key={index}>
                      <button
                        onClick={() => scrollToSection(link.href)}
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-left"
                      >
                        {link.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Contact Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
                <div className="space-y-2 text-gray-400">
                  <p>anagadarshan21@gmail.com</p>
                  <p>+91 74113 06758</p>
                  <p>India</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 dark:border-dark-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              {/* Copyright */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center text-gray-400 mb-4 md:mb-0"
              >
                <span>© {currentYear} A Nagadarshan. Made with</span>
                <FaHeart className="w-4 h-4 text-red-500 mx-2" />
                <span>and modern web technologies.</span>
              </motion.div>

              {/* Back to Top Button */}
              <motion.button
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                onClick={scrollToTop}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors duration-300"
              >
                <FaArrowUp className="w-4 h-4" />
                <span>Back to Top</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
