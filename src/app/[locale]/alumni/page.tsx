"use client"

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Search, Filter, MapPin, Briefcase, GraduationCap, Calendar, Mail, Linkedin, Twitter, ExternalLink } from 'lucide-react';
import { Footer } from '@/components/footer';

// Sample alumni data - in a real app, this would come from a database
const alumniData = [
  {
    id: 1,
    name: 'Priya Patel',
    graduationYear: 2020,
    degree: 'B.Tech Computer Science',
    institution: 'IIT Bhubaneswar',
    currentPosition: 'Software Engineer',
    company: 'Google India',
    location: 'Bangalore, Karnataka',
    bio: 'Passionate about AI and machine learning. Working on innovative solutions at Google.',
    achievements: ['Google Excellence Award 2023', 'Published 3 research papers'],
    email: 'priya.patel@example.com',
    linkedin: 'https://linkedin.com/in/priyapatel',
    twitter: 'https://twitter.com/priyapatel',
    image: '/images/alumni/priya.jpg',
    category: 'Technology',
    featured: true
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    graduationYear: 2019,
    degree: 'MBBS',
    institution: 'AIIMS Bhubaneswar',
    currentPosition: 'Medical Officer',
    company: 'District Hospital Ganjam',
    location: 'Berhampur, Odisha',
    bio: 'Dedicated to serving rural communities and improving healthcare accessibility.',
    achievements: ['Best Young Doctor Award 2022', 'COVID-19 Frontline Hero'],
    email: 'rajesh.kumar@example.com',
    linkedin: 'https://linkedin.com/in/rajeshkumar',
    image: '/images/alumni/rajesh.jpg',
    category: 'Healthcare',
    featured: true
  },
  {
    id: 3,
    name: 'Sunita Mohanty',
    graduationYear: 2021,
    degree: 'B.Ed',
    institution: 'Utkal University',
    currentPosition: 'Primary School Teacher',
    company: 'Government Primary School',
    location: 'Bellaguntha, Odisha',
    bio: 'Committed to quality education for rural children. Implementing innovative teaching methods.',
    achievements: ['Best Teacher Award 2023', 'Digital Literacy Champion'],
    email: 'sunita.mohanty@example.com',
    linkedin: 'https://linkedin.com/in/sunitamohanty',
    image: '/images/alumni/sunita.jpg',
    category: 'Education',
    featured: false
  },
  {
    id: 4,
    name: 'Amit Sahoo',
    graduationYear: 2018,
    degree: 'B.Com',
    institution: 'Berhampur University',
    currentPosition: 'Bank Manager',
    company: 'State Bank of India',
    location: 'Bhubaneswar, Odisha',
    bio: 'Helping rural communities access banking services and financial literacy.',
    achievements: ['Best Branch Performance 2022', 'Financial Inclusion Champion'],
    email: 'amit.sahoo@example.com',
    linkedin: 'https://linkedin.com/in/amitsahoo',
    image: '/images/alumni/amit.jpg',
    category: 'Finance',
    featured: false
  },
  {
    id: 5,
    name: 'Kavita Das',
    graduationYear: 2022,
    degree: 'B.Sc Agriculture',
    institution: 'OUAT Bhubaneswar',
    currentPosition: 'Agricultural Extension Officer',
    company: 'Department of Agriculture, Odisha',
    location: 'Ganjam, Odisha',
    bio: 'Promoting sustainable farming practices and supporting local farmers.',
    achievements: ['Innovative Farming Techniques Award', 'Organic Farming Advocate'],
    email: 'kavita.das@example.com',
    linkedin: 'https://linkedin.com/in/kavitadas',
    image: '/images/alumni/kavita.jpg',
    category: 'Agriculture',
    featured: false
  },
  {
    id: 6,
    name: 'Deepak Jena',
    graduationYear: 2017,
    degree: 'B.Tech Civil Engineering',
    institution: 'NIT Rourkela',
    currentPosition: 'Project Manager',
    company: 'L&T Construction',
    location: 'Mumbai, Maharashtra',
    bio: 'Leading infrastructure development projects across India.',
    achievements: ['Excellence in Project Management 2023', 'Safety Innovation Award'],
    email: 'deepak.jena@example.com',
    linkedin: 'https://linkedin.com/in/deepakjena',
    image: '/images/alumni/deepak.jpg',
    category: 'Engineering',
    featured: false
  }
];

