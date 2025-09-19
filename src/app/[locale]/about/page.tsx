'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { GraduationCap, Heart, Users, Target, Award, BookOpen, Globe, Lightbulb, Calendar, MapPin, Phone, Mail, Star, TrendingUp } from 'lucide-react';
import { Footer } from '@/components/footer';

export default function AboutPage() {
  const t = useTranslations('about');

  const values = [
    {
      icon: BookOpen,
      title: t('value1'),
      description: t('value1Desc')
    },
    {
      icon: Users,
      title: t('value2'),
      description: t('value2Desc')
    },
    {
      icon: Lightbulb,
      title: t('value3'),
      description: t('value3Desc')
    },
    {
      icon: Globe,
      title: t('value4'),
      description: t('value4Desc')
    }
  ];

  const foundingMembers = [
    {
      name: "Dr. Damodar Sahu",
      role: "Founder & Philanthropist",
      description: "Founder & Philanthropist at MuliaSmarak ମୂଳିଆସ୍ମାରକ",
      icon: GraduationCap,
      image: "https://muliasmarak.org/wp-content/uploads/2022/06/damodar.jpeg"
    },
    {
      name: "Smt. Namita Sahu",
      role: "Co-Founder & Philanthropist",
      description: "Co-Founder & Philanthropist at MuliaSmarak ମୂଳିଆସ୍ମାରକ",
      icon: Heart,
      image: "https://muliasmarak.org/wp-content/uploads/2022/06/namita-sahu-150x150.jpeg"
    },
    {
      name: "Miss. Sai Damini Sahu",
      role: "Co-Founder & Philanthropist",
      description: "Co-Founder & Philanthropist at MuliaSmarak ମୂଳିଆସ୍ମାରକ",
      icon: Users,
      image: "https://muliasmarak.org/wp-content/uploads/2022/06/sai-damini-150x150.jpeg"
    }
  ];

  const coreMembers = [
    {
      name: "Shri Chandra Bhanu Padhi",
      role: "Chief Advisor",
      description: "Retired Head Master and Chief Advisor",
      icon: BookOpen,
      image: "https://muliasmarak.org/wp-content/uploads/2022/06/Screenshot-2022-06-05-at-9.51.11-AM-150x150.png"
    },
    {
      name: "Shri Om Prakash Sahu",
      role: "Advocate & Spokesperson",
      description: "Advocate at High Court, Odisha and Spokesperson of BJD",
      icon: Award
    },
    {
      name: "Shri Aswin Kumar Mohanty",
      role: "Secretary",
      description: "Sales professional and Secretary, Press club, Bellaguntha",
      icon: Globe
    },
    {
      name: "Shri Prabhat Kumar Sahu",
      role: "Vice-President",
      description: "Senior Journalist and Vice-President Press club, Bellaguntha",
      icon: Lightbulb
    }
  ];

  const timeline = [
    {
      year: "2019",
      title: "Foundation Established",
      description: "MuliaSmarak was founded as a Personal Social Responsibility initiative by Dr. Damodar Sahu."
    },
    {
      year: "2020",
      title: "First Scholarships Awarded",
      description: "Awarded first batch of scholarships to 25 deserving students from Bellaguntha block."
    },
    {
      year: "2021",
      title: "Program Expansion",
      description: "Expanded scholarship programs to include multiple categories and increased support to 50 students."
    },
    {
      year: "2022",
      title: "Recognition & Awards",
      description: "Received state-level recognition for contribution to education and social development."
    },
    {
      year: "2023",
      title: "Digital Platform Launch",
      description: "Launched online application system and digital platform for better accessibility."
    },
    {
      year: "2024",
      title: "Milestone Achievement",
      description: "Reached milestone of supporting 200+ students with continued growth and impact."
    }
  ];

  const statistics = [
    {
      number: "200+",
      label: "Students Supported",
      icon: GraduationCap,
      color: "text-blue-600"
    },
    {
      number: "5+",
      label: "Years of Impact",
      icon: Calendar,
      color: "text-green-600"
    },
    {
      number: "25+",
      label: "Villages Reached",
      icon: MapPin,
      color: "text-purple-600"
    },
    {
      number: "95%",
      label: "Success Rate",
      icon: TrendingUp,
      color: "text-orange-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              {t('title')}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-8 md:p-12"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  {t('aboutUsTitle')}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {t('aboutUsDescription')}
                </p>
                <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
                  <p className="text-lg text-gray-800 font-medium italic">
                    {t('aboutUsOdiaText')}
                  </p>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-64 h-64 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-32 h-32 text-blue-600" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="flex items-center mb-6">
                <Target className="w-8 h-8 text-blue-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">
                  {t('visionTitle')}
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {t('visionDescription')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-red-500 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">
                  {t('missionTitle')}
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {t('missionDescription')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* History & Impact */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-lg p-8 text-white"
            >
              <div className="flex items-center mb-6">
                <BookOpen className="w-8 h-8 text-blue-200 mr-3" />
                <h3 className="text-2xl font-bold">
                  {t('historyTitle')}
                </h3>
              </div>
              <p className="text-blue-100 leading-relaxed">
                {t('historyDescription')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl shadow-lg p-8 text-white"
            >
              <div className="flex items-center mb-6">
                <Award className="w-8 h-8 text-green-200 mr-3" />
                <h3 className="text-2xl font-bold">
                  {t('impactTitle')}
                </h3>
              </div>
              <p className="text-green-100 leading-relaxed">
                {t('impactDescription')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('valuesTitle')}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  {value.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Impact in Numbers</h2>
            <p className="text-lg text-gray-600">Measuring our success through the lives we've touched</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {statistics.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className={`w-10 h-10 ${stat.color}`} />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600">Milestones in our mission to transform lives through education</p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>
            
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="text-blue-600 font-bold text-lg mb-2">{item.year}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
                
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding Members Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('foundingMembersTitle')}</h2>
            <p className="text-lg text-gray-600">{t('foundingMembersDescription')}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {foundingMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 overflow-hidden">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <member.icon className="w-10 h-10 text-white" />
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600 leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Members Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('coreMembersTitle')}</h2>
            <p className="text-lg text-gray-600">{t('coreMembersDescription')}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <member.icon className="w-8 h-8 text-green-600" />
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-green-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-lg p-8 md:p-12 text-white text-center"
          >
            <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Have questions about our scholarship programs or want to learn more about our mission? 
              We'd love to hear from you.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="flex items-center justify-center space-x-3">
                <Mail className="w-6 h-6 text-blue-200" />
                <span className="text-lg">info@muliasmarak.org</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <MapPin className="w-6 h-6 text-blue-200" />
                <span className="text-lg">Bellaguntha, Ganjam District, Odisha</span>
              </div>
            </div>
            
            <div className="mt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors duration-200"
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}