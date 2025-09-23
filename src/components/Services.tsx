
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dumbbell, Monitor, Target, Apple, Clock, Users, MapPin, Smartphone, LucideIcon } from 'lucide-react';
import { Service } from './types';

// Define interfaces for service and additional service
interface LocalService extends Service {
  icon: LucideIcon;
  popular: boolean;
}

interface AdditionalService {
  icon: LucideIcon;
  text: string;
}

const Services: React.FC = () => {
  const navigate = useNavigate();

  const services: LocalService[] = [
    {
      icon: Dumbbell,
      title: "Gold",
      description: "Entraînement personnalisé pour débutants avec un suivi régulier.",
      features: ["Programme d'entraînement de base", "Suivi mensuel", "Accès à l'app mobile", "Support par email"],
      price: "À partir de 49€/mois",
      popular: false
    },
    {
      icon: Monitor,
      title: "Platinum",
      description: "Programme avancé avec coaching en ligne et suivi rapproché.",
      features: ["Programme personnalisé", "Vidéos d'exercices", "Suivi WhatsApp", "Conseils nutritionnels"],
      price: "À partir de 99€/mois",
      popular: true
    },
    {
      icon: Target,
      title: "Diamond",
      description: "Expérience premium avec coaching intensif et suivi complet.",
      features: ["Plan sur mesure", "Coaching individuel", "Suivi quotidien", "Plan alimentaire détaillé"],
      price: "À partir de 199€/mois",
      popular: false
    },
    {
      icon: Apple,
      title: "Promo 3 Mois",
      description: "Offre spéciale : 3 mois de coaching personnalisé à prix réduit.",
      features: ["Programme complet 3 mois", "Suivi hebdomadaire", "Plan nutritionnel inclus", "Accès à l'app mobile"],
      price: "À partir de 249€/3 mois",
      popular: false
    }
  ];

  const additionalServices: AdditionalService[] = [
    { icon: Clock, text: "Disponible 7j/7" },
    { icon: Users, text: "Coaching en groupe" },
    { icon: MapPin, text: "Déplacement à domicile" },
    { icon: Smartphone, text: "App mobile dédiée" }
  ];

  // Function to handle navigation to detail pages
  const handleServiceClick = (service: LocalService) => {
    const routeMap: { [key: string]: string } = {
      "Gold": "/services/gold",
      "Platinum": "/services/platinum",
      "Diamond": "/services/diamond",
      "Promo 3 Mois": "/services/promo"
    };
    // Create a serializable service object without the icon and popular
    const serializableService: Service = {
      title: service.title,
      description: service.description,
      features: service.features,
      price: service.price
    };
    navigate(routeMap[service.title], { state: { service: serializableService } });
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-baby-pink-800 mb-6">
            Mes
            <span className="bg-gradient-to-r from-baby-pink-400 to-baby-pink-600 bg-clip-text text-transparent"> Plans</span>
          </h2>
          <p className="text-baby-pink-600 text-xl max-w-3xl mx-auto leading-relaxed">
            Des solutions adaptées à chaque profil, que vous soyez débutant ou confirmé, 
            en salle ou à la maison.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative group cursor-pointer ${
                service.popular ? 'lg:scale-105' : ''
              }`}
              onClick={() => handleServiceClick(service)}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-baby-pink-500 to-baby-pink-600 text-white text-sm font-bold px-4 py-1 rounded-full z-10">
                  Le plus populaire
                </div>
              )}

              <div className={`relative h-full bg-gradient-to-b from-baby-pink-100 to-baby-pink-200 rounded-2xl p-8 border-2 transition-all duration-300 ${
                service.popular 
                  ? 'border-baby-pink-500/50 shadow-2xl shadow-baby-pink-500/20' 
                  : 'border-baby-pink-300 hover:border-baby-pink-500/30 group-hover:shadow-xl group-hover:shadow-baby-pink-500/10'
              }`}>
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-baby-pink-300/20 to-baby-pink-400/20 rounded-2xl flex items-center justify-center border border-baby-pink-400/30">
                    <service.icon className="w-8 h-8 text-baby-pink-500" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-baby-pink-800">{service.title}</h3>
                  <p className="text-baby-pink-600 leading-relaxed">{service.description}</p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-baby-pink-700 text-sm flex items-center">
                        <div className="w-2 h-2 bg-baby-pink-500 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="pt-4 border-t border-baby-pink-300">
                    <p className="text-baby-pink-600 font-bold text-lg">{service.price}</p>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full mt-6 py-3 rounded-full font-semibold transition-all duration-200 ${
                    service.popular
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg hover:shadow-xl'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                  onClick={() => handleServiceClick(service)}
                >
                  En savoir plus
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

       
      </div>
    </section>
  );
};

export default Services;
