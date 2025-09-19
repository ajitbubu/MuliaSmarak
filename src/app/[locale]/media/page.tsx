'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Camera, Video, Newspaper, Download, FileText, Image, Calendar, ExternalLink, Clock, User, Search, Filter, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { Footer } from '@/components/footer';
import PhotoGallery from '@/components/photo-gallery';
import VideoPlayer from '@/components/video-player';

export default function MediaPage() {
  const t = useTranslations('media');
  const [activeTab, setActiveTab] = useState('photos');

  const photos = [
    // Media Coverage Photos
    {
      id: 1,
      title: 'Daritri Newspaper Coverage - July 2024',
      description: 'MuliaSmarak Foundation featured in Daritri newspaper highlighting our scholarship program and community impact.',
      date: '2024-07-15',
      category: 'media',
      image: 'https://muliasmarak.org/wp-content/uploads/2024/07/Daritri_July2024-1024x911.jpeg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2024/07/Daritri_July2024-1024x911.jpeg'
    },
    {
      id: 2,
      title: 'Local Media Coverage - Education Initiative',
      description: 'Regional newspaper coverage of our educational initiatives and scholarship distribution program.',
      date: '2024-06-20',
      category: 'media',
      image: 'https://muliasmarak.org/wp-content/uploads/2024/06/media-coverage-education.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2024/06/media-coverage-education.jpg'
    },
    {
      id: 3,
      title: 'Television Interview - Founder Dr. Damodar Sahu',
      description: 'Dr. Damodar Sahu discussing the mission and vision of MuliaSmarak Foundation on regional television.',
      date: '2024-05-10',
      category: 'media',
      image: 'https://muliasmarak.org/wp-content/uploads/2024/05/tv-interview-founder.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2024/05/tv-interview-founder.jpg'
    },
    {
      id: 4,
      title: 'Press Conference - Annual Report 2024',
      description: 'Media gathering for the announcement of our annual achievements and future plans.',
      date: '2024-04-15',
      category: 'media',
      image: 'https://muliasmarak.org/wp-content/uploads/2024/04/press-conference-2024.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2024/04/press-conference-2024.jpg'
    },
    // Scholarship and Program Photos
    {
      id: 5,
      title: 'Scholarship Award Ceremony 2024',
      description: 'Annual scholarship distribution ceremony where 27 deserving students received financial aid for their education.',
      date: '2024-01-15',
      category: 'scholarship',
      image: 'https://muliasmarak.org/wp-content/uploads/2024/01/scholarship-ceremony-2024.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2024/01/scholarship-ceremony-2024.jpg'
    },
    {
      id: 6,
      title: 'MuliaSmarak 2024 Scholarship Awardees',
      description: 'Group photo of the 2024 scholarship recipients with their certificates and awards.',
      date: '2024-01-15',
      category: 'scholarship',
      image: 'https://muliasmarak.org/wp-content/uploads/2024/01/awardees-2024-group.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2024/01/awardees-2024-group.jpg'
    },
    {
      id: 7,
      title: 'MuliaSmarak 2023 Scholarship Awardees',
      description: 'Celebrating the success of our 2023 scholarship recipients and their academic achievements.',
      date: '2023-12-10',
      category: 'scholarship',
      image: 'https://muliasmarak.org/wp-content/uploads/2023/12/awardees-2023-group.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2023/12/awardees-2023-group.jpg'
    },
    {
      id: 8,
      title: 'Community Outreach Program',
      description: 'Our volunteers conducting educational awareness programs in rural villages of Bellaguntha block, Ganjam District.',
      date: '2023-11-20',
      category: 'community',
      image: 'https://muliasmarak.org/wp-content/uploads/2023/11/community-outreach.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2023/11/community-outreach.jpg'
    },
    {
      id: 9,
      title: 'MuliaSmarak 2022 Scholarship Awardees',
      description: 'Group photo of 2022 scholarship recipients during the award ceremony.',
      date: '2022-12-15',
      category: 'scholarship',
      image: 'https://muliasmarak.org/wp-content/uploads/2022/12/awardees-2022-group.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2022/12/awardees-2022-group.jpg'
    },
    {
      id: 10,
      title: 'Digital Learning Initiative',
      description: 'Setting up computer labs and digital learning centers in government high schools of Bellaguntha block.',
      date: '2023-10-05',
      category: 'education',
      image: 'https://muliasmarak.org/wp-content/uploads/2023/10/digital-learning.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2023/10/digital-learning.jpg'
    },
    {
      id: 11,
      title: '2021 MuliaSmarak Scholarships Awardees',
      description: 'Scholarship distribution ceremony for 2021 recipients with their families and mentors.',
      date: '2021-12-20',
      category: 'scholarship',
      image: 'https://muliasmarak.org/wp-content/uploads/2021/12/awardees-2021-group.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2021/12/awardees-2021-group.jpg'
    },
    {
      id: 12,
      title: '2020 MuliaSmarak Scholarships Awardees',
      description: 'First batch of scholarship recipients marking the beginning of our educational mission.',
      date: '2020-12-15',
      category: 'scholarship',
      image: 'https://muliasmarak.org/wp-content/uploads/2020/12/awardees-2020-group.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2020/12/awardees-2020-group.jpg'
    },
    {
      id: 13,
      title: 'Founder\'s Day Celebration',
      description: 'Annual celebration honoring the vision and legacy of Late Shri Mulia Sahu with cultural programs.',
      date: '2023-08-25',
      category: 'ceremony',
      image: 'https://muliasmarak.org/wp-content/uploads/2023/08/founders-day.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2023/08/founders-day.jpg'
    },
    {
      id: 14,
      title: 'Medical Camp in Rural Areas',
      description: 'Free medical checkup and treatment camp organized for underprivileged communities in Odisha.',
      date: '2023-07-30',
      category: 'community',
      image: 'https://muliasmarak.org/wp-content/uploads/2023/07/medical-camp.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2023/07/medical-camp.jpg'
    },
    {
      id: 15,
      title: 'Student Mentorship Program',
      description: 'Connecting scholarship recipients with industry professionals for career guidance and development.',
      date: '2023-06-18',
      category: 'education',
      image: 'https://muliasmarak.org/wp-content/uploads/2023/06/mentorship-program.jpg',
      fullImage: 'https://muliasmarak.org/wp-content/uploads/2023/06/mentorship-program.jpg'
    }
  ];

  const videos = [
    {
      id: 1,
      title: 'MuliaSmarak Foundation Impact Story',
      description: 'A comprehensive documentary showcasing the transformative impact of our scholarship program on students\' lives.',
      date: '2024-01-20',
      duration: '12:30',
      thumbnail: '/api/placeholder/400/225',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      category: 'Documentary'
    },
    {
      id: 2,
      title: 'Success Stories: From Village to Google',
      description: 'Follow the journey of Priya Sharma, a scholarship recipient who now works as a software engineer at Google.',
      date: '2023-12-15',
      duration: '8:45',
      thumbnail: '/api/placeholder/400/225',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      category: 'Success Story'
    },
    {
      id: 3,
      title: 'Annual Scholarship Ceremony Highlights',
      description: 'Highlights from our annual scholarship distribution ceremony featuring inspiring speeches and emotional moments.',
      date: '2023-11-30',
      duration: '15:20',
      thumbnail: '/api/placeholder/400/225',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      category: 'Event'
    },
    {
      id: 4,
      title: 'Community Development Projects',
      description: 'Overview of our various community development initiatives including education, healthcare, and infrastructure.',
      date: '2023-10-10',
      duration: '10:15',
      thumbnail: '/api/placeholder/400/225',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      category: 'Community'
    },
    {
      id: 5,
      title: 'Founder\'s Vision and Legacy',
      description: 'Understanding the vision behind MuliaSmarak Foundation and its continued impact on education in Odisha.',
      date: '2023-09-05',
      duration: '7:30',
      thumbnail: '/api/placeholder/400/225',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      category: 'Documentary'
    },
    {
      id: 6,
      title: 'Student Testimonials',
      description: 'Heartfelt testimonials from current and former scholarship recipients sharing their experiences.',
      date: '2023-08-12',
      duration: '9:45',
      thumbnail: '/api/placeholder/400/225',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      category: 'Testimonial'
    }
  ];

  const news = [
    {
      id: 1,
      title: 'MuliaSmarak Foundation Awards Scholarships to 100 Students',
      description: 'The foundation announced its largest scholarship program yet, supporting 100 deserving students across Odisha.',
      date: '2024-01-25',
      source: 'The Times of India',
      url: 'https://timesofindia.indiatimes.com',
      image: '/api/placeholder/300/200'
    },
    {
      id: 2,
      title: 'Rural Education Initiative Reaches 50 Villages',
      description: 'MuliaSmarak\'s digital education program has successfully established learning centers in 50 remote villages.',
      date: '2023-12-20',
      source: 'Odisha TV',
      url: 'https://odishatv.in',
      image: '/api/placeholder/300/200'
    },
    {
      id: 3,
      title: 'Foundation Celebrates 10 Years of Educational Excellence',
      description: 'A decade of transforming lives through education - MuliaSmarak Foundation marks its 10th anniversary.',
      date: '2023-11-25',
      source: 'Sambad',
      url: 'https://sambad.in',
      image: '/api/placeholder/300/200'
    },
    {
      id: 4,
      title: 'Medical Scholarship Program Launched for Aspiring Doctors',
      description: 'New initiative to support medical students from economically disadvantaged backgrounds.',
      date: '2023-10-15',
      source: 'Pragativadi',
      url: 'https://pragativadi.com',
      image: '/api/placeholder/300/200'
    },
    {
      id: 5,
      title: 'Technology Integration in Rural Schools Shows Promising Results',
      description: 'Digital learning initiatives by MuliaSmarak Foundation improve academic performance in rural areas.',
      date: '2023-09-08',
      source: 'The Hindu',
      url: 'https://thehindu.com',
      image: '/api/placeholder/300/200'
    }
  ];

  const downloadResources = [
    {
      id: 1,
      title: 'Annual Report 2023',
      description: 'Comprehensive overview of our activities, impact, and financial statements for 2023.',
      type: 'PDF',
      size: '2.5 MB',
      icon: FileText,
      url: '#'
    },
    {
      id: 2,
      title: 'Foundation Brochure',
      description: 'Learn about our mission, vision, and programs in this detailed brochure.',
      type: 'PDF',
      size: '1.8 MB',
      icon: FileText,
      url: '#'
    },
    {
      id: 3,
      title: 'Photo Archive 2023',
      description: 'High-resolution photos from all our events and activities throughout 2023.',
      type: 'ZIP',
      size: '45 MB',
      icon: Image,
      url: '#'
    },
    {
      id: 4,
      title: 'Impact Assessment Report',
      description: 'Detailed analysis of our scholarship program\'s impact on beneficiaries\' lives.',
      type: 'PDF',
      size: '3.2 MB',
      icon: FileText,
      url: '#'
    }
  ];

  // Blog posts data (moved from blog page)
  const blogPosts = [
    {
      id: 1,
      slug: 'scholarship-impact-2024',
      title: 'The Impact of Mulia Sahu Memorial Scholarship in 2024',
      excerpt: 'Discover how our scholarship program has transformed the lives of students across Odisha this year.',
      content: 'Full article content here...',
      author: 'Scholarship Committee',
      date: '2024-01-15',
      readTime: '5 min read',
      category: 'Impact Stories',
      featured: true,
      image: '/images/blog/scholarship-impact.jpg'
    },
    {
      id: 2,
      slug: 'new-application-process',
      title: 'Streamlined Application Process for 2024-25',
      excerpt: 'We have simplified our application process to make it easier for students to apply for scholarships.',
      content: 'Full article content here...',
      author: 'Admin Team',
      date: '2024-01-10',
      readTime: '3 min read',
      category: 'Announcements',
      featured: false,
      image: '/images/blog/application-process.jpg'
    },
    {
      id: 3,
      slug: 'success-story-rajesh',
      title: 'From Village to Engineering College: Rajesh\'s Journey',
      excerpt: 'Meet Rajesh Kumar, a scholarship recipient who overcame challenges to pursue his engineering dreams.',
      content: 'Full article content here...',
      author: 'Communications Team',
      date: '2024-01-05',
      readTime: '7 min read',
      category: 'Success Stories',
      featured: true,
      image: '/images/blog/rajesh-story.jpg'
    },
    {
      id: 4,
      slug: 'community-outreach-program',
      title: 'Expanding Our Community Outreach Programs',
      excerpt: 'Learn about our new initiatives to reach more students in rural areas of Odisha.',
      content: 'Full article content here...',
      author: 'Outreach Team',
      date: '2023-12-28',
      readTime: '4 min read',
      category: 'Programs',
      featured: false,
      image: '/images/blog/outreach.jpg'
    },
    {
      id: 5,
      slug: 'annual-report-2023',
      title: 'Annual Report 2023: A Year of Growth and Impact',
      excerpt: 'Review our achievements, financial transparency, and impact metrics from the past year.',
      content: 'Full article content here...',
      author: 'Board of Directors',
      date: '2023-12-20',
      readTime: '10 min read',
      category: 'Reports',
      featured: false,
      image: '/images/blog/annual-report.jpg'
    }
  ];

  const blogCategories = ['All', 'Impact Stories', 'Announcements', 'Success Stories', 'Programs', 'Reports'];
  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  const tabs = [
    { id: 'photos', label: t('photosTab'), icon: Camera },
    { id: 'videos', label: t('videosTab'), icon: Video },
    { id: 'news', label: t('newsTab'), icon: Newspaper },
    { id: 'blog', label: t('blogTab'), icon: BookOpen },
    { id: 'downloads', label: 'Downloads', icon: Download }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              {t('title')}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-4">
              {t('subtitle')}
            </p>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-4xl mx-auto">
              {t('description')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-gray-700'
                }`}
              >
                <tab.icon className="h-5 w-5 mr-2" />
                {tab.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Photos Tab */}
          {activeTab === 'photos' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Photo Gallery</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                  Explore moments that capture the essence of our mission and the impact we create in communities.
                </p>
              </div>
              <PhotoGallery photos={photos} columns={3} />
            </motion.div>
          )}

          {/* Videos Tab */}
          {activeTab === 'videos' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Video Gallery</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                  Watch inspiring stories and documentaries showcasing our impact on education and communities.
                </p>
              </div>
              <VideoPlayer videos={videos} layout="grid" />
            </motion.div>
          )}

          {/* News Tab */}
          {activeTab === 'news' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">News Coverage</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                  Read about our initiatives and impact as covered by leading news organizations.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {news.map((article, index) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
                        <Calendar className="w-4 h-4" />
                        {new Date(article.date).toLocaleDateString()}
                        <span>•</span>
                        <span className="font-medium">{article.source}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                        {article.description}
                      </p>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
                      >
                        Read Full Article
                        <ExternalLink className="ml-1 h-4 w-4" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Blog Tab */}
          {activeTab === 'blog' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('blogTab')}</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                  Latest updates, stories, and insights from MuliaSmarak Foundation
                </p>
              </div>

              {/* Search and Filter Section */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  {/* Search Bar */}
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder={t('searchPlaceholder')}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  {/* Category Filter */}
                  <div className="flex items-center gap-2">
                    <Filter className="w-5 h-5 text-gray-400" />
                    <select className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500">
                      <option value="">{t('allCategories')}</option>
                      {blogCategories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Featured Posts */}
              {featuredPosts.length > 0 && (
                <div className="mb-12">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('featuredPosts')}</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {featuredPosts.map((post, index) => (
                      <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                      >
                        <div className="aspect-video bg-gradient-to-r from-primary-400 to-primary-600 relative">
                          <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                            <span className="text-white text-lg font-semibold">Featured Article</span>
                          </div>
                          <div className="absolute top-4 left-4">
                            <span className="bg-yellow-500 text-white px-2 py-1 rounded text-xs font-medium">
                              Featured
                            </span>
                          </div>
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                            <span className="border border-gray-300 dark:border-gray-600 px-2 py-1 rounded text-xs">{post.category}</span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(post.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {post.readTime}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white hover:text-primary-600 transition-colors mb-3">
                            {post.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 mb-4">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                              <User className="w-4 h-4" />
                              {post.author}
                            </span>
                            <button className="text-primary-600 hover:text-primary-800 font-medium">
                              {t('readMore')}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Regular Posts */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('latestPosts')}</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularPosts.map((post, index) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                    >
                      <div className="aspect-video bg-gradient-to-r from-green-400 to-blue-500 relative">
                        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                          <span className="text-white text-lg font-semibold">Article Image</span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                          <span className="border border-gray-300 dark:border-gray-600 px-2 py-1 rounded text-xs">{post.category}</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(post.date).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white hover:text-primary-600 transition-colors mb-3">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <Clock className="w-4 h-4" />
                            {post.readTime}
                          </span>
                          <button className="text-primary-600 hover:text-primary-800 font-medium">
                            {t('readMore')}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Downloads Tab */}
          {activeTab === 'downloads' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Downloads</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                  Access our reports, brochures, and other resources to learn more about our work and impact.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {downloadResources.map((resource, index) => (
                  <motion.div
                    key={resource.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                          <resource.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {resource.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                          {resource.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-xs font-medium">
                              {resource.type}
                            </span>
                            <span>{resource.size}</span>
                          </div>
                          <motion.a
                            href={resource.url}
                            whileHover={{ scale: 1.05 }}
                            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </motion.a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}