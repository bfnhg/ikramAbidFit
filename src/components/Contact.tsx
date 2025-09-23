import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  Send, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Calendar,
  CheckCircle,
  Instagram,
  Facebook,
  Youtube
} from 'lucide-react';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Téléphone",
      value: "+212 70 81 68 19",
      action: "Appeler maintenant"
    },
    {
      icon: Mail,
      title: "Email",
      value: "contact@ikramabid.coach",
      action: "Envoyer un email"
    },
    {
      icon: MapPin,
      title: "Localisation",
      value: "Casablanca & Proche Banlieue",
      action: "Voir les zones"
    },
    {
      icon: Clock,
      title: "Horaires",
      value: "Lun-Sam : 6h-21h",
      action: "Réserver un créneau"
    }
  ];

  const socialLinks = [
    { icon: Instagram, name: "Instagram", url: "#", followers: "12.5K" },
    { icon: Facebook, name: "Facebook", url: "#", followers: "8.2K" },
    { icon: Youtube, name: "YouTube", url: "#", followers: "5.8K" }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-baby-pink-50 via-white to-baby-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-baby-pink-800 mb-6">
            Commençons Votre
            <span className="bg-gradient-to-r from-baby-pink-400 to-baby-pink-600 bg-clip-text text-transparent"> Transformation</span>
          </h2>
          <p className="text-baby-pink-600/90 text-xl max-w-3xl mx-auto leading-relaxed">
            Prêt à atteindre vos objectifs ? Contactez-moi pour une consultation gratuite 
            et démarrer votre parcours vers la forme de votre vie.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-baby-pink-800 mb-4">Réservez votre consultation gratuite</h3>
              <p className="text-baby-pink-600/90 mb-8">
                Remplissez ce formulaire et je vous recontacte dans les 24h pour discuter de vos objectifs.
              </p>
            </div>

            {/* Success Message */}
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-baby-pink-100 border border-baby-pink-300 rounded-2xl p-6 flex items-center space-x-4"
              >
                <CheckCircle className="w-6 h-6 text-baby-pink-500 flex-shrink-0" />
                <div>
                  <h4 className="text-baby-pink-800 font-semibold">Message envoyé avec succès !</h4>
                  <p className="text-baby-pink-600/90 text-sm">Je vous recontacte dans les plus brefs délais.</p>
                </div>
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-baby-pink-800 font-medium mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    {...register('firstName', { required: 'Le prénom est requis' })}
                    className="w-full px-4 py-3 bg-baby-pink-50 border border-baby-pink-300 rounded-xl text-baby-pink-800 placeholder-baby-pink-600/80 focus:outline-none focus:border-baby-pink-500 focus:ring-2 focus:ring-baby-pink-500/20 transition-all duration-200"
                    placeholder="Votre prénom"
                  />
                  {errors.firstName && (
                    <p className="text-baby-pink-600 text-sm mt-1">{errors.firstName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-baby-pink-800 font-medium mb-2">
                    Nom *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    {...register('lastName', { required: 'Le nom est requis' })}
                    className="w-full px-4 py-3 bg-baby-pink-50 border border-baby-pink-300 rounded-xl text-baby-pink-800 placeholder-baby-pink-600/80 focus:outline-none focus:border-baby-pink-500 focus:ring-2 focus:ring-baby-pink-500/20 transition-all duration-200"
                    placeholder="Votre nom"
                  />
                  {errors.lastName && (
                    <p className="text-baby-pink-600 text-sm mt-1">{errors.lastName.message}</p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-baby-pink-800 font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register('email', { 
                      required: 'L\'email est requis',
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Format email invalide'
                      }
                    })}
                    className="w-full px-4 py-3 bg-baby-pink-50 border border-baby-pink-300 rounded-xl text-baby-pink-800 placeholder-baby-pink-600/80 focus:outline-none focus:border-baby-pink-500 focus:ring-2 focus:ring-baby-pink-500/20 transition-all duration-200"
                    placeholder="votre@email.com"
                  />
                  {errors.email && (
                    <p className="text-baby-pink-600 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-baby-pink-800 font-medium mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    {...register('phone')}
                    className="w-full px-4 py-3 bg-baby-pink-50 border border-baby-pink-300 rounded-xl text-baby-pink-800 placeholder-baby-pink-600/80 focus:outline-none focus:border-baby-pink-500 focus:ring-2 focus:ring-baby-pink-500/20 transition-all duration-200"
                    placeholder="06 12 34 56 78"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="goal" className="block text-baby-pink-800 font-medium mb-2">
                  Objectif principal *
                </label>
                <select
                  id="goal"
                  {...register('goal', { required: 'Veuillez sélectionner un objectif' })}
                  className="w-full px-4 py-3 bg-baby-pink-50 border border-baby-pink-300 rounded-xl text-baby-pink-800 focus:outline-none focus:border-baby-pink-500 focus:ring-2 focus:ring-baby-pink-500/20 transition-all duration-200"
                >
                  <option value="">Sélectionnez votre objectif</option>
                  <option value="weight-loss">Perte de poids</option>
                  <option value="muscle-gain">Prise de masse musculaire</option>
                  <option value="fitness">Remise en forme générale</option>
                  <option value="performance">Amélioration des performances</option>
                  <option value="rehabilitation">Rééducation/Récupération</option>
                  <option value="other">Autre</option>
                </select>
                {errors.goal && (
                  <p className="text-baby-pink-600 text-sm mt-1">{errors.goal.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-baby-pink-800 font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  {...register('message')}
                  className="w-full px-4 py-3 bg-baby-pink-50 border border-baby-pink-300 rounded-xl text-baby-pink-800 placeholder-baby-pink-600/80 focus:outline-none focus:border-baby-pink-500 focus:ring-2 focus:ring-baby-pink-500/20 transition-all duration-200 resize-none"
                  placeholder="Parlez-moi de votre situation actuelle, vos objectifs, vos contraintes..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-baby-pink-500 to-baby-pink-600 text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Envoyer ma demande</span>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Quick Contact */}
            <div className="bg-gradient-to-br from-baby-pink-200/30 to-baby-pink-300/30 rounded-3xl p-8 border border-baby-pink-400/20 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-baby-pink-800 mb-6">Contactez-moi directement</h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="flex items-start space-x-4 p-4 bg-white/50 rounded-xl hover:bg-baby-pink-100/50 transition-all duration-200 cursor-pointer border border-baby-pink-300/30"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-baby-pink-400/20 to-baby-pink-500/20 rounded-full flex items-center justify-center border border-baby-pink-400/30 flex-shrink-0">
                      <info.icon className="w-6 h-6 text-baby-pink-500" />
                    </div>
                    <div>
                      <h4 className="text-baby-pink-800 font-semibold">{info.title}</h4>
                      <p className="text-baby-pink-600/90 mb-1">{info.value}</p>
                      <p className="text-baby-pink-500 text-sm font-medium">{info.action}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Booking CTA */}
            <div className="bg-gradient-to-r from-baby-pink-400/20 to-baby-pink-500/20 rounded-3xl p-8 border border-baby-pink-400/30 text-center">
              <Calendar className="w-16 h-16 text-baby-pink-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-baby-pink-800 mb-4">Réservation Express</h3>
              <p className="text-baby-pink-600/90 mb-6">
                Besoin d'une réponse rapide ? Appelez-moi directement !
              </p>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-gradient-to-r from-baby-pink-500 to-baby-pink-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Appeler maintenant</span>
              </motion.button>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-xl font-bold text-baby-pink-800 mb-6">Suivez-moi sur les réseaux</h3>
              <div className="grid grid-cols-3 gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="bg-white/50 rounded-2xl p-4 text-center border border-baby-pink-300/50 hover:border-baby-pink-400/50 transition-all duration-200"
                  >
                    <div className="w-10 h-10 mx-auto mb-2 bg-gradient-to-r from-baby-pink-400/20 to-baby-pink-500/20 rounded-full flex items-center justify-center border border-baby-pink-400/30">
                      <social.icon className="w-5 h-5 text-baby-pink-500" />
                    </div>
                    <p className="text-baby-pink-800 font-medium text-sm">{social.name}</p>
                    <p className="text-baby-pink-600/80 text-xs">{social.followers}</p>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;