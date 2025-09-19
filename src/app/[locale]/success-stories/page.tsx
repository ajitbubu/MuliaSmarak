'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Testimonials from '@/components/testimonials';
import { Footer } from '@/components/footer';

export default function SuccessStoriesPage() {
  const t = useTranslations('successStories');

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
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
              {t('subtitle')}
            </p>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-4xl mx-auto">
              {t('description')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Testimonials 
            showNavigation={true}
            showRatings={true}
            variant="default"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}