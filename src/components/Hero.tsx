import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, Users, Award } from 'lucide-react';

// Importer l'image d'Ikram depuis le dossier public
const ikramImage = '/img/ikramabid.png';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-baby-pink-50 via-white to-baby-pink-100 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-32 h-32 border-2 border-baby-pink-300/20 rounded-full"
        />
        <motion.div
          animate={{ 
            rotate: [360, 0],
            y: [-20, 20, -20],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-20 w-24 h-24 bg-gradient-to-r from-baby-pink-300/10 to-baby-pink-400/10 rounded-lg"
        />
        <motion.div
          animate={{ 
            x: [-10, 10, -10],
            rotate: [0, 180, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-10 w-16 h-16 border border-baby-pink-400/30 rotate-45"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            {/* Main Heading avec Note */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold text-baby-pink-800 leading-tight tracking-tight"
            >
              Transformez votre corps
              <span className="block bg-gradient-to-r from-baby-pink-400 via-baby-pink-500 to-baby-pink-600 bg-clip-text text-transparent">
                Libérez votre potentiel
              </span>
            </motion.h1>
            {/* <p className="text-sm md:text-base text-baby-pink-600/80 mt-2">Avec Ikram Abide 0,00001{'>'}0</p> */}

{/* <p className="text-sm md:text-base text-baby-pink-600/80 mt-2">Avec Ikram Abide</p> */}
            {/* Subtitle - Description de lui */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-baby-pink-700/90 mb-8 max-w-xl leading-relaxed"
            >
              Je suis Ikram Abid, coach sport & nutrition. J’aide les femmes à perdre du poids,
              gagner en confiance et adopter des habitudes durables, sans frustration. Un accompagnement
              clair, personnalisé, basé sur la science — pour des résultats qui restent.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex space-x-8 mb-8"
            >
              <div className="text-center">
                <div className="flex items-center">
                  <Users className="w-5 h-5 text-baby-pink-500 mr-2" />
                  <span className="text-2xl font-bold text-baby-pink-800">300+</span>
                </div>
                <p className="text-baby-pink-600 text-sm">Clients Satisfaits</p>
              </div>
              <div className="text-center">
                <div className="flex items-center">
                  <Award className="w-5 h-5 text-baby-pink-500 mr-2" />
                  <span className="text-2xl font-bold text-baby-pink-800">5</span>
                </div>
                <p className="text-baby-pink-600 text-sm">Ans d'Expertise</p>
              </div>
              <div className="text-center">
                <div className="flex items-center">
                  <Star className="w-5 h-5 text-baby-pink-500 mr-2" />
                  <span className="text-2xl font-bold text-baby-pink-800">4.95</span>
                </div>
                <p className="text-baby-pink-600 text-sm">Note Google</p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-gradient-to-r from-baby-pink-500 to-baby-pink-600 text-white px-5 py-2.5 rounded-full font-medium text-sm shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center ring-1 ring-baby-pink-200/10"
              >
                Commencer maintenant
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group border-2 border-baby-pink-300/70 text-baby-pink-800 px-5 py-2.5 rounded-full font-medium text-sm hover:border-baby-pink-500 transition-all duration-200 flex items-center justify-center backdrop-blur-sm"
              >
                <Play className="mr-2 w-4 h-4" />
                Découvrir les programmes
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Photo du Coach avec Effet 3D */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-[30rem] xl:h-[34rem]">
              {/* 3D Card Effect avec Photo */}
              <motion.div
                animate={{ 
                  rotateY: [2, 10, 4, -10, 0],
                  rotateX: [2, 4, 4, -4, 0],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-br from-baby-pink-300/20 to-baby-pink-400/20 rounded-3xl backdrop-blur-sm border border-baby-pink-400/30 overflow-hidden shadow-2xl"
                style={{ transform: 'perspective(1000px)' }}
              >
                {/* Photo d'Ikram */}
                <div 
                  className="absolute inset-0 bg-cover bg-center scale-[1.03]"
                  style={{
                    backgroundImage: `url(${ikramImage})`
                  }}
                />
                
                {/* Overlay pour Bio Courte */}
                <div className="absolute inset-6 bg-gradient-to-t from-baby-pink-800/70 via-baby-pink-200/20 to-transparent rounded-2xl p-6 flex flex-col justify-end ring-1 ring-baby-pink-200/10">
                  <div className="text-left">
                    {/* <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-16 h-16 mb-4 bg-gradient-to-r from-green-500 to-orange-500 rounded-full flex items-center justify-center"
                    >
                      <Award className="w-8 h-8 text-white" />
                    </motion.div> */}
                    <h3 className="text-2xl font-bold text-white mb-1">Ikram Abid</h3>
                    <p className="text-baby-pink-100 text-sm mb-4">Coach BPJEPS — Force & Nutrition</p>
                    {/* <div className="space-y-2">
                      {['Musculation Avancée', 'Cardio Personnalisé', 'Coaching Mental'].map((skill, index) => (
                        <motion.div
                          key={skill}
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ delay: 1 + index * 0.2 }}
                          className="bg-gray-700 rounded-full h-1.5 overflow-hidden"
                        >
                          <div className="h-full bg-gradient-to-r from-green-500 to-orange-500" />
                        </motion.div>
                      ))}
                    </div> */}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-baby-pink-600"
      >
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll</span>
          <div className="w-6 h-10 border-2 border-baby-pink-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-baby-pink-500 rounded-full mt-2" />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;