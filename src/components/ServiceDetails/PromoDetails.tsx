
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Apple } from 'lucide-react';
import { Service } from '../types';

const PromoDetails: React.FC = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const service = state?.service as Service | undefined;

  if (!service || service.title !== "Promo 3 Mois") {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-baby-pink-600 text-xl">Service non trouvé.</p>
          <button
            onClick={() => navigate('/services')}
            className="mt-4 bg-gray-700 text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-600"
          >
            Retour aux services
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => navigate('/services')}
          className="mb-8 flex items-center text-baby-pink-600 hover:text-baby-pink-800"
        >
          <ArrowLeft className="w-6 h-6 mr-2" />
          Retour aux services
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-baby-pink-800 mb-4">
            {service.title}
          </h2>
          <p className="text-baby-pink-600 text-xl max-w-3xl mx-auto leading-relaxed">
            {service.description}
          </p>
        </motion.div>

        {/* Service Details */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gradient-to-b from-baby-pink-100 to-baby-pink-200 rounded-2xl p-8 border-2 border-baby-pink-300 max-w-2xl mx-auto"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-baby-pink-300/20 to-baby-pink-400/20 rounded-2xl flex items-center justify-center border border-baby-pink-400/30">
              <Apple className="w-8 h-8 text-baby-pink-500" />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-baby-pink-800 text-center">Détails du service</h3>
            <ul className="space-y-3">
              {service.features.map((feature: string, index: number) => (
                <li key={index} className="text-baby-pink-700 text-base flex items-center">
                  <div className="w-2 h-2 bg-baby-pink-500 rounded-full mr-3" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-baby-pink-300 text-center">
              <p className="text-baby-pink-600 font-bold text-lg">{service.price}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 rounded-full font-semibold bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
            >
              S'inscrire maintenant
            </motion.button>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <h3 className="text-3xl font-bold text-white mb-4">Prêt à commencer ?</h3>
          <p className="text-gray-400 text-lg mb-8">Contactez-moi pour plus d'informations ou une consultation gratuite.</p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-200"
          >
            Consultation Gratuite
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoDetails;
