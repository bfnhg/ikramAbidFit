import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dumbbell, Monitor, Target, Apple, Clock, Users, MapPin, Smartphone, LucideIcon } from 'lucide-react';
import { Service } from './types';

// Define interfaces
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

  const handleServiceClick = (service: LocalService) => {
    const routeMap: { [key: string]: string } = {
      "Gold": "/services/gold",
      "Platinum": "/services/platinum",
      "Diamond": "/services/diamond",
      "Promo 3 Mois": "/services/promo"
    };
    const serializableService: Service = {
      title: service.title,
      description: service.description,
      features: service.features,
      price: service.price
    };
    navigate(routeMap[service.title], { state: { service: serializableService } });
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-r from-pink-500 to-pink-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Mes{" "}
            <span className="bg-gradient-to-r from-white to-pink-100 bg-clip-text text-transparent">
              Plans
            </span>
          </h2>
          <p className="text-white/90 text-xl max-w-3xl mx-auto leading-relaxed">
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
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-pink-500 to-pink-600 text-white text-sm font-bold px-4 py-1 rounded-full z-10">
                  Le plus populaire
                </div>
              )}

              {/* Card */}
              <div className={`relative h-full bg-white rounded-2xl p-8 border-2 transition-all duration-300 ${
                service.popular 
                  ? 'border-pink-500/60 shadow-2xl shadow-pink-500/20' 
                  : 'border-gray-200 hover:border-pink-400/40 group-hover:shadow-xl group-hover:shadow-pink-500/10'
              }`}>
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center border border-pink-200">
                    <service.icon className="w-8 h-8 text-pink-600" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-pink-600">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-gray-600 text-sm flex items-center">
                        <div className="w-2 h-2 bg-pink-500 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-pink-600 font-bold text-lg">{service.price}</p>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-6 py-3 rounded-full font-bold transition-all duration-200 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white shadow-md"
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
