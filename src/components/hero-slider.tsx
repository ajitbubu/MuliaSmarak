'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, BookOpen, Users, Award } from 'lucide-react'
import Link from 'next/link'

const heroSlides = [
  {
    title: "Empowering Education",
    subtitle: "Transforming lives through quality education and scholarships",
    description: "Supporting underprivileged students in their journey towards academic excellence",
    icon: GraduationCap,
    gradient: "from-blue-600 via-purple-600 to-indigo-700"
  },
  {
    title: "Building Futures",
    subtitle: "Creating opportunities for tomorrow's leaders",
    description: "Investing in education to build a stronger, more equitable society",
    icon: BookOpen,
    gradient: "from-emerald-600 via-teal-600 to-cyan-700"
  },
  {
    title: "Community Impact",
    subtitle: "Reaching 24 schools across Bellaguntha block",
    description: "Making education accessible to deserving students in rural Odisha",
    icon: Users,
    gradient: "from-orange-600 via-red-600 to-pink-700"
  },
  {
    title: "Excellence in Education",
    subtitle: "Merit-based scholarships for bright minds",
    description: "Recognizing and nurturing academic talent regardless of economic background",
    icon: Award,
    gradient: "from-violet-600 via-purple-600 to-fuchsia-700"
  }
]

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.7 }}
          className={`absolute inset-0 bg-gradient-to-br ${heroSlides[currentSlide].gradient}`}
        />
      </AnimatePresence>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="flex justify-center mb-6">
              {React.createElement(heroSlides[currentSlide].icon, {
                className: "h-20 w-20 text-white/90"
              })}
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              {heroSlides[currentSlide].title}
            </h1>
            
            <p className="text-xl md:text-2xl lg:text-3xl font-light text-white/90 max-w-4xl mx-auto">
              {heroSlides[currentSlide].subtitle}
            </p>
            
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              {heroSlides[currentSlide].description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link
                href="/apply"
                className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Apply for Scholarship
              </Link>
              <Link
                href="/about"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white scale-125' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
      
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-black/10" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent" />
    </section>
  )
}