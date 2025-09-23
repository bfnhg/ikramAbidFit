import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, CheckCircle, Star, BookOpen, Users, Clock, Shield, X, ZoomIn, LucideIcon } from 'lucide-react';

// Types
interface EbookStat {
  icon: LucideIcon;
  number: string;
  label: string;
}

interface EbookPage {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  message: string;
}

interface EbookData {
  title: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  description: string;
  features: string[];
  stats: EbookStat[];
  ebookPages: EbookPage[];
}

const Ebook: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [showContactForm, setShowContactForm] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<EbookPage | null>(null);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    message: ''
  });
  const [whatsappSent, setWhatsappSent] = useState<boolean>(false);

  const ebookData: EbookData = {
    title: "Guide Complet de la Transformation Physique",
    subtitle: "Les secrets d'un coach professionnel pour transformer votre corps en 90 jours",
    price: 14.99,
    originalPrice: 29.99,
    description: "Un ebook complet de 67 pages avec mes meilleures stratégies, programmes d'entraînement, conseils nutritionnels et techniques de motivation pour atteindre vos objectifs.",
    features: [
      "Programmes d'entraînement détaillés (débutant à avancé)",
      "Guide nutritionnel complet avec recettes",
      "Techniques de motivation et psychologie du sport",
      "Plan de progression sur 90 jours",
      "Conseils pour éviter les blessures",
      "Stratégies pour maintenir les résultats"
    ],
    stats: [
      { icon: BookOpen, number: "67", label: "Pages" },
      { icon: Users, number: "500+", label: "Clients" },
      { icon: Star, number: "4.9/5", label: "Note" },
      { icon: Clock, number: "90", label: "Jours" }
    ],
    // Images des principales pages de l'ebook
    ebookPages: [
      {
        id: 1,
        title: "Introduction & Objectifs",
        description: "Définissez vos objectifs et comprenez votre point de départ",
        image: "/ebook/Ebook100.png", // Remplacez par vos vraies images
        category: "Introduction"
      },
      {
        id: 2,
        title: "Programme d'Entraînement",
        description: "Exercices détaillés avec illustrations et progressions",
        image: "/ebook/ebook.png",
        category: "Entraînement"
      },
      {
        id: 3,
        title: "Guide Nutritionnel",
        description: "Plans de repas et conseils nutritionnels personnalisés",
        image: "/ebook/eb.png",
        category: "Nutrition"
      },
      {
        id: 4,
        title: "Techniques de Motivation",
        description: "Psychologie du sport et maintien de la motivation",
        image: "/ebook/ebbook.png",
        category: "Mental"
      },
      {
        id: 5,
        title: "Suivi de Progression",
        description: "Outils et méthodes pour mesurer vos progrès",
        image: "/ebook/ebbbook.png",
        category: "Suivi"
      },
      {
        id: 6,
        title: "Récupération & Bien-être",
        description: "Techniques de récupération et prévention des blessures",
        image: "/ebook/eebook.png",
        category: "Récupération"
      }
    ]
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitForm = async (): Promise<void> => {
    setIsProcessing(true);
    
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      alert('Veuillez remplir tous les champs obligatoires');
      setIsProcessing(false);
      return;
    }

    const whatsappMessage = `🎯 *NOUVELLE DEMANDE D'ACHAT EBOOK*

👤 *Informations Client:*
• Nom: ${formData.firstName} ${formData.lastName}
• Email: ${formData.email}
• Téléphone: ${formData.phone}
• Ville: ${formData.city || 'Non renseignée'}

📚 *Produit demandé:*
• Ebook: ${ebookData.title}
• Prix: ${ebookData.price}€

💬 *Message:*
${formData.message || 'Aucun message'}

---
✅ *Prochaines étapes:*
1. Valider les informations
2. Confirmer le paiement par virement
3. Envoyer l'ebook par email

Merci pour votre confiance ! 💪`;

    const whatsappNumber = "212708168190";
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    setTimeout(() => {
      setIsProcessing(false);
      setWhatsappSent(true);
      setShowContactForm(false);
    }, 1000);
  };

  const handleImageClick = (page: EbookPage): void => {
    setSelectedImage(page);
  };

  const handleCloseModal = (): void => {
    setSelectedImage(null);
  };

  const handleCloseContactForm = (): void => {
    setShowContactForm(false);
  };

  const handleOpenContactForm = (): void => {
    setShowContactForm(true);
  };

  return (
    <section id="ebook" className="py-20 bg-gradient-to-br from-pink-50 via-white to-pink-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-pink-800 mb-6">
            Mon
            <span className="bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent"> Ebook</span>
          </h2>
          <p className="text-pink-600/90 text-xl max-w-3xl mx-auto leading-relaxed">
            Découvrez tous mes secrets de coaching dans un guide complet et pratique
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Ebook Preview avec Galerie */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Cover principal */}
            <div className="bg-gradient-to-br from-pink-200/30 to-pink-300/30 rounded-3xl p-8 border border-pink-400/20 shadow-2xl backdrop-blur-sm">
              <div className="bg-gradient-to-br from-pink-300/20 to-pink-400/20 rounded-2xl p-8 mb-6 text-center relative overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
                  style={{
                    backgroundImage: "url('/img/iki.jpeg')",
                    filter: 'brightness(0.8) contrast(1.2)'
                  }}
                />
                <div className="relative z-10">
                  <BookOpen className="w-20 h-20 text-pink-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-pink-800 mb-2">{ebookData.title}</h3>
                  <p className="text-pink-600/80 text-sm">{ebookData.subtitle}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {ebookData.stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center p-4 bg-white/50 rounded-xl border border-pink-300/50"
                    >
                      <IconComponent className="w-6 h-6 text-pink-500 mx-auto mb-2" />
                      <div className="text-xl font-bold text-pink-800">{stat.number}</div>
                      <div className="text-pink-600 text-sm">{stat.label}</div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Galerie des Pages Principales */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-pink-200/30 to-pink-300/30 rounded-3xl p-8 border border-pink-400/20 shadow-2xl backdrop-blur-sm"
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-pink-800 mb-3">
                  Aperçu des Principales Pages
                </h3>
                <p className="text-pink-600/80">
                  Découvrez le contenu détaillé de chaque chapitre de mon ebook
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {ebookData.ebookPages.map((page, index) => (
                  <motion.div
                    key={page.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ 
                      scale: 1.05,
                      rotateY: 5,
                      z: 50
                    }}
                    className="relative group cursor-pointer"
                    onClick={() => handleImageClick(page)}
                  >
                    <div className="relative overflow-hidden rounded-xl border-2 border-pink-400/30 shadow-lg group-hover:shadow-2xl transition-all duration-300">
                      <img
                        src={page.image}
                        alt={page.title}
                        className="w-full h-24 sm:h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Overlay avec info */}
                      <div className="absolute inset-0 bg-gradient-to-t from-pink-800/80 via-pink-600/40 to-transparent" />
                      
                      {/* Hover effect */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute inset-0 bg-pink-400/20 flex items-center justify-center"
                      >
                        <div className="bg-white/90 rounded-full p-2">
                          <ZoomIn className="w-4 h-4 text-pink-600" />
                        </div>
                      </motion.div>
                      
                      {/* Category badge */}
                      {/* <div className="absolute top-2 left-2">
                        <span className="bg-pink-500/90 text-white text-xs px-2 py-1 rounded-full font-semibold">
                          {page.category}
                        </span>
                      </div> */}
                      
                      {/* Title */}
                      <div className="absolute bottom-2 left-2 right-2">
                        <h4 className="text-white text-xs sm:text-sm font-bold leading-tight">
                          {page.title}
                        </h4>
                      </div>
                      
                      {/* Page number */}
                      {/* <div className="absolute top-2 right-2">
                        <span className="bg-white/90 text-pink-600 text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
                          {page.id}
                        </span>
                      </div> */}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <p className="text-pink-600/70 text-sm italic">
                  Cliquez sur une image pour voir les détails de chaque chapitre
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Purchase Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-br from-pink-200/30 to-pink-300/30 rounded-3xl p-8 border border-pink-400/20 shadow-2xl backdrop-blur-sm">
              {/* Author Section */}
              <div className="flex items-center space-x-4 mb-6">
                <img
                  src="/img/iki.jpeg"
                  alt="Ikram Abid - Auteur"
                  className="w-16 h-16 rounded-full object-cover border-2 border-pink-400/30"
                />
                <div>
                  <h3 className="text-2xl font-bold text-pink-800">{ebookData.title}</h3>
                  <p className="text-pink-500 font-semibold">Par Ikram Abid</p>
                  <p className="text-pink-600/80 text-sm">Coach Sportif Certifié</p>
                </div>
              </div>
              <p className="text-pink-600/90 mb-6 leading-relaxed">{ebookData.description}</p>

              {/* Features */}
              <div className="space-y-3 mb-8">
                {ebookData.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="w-5 h-5 text-pink-500 flex-shrink-0" />
                    <span className="text-pink-600/90">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <span className="text-3xl font-bold text-pink-800">{ebookData.price}€</span>
                  <span className="text-xl text-pink-500/70 line-through">{ebookData.originalPrice}€</span>
                  <span className="bg-pink-400/20 text-pink-500 px-3 py-1 rounded-full text-sm font-semibold">
                    -50% OFF
                  </span>
                </div>
                <p className="text-pink-600/80 text-sm">Prix spécial lancement - Offre limitée</p>
              </div>

              {/* Purchase Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenContactForm}
                className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-200 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Commander via WhatsApp</span>
              </motion.button>

              {/* Security Badge */}
              <div className="flex items-center justify-center space-x-2 mt-6 text-pink-600/80 text-sm">
                <Shield className="w-4 h-4" />
                <span>Paiement sécurisé • Garantie satisfait ou remboursé</span>
              </div>
            </div>

            {/* Success Message */}
            {whatsappSent && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-pink-100 border border-pink-300 rounded-2xl p-6 text-center"
              >
                <MessageCircle className="w-12 h-12 text-pink-500 mx-auto mb-4" />
                <h4 className="text-pink-800 font-bold text-lg mb-2">Message envoyé !</h4>
                <p className="text-pink-600/90 mb-4">
                  Vos informations ont été envoyées sur WhatsApp. Je vais vous contacter pour valider votre commande et vous envoyer l'ebook.
                </p>
                <div className="text-pink-600/80 text-sm space-y-1">
                  <p>📱 WhatsApp ouvert avec votre demande</p>
                  <p>✅ Validation des informations en cours</p>
                  <p>💳 Paiement par virement après validation</p>
                  <p>📧 Envoi de l'ebook par email après paiement</p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Modal pour Contact Form */}
        <AnimatePresence>
          {showContactForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-pink-800/50 flex items-center justify-center z-50 p-4"
              onClick={handleCloseContactForm}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl p-8 max-w-lg w-full border border-pink-300 max-h-[90vh] overflow-y-auto"
                onClick={(e: React.MouseEvent) => e.stopPropagation()}
              >
                <h3 className="text-2xl font-bold text-pink-800 mb-6 text-center">Informations de commande</h3>
                <p className="text-pink-600/80 text-sm mb-6 text-center">
                  Remplissez vos informations pour recevoir l'ebook par email après validation
                </p>
                
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-pink-600 text-sm mb-2">Prénom *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full bg-pink-50 border border-pink-300 rounded-xl px-4 py-3 text-pink-800 focus:border-pink-500 focus:outline-none"
                        placeholder="Votre prénom"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-pink-600 text-sm mb-2">Nom *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full bg-pink-50 border border-pink-300 rounded-xl px-4 py-3 text-pink-800 focus:border-pink-500 focus:outline-none"
                        placeholder="Votre nom"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-pink-600 text-sm mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-pink-50 border border-pink-300 rounded-xl px-4 py-3 text-pink-800 focus:border-pink-500 focus:outline-none"
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-pink-600 text-sm mb-2">Téléphone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-pink-50 border border-pink-300 rounded-xl px-4 py-3 text-pink-800 focus:border-pink-500 focus:outline-none"
                      placeholder="06 12 34 56 78"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-pink-600 text-sm mb-2">Ville</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-pink-50 border border-pink-300 rounded-xl px-4 py-3 text-pink-800 focus:border-pink-500 focus:outline-none"
                      placeholder="Votre ville"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-pink-600 text-sm mb-2">Message (optionnel)</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full bg-pink-50 border border-pink-300 rounded-xl px-4 py-3 text-pink-800 focus:border-pink-500 focus:outline-none resize-none"
                      placeholder="Vos questions ou commentaires..."
                    />
                  </div>
                </div>

                <div className="text-center mb-6 p-4 bg-pink-50 rounded-xl border border-pink-300">
                  <div className="text-2xl font-bold text-pink-800 mb-2">{ebookData.price}€</div>
                  <div className="text-pink-600/80 text-sm">Guide Complet de la Transformation Physique</div>
                  <div className="text-pink-500 text-xs mt-2">Paiement par virement après validation</div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmitForm}
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 disabled:opacity-50 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-200 flex items-center justify-center space-x-3"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-5 h-5" />
                      <span>Envoyer sur WhatsApp</span>
                    </>
                  )}
                </motion.button>

                <button
                  onClick={handleCloseContactForm}
                  className="w-full mt-4 text-pink-600 hover:text-pink-800 transition-colors"
                >
                  Annuler
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal pour Image Agrandie */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
              onClick={handleCloseModal}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white rounded-2xl p-6 max-w-6xl w-full max-h-[95vh] overflow-y-auto"
                onClick={(e: React.MouseEvent) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-bold text-pink-800">{selectedImage.title}</h3>
                  <button
                    onClick={handleCloseModal}
                    className="p-2 hover:bg-pink-100 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6 text-pink-600" />
                  </button>
                </div>
                
                <div className="mb-4">
                  <span className="bg-pink-500/90 text-white text-sm px-3 py-1 rounded-full font-semibold">
                    {selectedImage.category}
                  </span>
                </div>
                
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-[600px] object-contain rounded-xl mb-4 max-w-full"
                />
                
                <p className="text-pink-600/90 leading-relaxed">{selectedImage.description}</p>
                
                <div className="mt-6 p-4 bg-pink-50 rounded-xl">
                  <p className="text-pink-800 font-semibold text-sm">
                    💡 Cette page fait partie du chapitre "{selectedImage.category}" de votre ebook complet
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Ebook;