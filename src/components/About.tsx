import React from 'react';
import { motion } from 'framer-motion';
import { Award, Target, Heart, Zap } from 'lucide-react';

const About = () => {
  const ikramImage = '/img/IK.png';
  const philosophies = [
    {
      icon: Target,
      title: "Objectifs Personnalisés",
      description: "Chaque programme est unique et adapté à vos besoins spécifiques."
    },
    {
      icon: Heart,
      title: "Bien-être Global",
      description: "Un corps sain dans un esprit sain, c'est ma philosophie de coaching."
    },
    {
      icon: Zap,
      title: "Résultats Durables",
      description: "Des transformations qui s'inscrivent dans la durée, pas juste temporaires."
    }
  ];

  return (
    <section id="about" className="py-20 bg-baby-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative z-10 aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-baby-pink-300/20 to-baby-pink-400/20 p-1">
                <img
                  src={ikramImage}
                  alt="Coach Ikram Abid"
                  className="w-full h-full object-cover rounded-3xl"
                />
              </div>
              
              {/* Decorative Elements */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-6 -left-6 w-20 h-20 border-2 border-baby-pink-400/30 rounded-full"
              />
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 w-16 h-16 bg-gradient-to-r from-baby-pink-400/20 to-baby-pink-500/20 rounded-lg rotate-45"
              />
            </div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-baby-pink-400/20 shadow-lg"
            >
              <div className="flex items-center space-x-4">
                <Award className="w-8 h-8 text-baby-pink-500" />
                <div>
                  <p className="text-baby-pink-800 font-bold text-lg">5 Ans</p>
                  <p className="text-baby-pink-600 text-sm">d'expérience</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-bold text-baby-pink-800 mb-6"
              >
                À Propos de
                <span className="block bg-gradient-to-r from-baby-pink-400 to-baby-pink-600 bg-clip-text text-transparent">
Ikram Abid                </span>
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-baby-pink-700 text-lg leading-relaxed"
              >
             Salut tout le monde, moi c’est Ikram !
Étudiante en 2e année Master en Ingénierie du Web, et coach en nutrition & sport.
je suis là pour vous accompagner et vous aider à atteindre vos objectifs : perte de poids, prise de masse, ou simplement adopter un mode de vie plus sain.

Tu te sens perdue avec toutes les infos contradictoires qu’on voit sur les réseaux ?
Tu veux atteindre le corps de tes rêves, te sentir bien dans ta peau, mais tu ne sais pas par où commencer ?

➡️ Tu es au bon endroit.

Ici, je te propose un programme alimentaire et sportif adapté à ton mode de vie,
des conseils clairs, simples et personnalisés…
Mais pas que : je t’aide aussi à changer ta mentalité, à rester disciplinée, et à faire de ce mode de vie une habitude durable.

Il n’est jamais trop tard, il suffit juste de passer à l’action et de commencer maintenant. 
              </motion.p>
            </div>

            {/* Experience Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold text-baby-pink-800 mb-6">Ma Philosophie</h3>
              
              {philosophies.map((philosophy, index) => (
                <motion.div
                  key={philosophy.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-start space-x-4 p-4 rounded-xl bg-white/50 border border-baby-pink-200/50 hover:border-baby-pink-400/30 transition-all duration-200 shadow-sm"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-baby-pink-300/20 to-baby-pink-400/20 rounded-full flex items-center justify-center border border-baby-pink-400/30">
                      <philosophy.icon className="w-6 h-6 text-baby-pink-500" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-baby-pink-800 font-semibold text-lg mb-2">{philosophy.title}</h4>
                    <p className="text-baby-pink-600">{philosophy.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-baby-pink-200/10 to-baby-pink-300/10 rounded-2xl p-6 border border-baby-pink-400/20"
            >
              <h4 className="text-baby-pink-800 font-bold text-lg mb-4">Certifications & Diplômes</h4>
              <ul className="space-y-2">
                <li className="text-baby-pink-700 flex items-center">
                  <Award className="w-4 h-4 text-baby-pink-500 mr-2" />
                  BPJEPS Activités de la Forme - Force
                </li>
                <li className="text-baby-pink-700 flex items-center">
                  <Award className="w-4 h-4 text-baby-pink-500 mr-2" />
                  Certificat Nutrition Sportive
                </li>
                <li className="text-baby-pink-700 flex items-center">
                  <Award className="w-4 h-4 text-baby-pink-500 mr-2" />
                  Formation TRX & Functional Training
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;