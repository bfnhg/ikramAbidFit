import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Dumbbell, ChevronDown } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Accueil', href: '/', anchor: '#home' },
    { name: 'À propos', href: '/', anchor: '#about' },
    { name: 'plan d\'entraînement', href: '/services', anchor: '#services',
       subItems: [
      { name: 'Gold', href: '/services/gold' },
      { name: 'Platinum', href: '/services/platinum' },
      { name: 'Diamond', href: '/services/diamond' },
      { name: 'Promo', href: '/services/promo' },
    ]},
    { name: 'Témoignages', href: '/', anchor: '#testimonials' },
    { name: 'Contact', href: '/', anchor: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Handle anchor link scrolling
    if (location.hash && location.pathname === '/') {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <Link to="/" className="flex items-center space-x-2">
              <Dumbbell className="h-8 w-8 text-baby-pink-500" />
              <span className="text-baby-pink-800 font-bold text-xl">Ikram Abid</span>
              {/* <span className="text-baby-pink-800 font-bold text-xl">0,0001&gt;0</span> */}
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                {item.subItems ? (
                  <div
                    className="text-baby-pink-700 hover:text-baby-pink-500 transition-colors duration-200 font-medium cursor-pointer flex items-center"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <Link to={item.href}>{item.name}</Link>
                    <ChevronDown className="w-4 h-4 ml-1" />
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full left-0 bg-white shadow-lg rounded-lg py-2 z-10"
                      >
                        {item.subItems.map((subItem) => (
                          <Link
                            key={subItem.name}
                            to={subItem.href}
                            className="block px-4 py-2 text-baby-pink-700 hover:text-baby-pink-500 hover:bg-baby-pink-50 transition-colors"
                            onClick={() => setIsServicesOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <motion.div whileHover={{ y: -2 }}>
                    <Link
                      to={item.anchor ? `${item.href}${item.anchor}` : item.href}
                      className="text-baby-pink-700 hover:text-baby-pink-500 transition-colors duration-200 font-medium"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                )}
              </div>
            ))}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/services"
                className="bg-gradient-to-r from-baby-pink-500 to-baby-pink-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-200"
              >
                Réserver
              </Link>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-baby-pink-800"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
        className="md:hidden bg-white/95 backdrop-blur-md overflow-hidden"
      >
        <div className="px-4 py-2 space-y-1">
          {navItems.map((item) => (
            <div key={item.name}>
              {item.subItems ? (
                <>
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    className="w-full text-left px-3 py-2 text-baby-pink-700 hover:text-baby-pink-500 transition-colors flex items-center"
                  >
                    {item.name}
                    <ChevronDown className={`w-4 h-4 ml-1 transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isServicesOpen && (
                    <div className="pl-4 space-y-1">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.href}
                          className="block px-3 py-2 text-baby-pink-700 hover:text-baby-pink-500 transition-colors"
                          onClick={() => {
                            setIsOpen(false);
                            setIsServicesOpen(false);
                          }}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.anchor ? `${item.href}${item.anchor}` : item.href}
                  className="block px-3 py-2 text-baby-pink-700 hover:text-baby-pink-500 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
          <Link
            to="/services"
            className="block w-full mt-4 bg-gradient-to-r from-baby-pink-500 to-baby-pink-600 text-white px-6 py-2 rounded-full font-semibold text-center"
            onClick={() => setIsOpen(false)}
          >
            Réserver
          </Link>
        </div>
      </motion.div>
    </motion.nav>
  );
};

export default Navigation;