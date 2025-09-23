import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Ebook from './components/Ebook';
import Contact from './components/Contact';
import GoldDetails from './components/ServiceDetails/GoldDetails';
import PlatinumDetails from './components/ServiceDetails/PlatinumDetails';
import DiamondDetails from './components/ServiceDetails/DiamondDetails';
import PromoDetails from './components/ServiceDetails/PromoDetails';
import { Link } from 'react-router-dom';


const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navigation />
        <Routes>
          {/* Home page with all sections */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <About />
                <Services />
                <Ebook />
                <Testimonials />
                
                <Contact />
              </>
            }
          />
          {/* Service detail pages */}
          <Route path="/services/gold" element={<GoldDetails />} />
          <Route path="/services/platinum" element={<PlatinumDetails />} />
          <Route path="/services/diamond" element={<DiamondDetails />} />
          <Route path="/services/promo" element={<PromoDetails />} />
          {/* Fallback route for unmatched paths */}
          <Route path="*" element={<Services />} />
        </Routes>

        {/* Footer */}
        <footer className="bg-baby-pink-100 border-t border-baby-pink-200 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-baby-pink-400 to-baby-pink-600 rounded-full"></div>
                  <span className="text-baby-pink-800 font-bold text-xl">Ikram Abid 0,00001&gt;0</span>
                </div>
                <p className="text-baby-pink-700 mb-4">
                  Transformez votre corps et votre esprit avec un coaching personnalisé.
                  Diplômée et passionnée.
                </p>
                <p className="text-baby-pink-600 text-sm">
                  © 2025 Ikram Abid - Coach Sportif. Tous droits réservés.
                </p>
              </div>
              
              <div>
                <h4 className="text-baby-pink-800 font-semibold mb-4">Services</h4>
                <ul className="space-y-2">
                  {[
                    { name: 'Gold', href: '/services/gold' },
                    { name: 'Platinum', href: '/services/platinum' },
                    { name: 'Diamond', href: '/services/diamond' },
                    { name: 'Promo', href: '/services/promo' },
                  ].map(service => (
                    <li key={service.name}>
                      <Link to={service.href} className="text-baby-pink-700 hover:text-baby-pink-500 transition-colors">
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-baby-pink-800 font-semibold mb-4">Contact</h4>
                <ul className="space-y-2 text-baby-pink-700 text-sm">
                  <li>+212 6 00 00 00 00</li>
                  <li>ikramcoaching1@gmail.com</li>
                  <li>Maroc</li>
                  <li>Lun-Sam : 6h-21h</li>
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;