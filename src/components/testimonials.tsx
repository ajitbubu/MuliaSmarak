"use client"

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Quote, Star, ChevronLeft, ChevronRight, GraduationCap, Briefcase } from 'lucide-react'

interface Testimonial {
  id: string
  name: string
  photo: string
  role: string
  company?: string
  graduationYear: number
  scholarship: string
  quote: string
  rating: number
  category: 'scholarship' | 'donor' | 'mentor' | 'alumni'
  achievement?: string
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    photo: '/api/placeholder/80/80',
    role: 'Software Engineer',
    company: 'Google India',
    graduationYear: 2019,
    scholarship: 'MuliaSmarak Merit Scholarship',
    quote: 'The scholarship changed my life completely. I was able to complete my engineering degree without financial stress and now work at my dream company. The foundation didn\'t just provide money, they provided hope and belief in my potential.',
    rating: 5,
    category: 'scholarship',
    achievement: 'Google Excellence Award 2023'
  },
  {
    id: '2',
    name: 'Dr. Rajesh Kumar',
    photo: '/api/placeholder/80/80',
    role: 'Pediatric Surgeon',
    company: 'AIIMS Bhubaneswar',
    graduationYear: 2018,
    scholarship: 'MuliaSmarak Medical Scholarship',
    quote: 'Without this scholarship, I couldn\'t have pursued my dream of becoming a doctor. Today, I\'ve performed over 500 successful surgeries and run a free clinic in my village. This is the power of education and support.',
    rating: 5,
    category: 'scholarship',
    achievement: 'Best Young Doctor Award 2022'
  },
  {
    id: '3',
    name: 'Anita Patel',
    photo: '/api/placeholder/80/80',
    role: 'Social Entrepreneur',
    company: 'EduCare Foundation',
    graduationYear: 2020,
    scholarship: 'MuliaSmarak Commerce Scholarship',
    quote: 'The scholarship gave me the foundation to build something meaningful. My NGO has now helped over 10,000 students access quality education. Success is not just personal achievement, but lifting others as you climb.',
    rating: 5,
    category: 'scholarship',
    achievement: 'Social Impact Award 2023'
  },
  {
    id: '4',
    name: 'Ramesh Panda',
    photo: '/api/placeholder/80/80',
    role: 'Business Owner',
    company: 'Panda Industries',
    graduationYear: 0,
    scholarship: '',
    quote: 'Supporting MuliaSmarak has been one of the most fulfilling decisions of my life. Seeing these bright minds flourish and give back to society makes every rupee worth it. Education is the best investment we can make.',
    rating: 5,
    category: 'donor'
  },
  {
    id: '5',
    name: 'Prof. Sunita Das',
    photo: '/api/placeholder/80/80',
    role: 'Professor & Mentor',
    company: 'NIT Rourkela',
    graduationYear: 0,
    scholarship: '',
    quote: 'Mentoring MuliaSmarak scholars has been incredibly rewarding. These students come with such determination and gratitude. They remind me why I chose education as my career path.',
    rating: 5,
    category: 'mentor'
  },
  {
    id: '6',
    name: 'Bikash Mohanty',
    photo: '/api/placeholder/80/80',
    role: 'Data Scientist',
    company: 'Microsoft',
    graduationYear: 2017,
    scholarship: 'MuliaSmarak Merit Scholarship',
    quote: 'The scholarship was just the beginning. The network, mentorship, and continued support from the foundation helped me navigate my career. I\'m now proud to be a mentor for current scholars.',
    rating: 5,
    category: 'alumni',
    achievement: 'Microsoft Innovation Award 2022'
  }
]

interface TestimonialsProps {
  category?: 'all' | 'scholarship' | 'donor' | 'mentor' | 'alumni'
  limit?: number
  showNavigation?: boolean
  showRatings?: boolean
  variant?: 'default' | 'compact' | 'carousel'
}

export default function Testimonials({ 
  category = 'all', 
  limit, 
  showNavigation = true,
  showRatings = true,
  variant = 'default'
}: TestimonialsProps) {
  const t = useTranslations('testimonials')
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredTestimonials = category === 'all' 
    ? testimonials 
    : testimonials.filter(testimonial => testimonial.category === category)

  const displayedTestimonials = limit 
    ? filteredTestimonials.slice(0, limit)
    : filteredTestimonials

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % displayedTestimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + displayedTestimonials.length) % displayedTestimonials.length)
  }

  if (variant === 'carousel') {
    return (
      <div className="relative">
        <div className="overflow-hidden">
          <motion.div 
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {displayedTestimonials.map((testimonial) => (
              <div key={testimonial.id} className="w-full flex-shrink-0">
                <div className="bg-white rounded-lg shadow-lg p-6 mx-2">
                  <div className="flex items-start gap-4">
                    <img 
                      src={testimonial.photo} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Quote className="w-5 h-5 text-blue-500" />
                        {showRatings && (
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                              />
                            ))}
                          </div>
                        )}
                      </div>
                      <p className="text-gray-600 italic mb-4">"{testimonial.quote}"</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                          <p className="text-sm text-gray-600">{testimonial.role}</p>
                          {testimonial.company && (
                            <p className="text-sm text-blue-600">{testimonial.company}</p>
                          )}
                        </div>
                        {testimonial.category === 'scholarship' && (
                          <div className="text-right">
                            <div className="flex items-center gap-1 text-sm text-gray-500">
                              <GraduationCap className="w-4 h-4" />
                              {testimonial.graduationYear}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
        
        {showNavigation && displayedTestimonials.length > 1 && (
          <div className="flex justify-center gap-4 mt-6">
            <button 
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
        
        <div className="flex justify-center gap-2 mt-4">
          {displayedTestimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    )
  }

  if (variant === 'compact') {
    return (
      <div className="space-y-4">
        {displayedTestimonials.map((testimonial) => (
          <div key={testimonial.id} className="border-l-4 border-blue-500 pl-4 py-2">
            <p className="text-sm italic text-gray-600 mb-2">"{testimonial.quote}"</p>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-sm">{testimonial.name}</div>
                <div className="text-xs text-gray-500">
                  {testimonial.role}
                  {testimonial.company && ` • ${testimonial.company}`}
                  {testimonial.graduationYear > 0 && ` • ${testimonial.graduationYear}`}
                </div>
              </div>
              {showRatings && (
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {displayedTestimonials.map((testimonial) => (
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center gap-4 mb-4">
            <img 
              src={testimonial.photo} 
              alt={testimonial.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
              <p className="text-sm text-gray-600">{testimonial.role}</p>
              {testimonial.company && (
                <p className="text-sm text-blue-600">{testimonial.company}</p>
              )}
            </div>
          </div>

          {showRatings && (
            <div className="flex items-center gap-2 mb-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              <Quote className="w-4 h-4 text-blue-500" />
            </div>
          )}

          <p className="text-gray-600 italic mb-4">"{testimonial.quote}"</p>

          <div className="flex items-center justify-between text-sm">
            {testimonial.category === 'scholarship' && (
              <div className="flex items-center gap-1 text-gray-500">
                <GraduationCap className="w-4 h-4" />
                <span>{testimonial.graduationYear}</span>
              </div>
            )}
            {testimonial.achievement && (
              <div className="flex items-center gap-1 text-green-600">
                <Briefcase className="w-4 h-4" />
                <span className="text-xs">{testimonial.achievement}</span>
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  )
}