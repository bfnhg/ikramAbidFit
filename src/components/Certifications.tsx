import React from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, Star, CheckCircle, Calendar, Users } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      icon: Award,
      title: "BPJEPS Activités de la Forme",
      issuer: "Ministère des Sports - France",
      date: "2019",
      description: "Diplôme d'État autorisant l'encadrement professionnel des activités de fitness et de musculation",
      specialization: "Option Force",
      verified: true
    },
    {
      icon: Shield,
      title: "Certificat Nutrition Sportive",
      issuer: "ISSN - International Society of Sports Nutrition",
      date: "2020",
      description: "Formation spécialisée en nutrition appliquée aux sportifs et à l'optimisation des performances",
      specialization: "Nutrition Performance",
      verified: true
    },
    {
      icon: Star,
      title: "TRX Suspension Training",
      issuer: "TRX Training",
      date: "2021",
      description: "Certification officielle pour l'enseignement de l'entraînement en suspension TRX",
      specialization: "Functional Training",
      verified: true
    },
    {
      icon: CheckCircle,
      title: "Functional Movement Screen",
      issuer: "FMS Institute",
      date: "2022",
      description: "Système d'évaluation et de correction des mouvements fonctionnels pour prévenir les blessures",
      specialization: "Prévention & Correction",
      verified: true
    },
    {
      icon: Users,
      title: "Coaching Mental Sportif",
      issuer: "Académie Européenne de Coaching",
      date: "2023",
      description: "Formation en psychologie du sport et techniques de motivation pour optimiser les performances mentales",
      specialization: "Performance Mentale",
      verified: true
    },
    {
      icon: Calendar,
      title: "Formation Continue",
      issuer: "Diverses Institutions",
      date: "En cours",
      description: "Formation continue obligatoire pour maintenir les certifications et se tenir à jour des dernières innovations",
      specialization: "Mise à jour permanente",
      verified: true
    }
  ];

  const stats = [
    { number: "5", label: "Certifications majeures", icon: Award },
    { number: "200h", label: "Formation annuelle", icon: Calendar },
    { number: "100%", label: "Certifications à jour", icon: CheckCircle },
    { number: "5★", label: "Note qualité", icon: Star }
  ];

  return (
    <section id="certifications" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Mes
            <span className="bg-gradient-to-r from-green-400 to-orange-500 bg-clip-text text-transparent"> Certifications</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Des qualifications officielles et une formation continue pour vous garantir 
            un accompagnement professionnel et sécurisé
          </p>
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500/20 to-orange-500/20 border border-green-500/30 rounded-full">
            <Shield className="w-5 h-5 text-green-400 mr-2" />
            <span className="text-green-400 font-semibold">Coach Certifié & Assuré</span>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700/50 hover:border-green-500/30 transition-all duration-200"
            >
              <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-green-500/20 to-orange-500/20 rounded-full flex items-center justify-center border border-green-500/30">
                <stat.icon className="w-6 h-6 text-green-400" />
              </div>
              <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-orange-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <p className="text-gray-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className="h-full bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700/50 hover:border-green-500/30 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-green-500/10">
                {/* Verified Badge */}
                {cert.verified && (
                  <div className="absolute -top-2 -right-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center border-2 border-gray-900 shadow-lg">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                  </div>
                )}

                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center border border-green-500/30 group-hover:scale-110 transition-transform duration-200">
                    <cert.icon className="w-8 h-8 text-green-400" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                      {cert.title}
                    </h3>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-green-400 font-semibold">{cert.issuer}</span>
                      <span className="text-gray-400">{cert.date}</span>
                    </div>
                  </div>

                  <p className="text-gray-400 leading-relaxed text-sm">
                    {cert.description}
                  </p>

                  {/* Specialization */}
                  <div className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-green-500/10 to-orange-500/10 border border-green-500/20 rounded-full">
                    <span className="text-green-400 text-xs font-medium">{cert.specialization}</span>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-8 border border-green-500/20 text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-green-500 to-orange-500 rounded-full flex items-center justify-center"
          >
            <Shield className="w-8 h-8 text-white" />
          </motion.div>
          
          <h3 className="text-3xl font-bold text-white mb-4">Garantie Qualité & Sécurité</h3>
          <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto leading-relaxed">
            Mes certifications sont régulièrement renouvelées et je suis couvert par une assurance 
            responsabilité civile professionnelle pour votre sécurité et votre tranquillité d'esprit.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center space-x-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Assurance RC Pro</span>
            </div>
            <div className="flex items-center space-x-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Formations à jour</span>
            </div>
            <div className="flex items-center space-x-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Diplômes vérifiés</span>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-12"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Un coaching professionnel et sécurisé</h3>
          <p className="text-gray-400 mb-8">Faites confiance à un coach qualifié et expérimenté</p>
          
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-200"
          >
            Voir mes qualifications complètes
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;