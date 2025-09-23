import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, CheckCircle, Star, Sparkles, Target, Clock, Gift, MessageCircle, X, Monitor,Dumbbell } from 'lucide-react';
import { Service } from '../types';

const PlatinumDetails: React.FC = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const service = state?.service as Service | undefined;
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    age: '',
    poids: '',
    taille: '',
    objectif: '',
    preferences: '',
    telephone: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    const message = `🌟 NOUVELLE COMMANDE - Programme Nutrition & Entraînement Platinum 🌟

👤 Informations personnelles:
• Nom: ${formData.nom}
• Prénom: ${formData.prenom}
• Âge: ${formData.age} ans
• Poids: ${formData.poids} kg
• Taille: ${formData.taille} cm
• Téléphone: ${formData.telephone}

🎯 Objectif: ${formData.objectif}

🍽️ Préférences alimentaires: ${formData.preferences}

💳 Programme choisi: Nutrition & Entraînement Personnalisé Platinum - 996 DH (1 mois)

Merci de confirmer la réception de cette commande ! 😊`;

    const whatsappUrl = `https://wa.me/+212600000000?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setShowForm(false); // Close modal after submit
  };

  const features = [
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "Suivi hebdomadaire personnalisé",
      description: "Contact 1 fois par semaine pour analyser tes progrès, répondre à tes questions, et ajuster ton plan."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Plan alimentaire sur mesure",
      description: "Adapté à ton objectif, ton rythme de vie, et tes préférences."
    },
    {
      icon: <Dumbbell className="w-6 h-6" />,
      title: "Programme d’entraînement personnalisé",
      description: "Pour la salle ou la maison, selon ton niveau et ton emploi du temps."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Programme cardio intelligent & efficace",
      description: "Adapté à ton niveau et ton objectif."
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Vidéos de mobilité matinale",
      description: "Pour réveiller le corps, réduire les raideurs, et bien démarrer la journée."
    },
    {
      icon: <Gift className="w-6 h-6" />,
      title: "Guide des suppléments",
      description: "Ce qui peut t’aider (et ce qui ne sert à rien), selon ton profil."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Conseils pratiques et astuces",
      description: "Pour rester motivée, gérer tes repas et tes séances, et transformer tes résultats."
    }
  ];

  const benefits = [
    "Tu veux retrouver forme, énergie et discipline, avec un accompagnement personnalisé",
    "Tu souhaites un programme complet et suivi, pour des résultats rapides et durables",
    "Tu aimes être guidée et soutenue tout au long du mois"
  ];

  if (!service || service.title !== "Platinum") {
    return (
      <section className="min-h-screen bg-gradient-to-br from-baby-pink-50 via-white to-baby-pink-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-baby-pink-600 text-xl">Service non trouvé.</p>
          <button
            onClick={() => navigate('/services')}
            className="mt-4 bg-gray-700 text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-600 transition-colors"
          >
            Retour aux services
          </button>
        </div>
      </section>
    );
  }

  const closeModal = () => setShowForm(false);

  return (
    <>
      <section id="platinum-details" className="min-h-screen bg-gradient-to-br from-baby-pink-50 via-white to-baby-pink-100 py-16">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => navigate('/services')}
            className="mb-8 flex items-center text-baby-pink-600 hover:text-baby-pink-800 transition-colors"
          >
           
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center bg-gradient-to-r from-baby-pink-500 to-baby-pink-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
              <Star className="w-4 h-4 mr-2" />
              Programme Platinum avec Suivi
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-baby-pink-600 to-baby-pink-800 bg-clip-text text-transparent mb-6">
              Programme Nutrition & Entraînement avec Suivi
            </h1>
            <p className="text-xl text-baby-pink-600 font-medium max-w-3xl mx-auto leading-relaxed">
              Ce n’est pas juste un programme. C’est une vraie relance pour reprendre le contrôle, créer une discipline durable, et te reconnecter à ton corps.
            </p>
          </motion.div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="text-center lg:text-left">
                <h3 className="text-3xl font-bold text-baby-pink-800 mb-6">Ce que contient le programme</h3>
              </div>
              
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-baby-pink-500 to-baby-pink-600 rounded-xl flex items-center justify-center text-white">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-baby-pink-800 mb-2">{feature.title}</h4>
                      <p className="text-baby-pink-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-baby-pink-800 mb-6 text-center">
                  Pourquoi ce programme est fait pour toi
                </h3>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                      <p className="text-baby-pink-700">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-baby-pink-500 to-baby-pink-600 rounded-2xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-4">
                    <Clock className="w-8 h-8 mr-3" />
                    <span className="text-xl font-semibold">Détails du coaching</span>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="bg-white/20 rounded-xl p-4">
                      <p className="font-semibold mb-2">📱 Accès :</p>
                      <p className="text-sm">Après réception de la preuve de paiement, tu recevras les instructions sous 48h via WhatsApp</p>
                    </div>
                    <div className="bg-white/20 rounded-xl p-4">
                      <p className="font-semibold mb-2">💬 Support :</p>
                      <p className="text-sm">ikramcoaching1@gmail.com</p>
                    </div>
                    <div className="bg-white/20 rounded-xl p-4">
                      <p className="font-semibold mb-2">🕒 Durée :</p>
                      <p className="text-sm">1 mois</p>
                    </div>
                  </div>

                  <div className="text-4xl font-bold mb-2">996 DH</div>
                  <p className="text-baby-pink-100 mb-8">Programme complet avec suivi</p>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowForm(true)}
                    className="w-full bg-white text-baby-pink-600 py-4 px-8 rounded-xl font-bold text-lg hover:bg-baby-pink-50 transform transition-all duration-200 shadow-lg"
                  >
                    🛒 Acheter le programme maintenant
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modal Overlay */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-2xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-baby-pink-500 to-baby-pink-600 p-8 text-center text-white relative">
              <Gift className="w-12 h-12 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-2">Commande ton Programme</h2>
              <p className="text-baby-pink-100">Remplis ce formulaire pour recevoir ton plan personnalisé</p>
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-white hover:text-baby-pink-100 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-baby-pink-700 mb-2">Nom *</label>
                  <input
                    type="text"
                    name="nom"
                    required
                    value={formData.nom}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-baby-pink-200 rounded-xl focus:border-baby-pink-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-baby-pink-700 mb-2">Prénom *</label>
                  <input
                    type="text"
                    name="prenom"
                    required
                    value={formData.prenom}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-baby-pink-200 rounded-xl focus:border-baby-pink-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-baby-pink-700 mb-2">Âge *</label>
                  <input
                    type="number"
                    name="age"
                    required
                    value={formData.age}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-baby-pink-200 rounded-xl focus:border-baby-pink-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-baby-pink-700 mb-2">Poids (kg) *</label>
                  <input
                    type="number"
                    name="poids"
                    required
                    value={formData.poids}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-baby-pink-200 rounded-xl focus:border-baby-pink-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-baby-pink-700 mb-2">Taille (cm) *</label>
                  <input
                    type="number"
                    name="taille"
                    required
                    value={formData.taille}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-baby-pink-200 rounded-xl focus:border-baby-pink-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-baby-pink-700 mb-2">Numéro de téléphone *</label>
                <input
                  type="tel"
                  name="telephone"
                  required
                  value={formData.telephone}
                  onChange={handleInputChange}
                  placeholder="+212 6XX XX XX XX"
                  className="w-full px-4 py-3 border-2 border-baby-pink-200 rounded-xl focus:border-baby-pink-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-baby-pink-700 mb-2">Objectif principal *</label>
                <select
                  name="objectif"
                  required
                  value={formData.objectif}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-baby-pink-200 rounded-xl focus:border-baby-pink-500 focus:outline-none transition-colors"
                >
                  <option value="">Sélectionne ton objectif</option>
                  <option value="Perte de poids">Perte de poids</option>
                  <option value="Prise de masse">Prise de masse</option>
                  <option value="Maintien/Tonification">Maintien/Tonification</option>
                  <option value="Amélioration de l'énergie">Amélioration de l'énergie</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-baby-pink-700 mb-2">Préférences/Restrictions alimentaires</label>
                <textarea
                  name="preferences"
                  rows={3}
                  value={formData.preferences}
                  onChange={handleInputChange}
                  placeholder="Allergies, intolérances, aliments que tu n'aimes pas, régime spécial..."
                  className="w-full px-4 py-3 border-2 border-baby-pink-200 rounded-xl focus:border-baby-pink-500 focus:outline-none transition-colors"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-baby-pink-500 to-baby-pink-600 text-white py-4 px-8 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5 inline mr-2" />
                Envoyer ma commande sur WhatsApp
              </motion.button>

              <div className="text-center text-sm text-baby-pink-600 mt-4">
                <p className="font-semibold">📧 Support: ikramcoaching1@gmail.com</p>
                <p>Tu recevras ton programme sous 48h après confirmation du paiement</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default PlatinumDetails;