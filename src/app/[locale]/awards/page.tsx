'use client';


import { motion } from 'framer-motion';
import { Award, Trophy, Medal, Star, Calendar, MapPin, Users, ExternalLink, Download, Share2, Eye } from 'lucide-react';
import { useState } from 'react';
import { Footer } from '@/components/footer';
import { useTranslations } from 'next-intl';

export default function AwardsPage() {
  const [selectedYear, setSelectedYear] = useState('all');
  const t = useTranslations('awards');

  const awards = [
    {
      id: 1,
      year: 2024,
      title: 'Excellence in Educational Innovation Award',
      description: 'Recognized for implementing cutting-edge digital learning solutions that transformed rural education in Odisha, reaching over 5,000 students across 50 villages.',
      category: 'education',
      awardedBy: 'Ministry of Education, Government of India',
      location: 'Bhubaneswar, Odisha',
      date: '2024-01-15',
      image: '/api/placeholder/400/300',
      icon: Trophy,
      color: 'from-yellow-400 to-orange-500',
      impact: '5,000+ students benefited',
      criteria: 'Innovation in rural education technology',
      certificateUrl: '#',
      newsUrl: '#',
      significance: 'National recognition for educational technology innovation'
    },
    {
      id: 2,
      year: 2023,
      title: 'Outstanding Social Impact Award',
      description: 'Honored for creating sustainable social change through education, empowering over 2,000 underprivileged students to pursue higher education and break the cycle of poverty.',
      category: 'social',
      awardedBy: 'National Social Service Organization',
      location: 'New Delhi, India',
      date: '2023-11-20',
      image: '/api/placeholder/400/300',
      icon: Award,
      color: 'from-blue-400 to-purple-500',
      impact: '2,000+ students empowered',
      criteria: 'Measurable social transformation through education',
      certificateUrl: '#',
      newsUrl: '#',
      significance: 'Recognition for breaking poverty cycles through education'
    },
    {
      id: 3,
      year: 2023,
      title: 'Community Development Excellence Award',
      description: 'Acknowledged for comprehensive community development initiatives including healthcare camps, skill development programs, and infrastructure improvements in rural Odisha.',
      category: 'community',
      awardedBy: 'Odisha State Government',
      location: 'Berhampur, Odisha',
      date: '2023-08-10',
      image: '/api/placeholder/400/300',
      icon: Medal,
      color: 'from-green-400 to-blue-500',
      impact: '25 villages transformed',
      criteria: 'Holistic community development approach',
      certificateUrl: '#',
      newsUrl: '#',
      significance: 'State-level recognition for rural development'
    },
    {
      id: 4,
      year: 2022,
      title: 'Philanthropic Leadership Award',
      description: 'Celebrated for exceptional philanthropic leadership and transparent fund management, setting new standards for non-profit organizations in educational philanthropy.',
      category: 'philanthropy',
      awardedBy: 'Indian Philanthropic Association',
      location: 'Ganjam, Odisha',
      date: '2022-12-05',
      image: '/api/placeholder/400/300',
      icon: Star,
      color: 'from-purple-400 to-pink-500',
      impact: '₹50 lakhs distributed transparently',
      criteria: 'Transparency and accountability in philanthropy',
      certificateUrl: '#',
      newsUrl: '#',
      significance: 'Industry recognition for ethical practices'
    },
    {
      id: 5,
      year: 2022,
      title: 'Educational Excellence Award',
      description: 'Recognized for maintaining the highest standards in educational support, with 95% of scholarship recipients successfully completing their studies and securing employment.',
      category: 'education',
      awardedBy: 'All India Education Foundation',
      location: 'Bhubaneswar, Odisha',
      date: '2022-06-15',
      image: '/api/placeholder/400/300',
      icon: Trophy,
      color: 'from-indigo-400 to-blue-500',
      impact: '95% success rate in student completion',
      criteria: 'Academic excellence and student success metrics',
      certificateUrl: '#',
      newsUrl: '#',
      significance: 'Recognition for exceptional student outcomes'
    },
    {
      id: 6,
      year: 2021,
      title: 'Social Innovation Award',
      description: 'Honored for innovative approaches to addressing educational inequality, including the development of mobile learning units and community-based mentorship programs.',
      category: 'social',
      awardedBy: 'Social Innovation Council of India',
      location: 'Cuttack, Odisha',
      date: '2021-09-25',
      image: '/api/placeholder/400/300',
      icon: Award,
      color: 'from-red-400 to-pink-500',
      impact: '15 mobile learning units deployed',
      criteria: 'Innovation in addressing educational inequality',
      certificateUrl: '#',
      newsUrl: '#',
      significance: 'National recognition for innovative solutions'
    }
  ];

  const years = ['all', ...Array.from(new Set(awards.map(award => award.year))).sort((a, b) => b - a)];

  const filteredAwards = selectedYear === 'all' 
    ? awards 
    : awards.filter(award => award.year === parseInt(selectedYear));

  const stats = [
    {
      number: awards.length,
      label: t('stats.totalAwards'),
      icon: Trophy
    },
    {
      number: years.length - 1,
      label: t('stats.yearsActive'),
      icon: Calendar
    },
    {
      number: Array.from(new Set(awards.map(award => award.category))).length,
      label: t('stats.categories'),
      icon: Star
    },
    {
      number: Array.from(new Set(awards.map(award => award.awardedBy))).length,
      label: t('stats.organizations'),
      icon: Users
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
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

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <stat.icon className="h-8 w-8 text-amber-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Year Filter */}
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {years.map((year) => (
                <motion.button
                  key={year}
                  onClick={() => setSelectedYear(year.toString())}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    selectedYear === year.toString()
                      ? 'bg-amber-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-amber-50 shadow-md'
                  }`}
                >
                  {year === 'all' ? t('filters.allYears') : year}
                </motion.button>
              ))}
          </div>
        </div>
      </section>

      {/* Awards Timeline */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-amber-300 h-full hidden md:block"></div>
            
            <div className="space-y-12">
              {filteredAwards.map((award, index) => (
                <motion.div
                  key={award.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content Card */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                      <div className={`h-2 bg-gradient-to-r ${award.color}`}></div>
                      <div className="p-6">
                        <div className="flex items-center mb-4">
                          <div className={`p-3 rounded-full bg-gradient-to-r ${award.color} mr-4`}>
                            <award.icon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-gray-900">{award.year}</div>
                            <div className="text-sm text-gray-500 flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {new Date(award.date).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{award.title}</h3>
                        <p className="text-gray-600 mb-4">{award.description}</p>
                        
                        <div className="space-y-2 text-sm text-gray-500">
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-2" />
                            <span className="font-medium">{t('details.awardedBy')}</span>
                            <span className="ml-1">{award.awardedBy}</span>
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2" />
                            <span className="font-medium">{t('details.location')}</span>
                            <span className="ml-1">{award.location}</span>
                          </div>
                        </div>
                        
                        {/* Enhanced Details Section */}
                        <div className="space-y-3 my-4 p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center text-sm text-gray-600">
                            <Eye className="h-4 w-4 mr-2" />
                            <span className="font-medium">{t('details.impact')}</span>
                            <span className="ml-2">{award.impact}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <Award className="h-4 w-4 mr-2" />
                            <span className="font-medium">{t('details.criteria')}</span>
                            <span className="ml-2">{award.criteria}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <Star className="h-4 w-4 mr-2" />
                            <span className="font-medium">{t('details.significance')}</span>
                            <span className="ml-2">{award.significance}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4">
                          <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                            award.category === 'education' ? 'bg-blue-100 text-blue-800' :
                            award.category === 'social' ? 'bg-green-100 text-green-800' :
                            award.category === 'community' ? 'bg-purple-100 text-purple-800' :
                            'bg-pink-100 text-pink-800'
                          }`}>
                            {t(`categories.${award.category}`)}
                          </span>
                          <div className="flex space-x-2">
                            <a 
                              href={award.certificateUrl} 
                              className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
                            >
                              <Download className="h-4 w-4 mr-1" />
                              {t('details.certificate')}
                            </a>
                            <a 
                              href={award.newsUrl} 
                              className="inline-flex items-center text-green-600 hover:text-green-800 text-sm font-medium"
                            >
                              <Share2 className="h-4 w-4 mr-1" />
                              {t('details.news')}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className="hidden md:flex w-2/12 justify-center">
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${award.color} border-4 border-white shadow-lg z-10`}></div>
                  </div>

                  {/* Image */}
                  <div className={`w-full md:w-5/12 mt-6 md:mt-0 ${index % 2 === 0 ? 'md:pl-8' : 'md:pr-8'}`}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="rounded-xl overflow-hidden shadow-lg"
                    >
                      <img
                        src={award.image}
                        alt={award.title}
                        className="w-full h-64 object-cover"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recognition Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl shadow-xl p-8 md:p-12 text-white text-center"
          >
            <Trophy className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-6">{t('recognition.title')}</h2>
            <p className="text-lg leading-relaxed opacity-90 max-w-4xl mx-auto mb-8">
              {t('recognition.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/en/about"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-6 py-3 bg-white text-amber-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-300"
              >
                {t('recognition.learnMore')}
                <ExternalLink className="ml-2 h-5 w-5" />
              </motion.a>
              <motion.a
                href="/en/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-amber-600 transition-colors duration-300"
              >
                {t('recognition.getInTouch')}
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}