import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Marie Dubois",
      age: "32 ans",
      program: "Perte de poids",
      image: "https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      text: "Ikram a complètement transformé ma relation au sport. J'ai perdu 15kg en 6 mois et je me sens incroyablement bien dans mon corps. Son approche bienveillante et professionnelle m'a permis de reprendre confiance en moi.",
      result: "-15kg en 6 mois",
      shortDescription: "Mère de deux enfants",
      beforeImage: "https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=400",
      afterImage: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Thomas Martin",
      age: "28 ans",
      program: "Prise de masse",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      text: "Grâce aux programmes d'Ikram, j'ai pris 12kg de muscle en 8 mois. Ses conseils en nutrition et ses séances personnalisées m'ont permis d'atteindre mes objectifs plus rapidement que je l'espérais.",
      result: "+12kg de muscle",
      shortDescription: "Athlète amateur",
      beforeImage: "https://images.pexels.com/photos/38630/bodybuilder-weight-training-stress-38630.jpeg?auto=compress&cs=tinysrgb&w=400",
      afterImage: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Sarah Legrand",
      age: "35 ans",
      program: "Remise en forme",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      text: "Après deux grossesses, je pensais ne jamais retrouver ma forme. Ikram m'a prouvé le contraire ! Un coaching adapté, une écoute exceptionnelle et des résultats au rendez-vous. Je recommande vivement !",
      result: "Retrouvé ma forme",
      shortDescription: "Entrepreneuse passionnée",
      beforeImage: "https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=400",
      afterImage: "https://images.pexels.com/photos/371049/pexels-photo-371049.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Pierre Moreau",
      age: "45 ans",
      program: "Coaching senior",
      image: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      text: "À 45 ans, je croyais qu'il était trop tard pour commencer. Ikram m'a montré que l'âge n'est qu'un chiffre. Ses programmes adaptés m'ont permis de retrouver une santé de fer et une énergie que je n'avais plus depuis des années.",
      result: "Santé retrouvée",
      shortDescription: "Cadre dynamique",
      beforeImage: "https://images.pexels.com/photos/733500/pexels-photo-733500.jpeg?auto=compress&cs=tinysrgb&w=400",
      afterImage: "https://images.pexels.com/photos/472477/pexels-photo-472477.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-baby-pink-50 via-white to-baby-pink-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-baby-pink-800 mb-6">
            Ils ont
            <span className="bg-gradient-to-r from-baby-pink-400 to-baby-pink-600 bg-clip-text text-transparent"> Réussi</span>
          </h2>
          <p className="text-baby-pink-600/90 text-xl max-w-3xl mx-auto leading-relaxed">
            Découvrez les transformations incroyables de mes clients et laissez-vous inspirer
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Testimonial Content */}
              <div className="space-y-6">
                {/* Quote Icon */}
                <Quote className="w-12 h-12 text-baby-pink-500/50" />
                
                {/* Stars */}
                <div className="flex space-x-1">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-baby-pink-400 fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-baby-pink-600/90 text-lg leading-relaxed">
                  "{testimonials[currentIndex].text}"
                </blockquote>

                {/* Client Info */}
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-baby-pink-400/30"
                  />
                  <div>
                    <h4 className="text-baby-pink-800 font-bold text-lg">{testimonials[currentIndex].name}</h4>
                    <p className="text-baby-pink-600/80">{testimonials[currentIndex].age} • {testimonials[currentIndex].program}</p>
                    <p className="text-baby-pink-600/60 text-sm">{testimonials[currentIndex].shortDescription}</p>
                  </div>
                </div>
              </div>

              {/* Results Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-baby-pink-200/30 to-baby-pink-300/30 rounded-3xl p-8 border border-baby-pink-400/20 shadow-2xl backdrop-blur-sm">
                  <div className="text-center space-y-6">
                    {/* Result Badge */}
                    <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-baby-pink-400/20 to-baby-pink-500/20 rounded-full border border-baby-pink-400/30">
                      <span className="text-baby-pink-500 font-bold text-lg">
                        {testimonials[currentIndex].result}
                      </span>
                    </div>

                    {/* Before/After Images */}
                    <div className="grid grid-cols-2 gap-4">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-center"
                      >
                        <p className="text-baby-pink-600/80 text-sm uppercase tracking-wide mb-2">Avant</p>
                        <img
                          src={testimonials[currentIndex].beforeImage}
                          alt={`Photo avant de ${testimonials[currentIndex].name}`}
                          className="w-full h-48 object-cover rounded-lg border border-baby-pink-300/50"
                        />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-center"
                      >
                        <p className="text-baby-pink-600/80 text-sm uppercase tracking-wide mb-2">Après</p>
                        <img
                          src={testimonials[currentIndex].afterImage}
                          alt={`Photo après de ${testimonials[currentIndex].name}`}
                          className="w-full h-48 object-cover rounded-lg border border-baby-pink-400/50"
                        />
                      </motion.div>
                    </div>

                    {/* Program Info */}
                    <div className="pt-6 border-t border-baby-pink-300/50">
                      <p className="text-baby-pink-600/80 text-sm">Programme suivi</p>
                      <p className="text-baby-pink-800 font-semibold">{testimonials[currentIndex].program}</p>
                    </div>
                  </div>
                </div>

                {/* 3D Decorative Elements */}
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-16 h-16 border border-baby-pink-400/30 rounded-full"
                />
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-baby-pink-400/20 to-baby-pink-500/20 rounded-lg rotate-45"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center space-x-4 mt-12">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white/50 hover:bg-baby-pink-100 border border-baby-pink-300/50 hover:border-baby-pink-400/50 rounded-full flex items-center justify-center text-baby-pink-800 transition-all duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentIndex 
                      ? 'bg-baby-pink-500 scale-125' 
                      : 'bg-baby-pink-300/50 hover:bg-baby-pink-400'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white/50 hover:bg-baby-pink-100 border border-baby-pink-300/50 hover:border-baby-pink-400/50 rounded-full flex items-center justify-center text-baby-pink-800 transition-all duration-200"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-20"
        >
          {[
            { number: "500+", label: "Clients transformés" },
            { number: "4.9/5", label: "Note moyenne" },
            { number: "95%", label: "Objectifs atteints" },
            { number: "5 ans", label: "D'expérience" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-white/50 rounded-2xl border border-baby-pink-300/50 hover:border-baby-pink-400/30 transition-all duration-200"
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-baby-pink-400 to-baby-pink-600 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <p className="text-baby-pink-600/80">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;