const categories = ['All', 'Technology', 'Healthcare', 'Education', 'Finance', 'Agriculture', 'Engineering'];
const graduationYears = ['All', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'];

export default function AlumniPage() {
  const t = useTranslations('alumni');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  // Filter alumni based on search and filters
  const filteredAlumni = alumniData.filter(alumni => {
    const matchesSearch = alumni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumni.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumni.currentPosition.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumni.degree.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || alumni.category === selectedCategory;
    const matchesYear = selectedYear === 'All' || alumni.graduationYear.toString() === selectedYear;
    
    return matchesSearch && matchesCategory && matchesYear;
  });

  const featuredAlumni = filteredAlumni.filter(alumni => alumni.featured);
  const regularAlumni = filteredAlumni.filter(alumni => !alumni.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Filter className="w-5 h-5" />
              {t('filters')}
            </button>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="grid md:grid-cols-2 gap-4">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('category')}
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category === 'All' ? t('allCategories') : category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Year Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('graduationYear')}
                  </label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {graduationYears.map(year => (
                      <option key={year} value={year}>
                        {year === 'All' ? t('allYears') : year}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-300">
            {t('showingResults', { count: filteredAlumni.length })}
          </p>
        </div>

        {/* Featured Alumni */}
        {featuredAlumni.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {t('featuredAlumni')}
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredAlumni.map((alumni) => (
                <div key={alumni.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      {/* Profile Image */}
                      <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                        {alumni.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                          {alumni.name}
                        </h3>
                        <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                          {alumni.currentPosition} at {alumni.company}
                        </p>
                        
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-300 mb-3">
                          <span className="flex items-center gap-1">
                            <GraduationCap className="w-4 h-4" />
                            {alumni.degree}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {alumni.graduationYear}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {alumni.location}
                          </span>
                        </div>
                        
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                          {alumni.bio}
                        </p>
                        
                        {/* Achievements */}
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                            {t('achievements')}:
                          </h4>
                          <ul className="text-sm text-gray-600 dark:text-gray-300">
                            {alumni.achievements.map((achievement, index) => (
                              <li key={index} className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        {/* Social Links */}
                        <div className="flex gap-3">
                          {alumni.email && (
                            <a
                              href={`mailto:${alumni.email}`}
                              className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                            >
                              <Mail className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </a>
                          )}
                          {alumni.linkedin && (
                            <a
                              href={alumni.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                            >
                              <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                            </a>
                          )}
                          {alumni.twitter && (
                            <a
                              href={alumni.twitter}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 bg-sky-100 dark:bg-sky-900 rounded-lg hover:bg-sky-200 dark:hover:bg-sky-800 transition-colors"
                            >
                              <Twitter className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Alumni */}
        {regularAlumni.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {t('allAlumni')}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularAlumni.map((alumni) => (
                <div key={alumni.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        {alumni.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          {alumni.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {alumni.graduationYear}
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <p className="text-blue-600 dark:text-blue-400 font-medium">
                        {alumni.currentPosition}
                      </p>
                      <p className="text-gray-700 dark:text-gray-300">
                        {alumni.company}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {alumni.location}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-xs font-medium">
                        {alumni.category}
                      </span>
                      
                      <div className="flex gap-2">
                        {alumni.linkedin && (
                          <a
                            href={alumni.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 bg-blue-100 dark:bg-blue-900 rounded hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                          >
                            <Linkedin className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                          </a>
                        )}
                        {alumni.email && (
                          <a
                            href={`mailto:${alumni.email}`}
                            className="p-1 bg-gray-100 dark:bg-gray-700 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                          >
                            <Mail className="w-3 h-3 text-gray-600 dark:text-gray-300" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {filteredAlumni.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {t('noResults')}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {t('noResultsDescription')}
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">
            {t('joinNetwork')}
          </h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            {t('joinNetworkDescription')}
          </p>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            {t('updateProfile')}
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}