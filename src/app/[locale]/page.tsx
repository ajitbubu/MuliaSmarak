import React from 'react'
import { Footer } from "@/components/footer"
import Testimonials from "@/components/testimonials"
import HeroSlider from "@/components/hero-slider"
import StatsSection from "@/components/stats-section"
import MissionSection from "@/components/mission-section"
import CTASection from "@/components/cta-section"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useTranslations } from 'next-intl'
import { generateSEO, pageSEO } from '@/lib/seo'

export const metadata = generateSEO(pageSEO.home)

export default function HomePage() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <HeroSlider />

      {/* Stats Section */}
      <StatsSection />

      {/* Mission Section */}
      <MissionSection />

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('testimonials.title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t('testimonials.subtitle')}
            </p>
          </div>
          <Testimonials 
            category="scholarship" 
            limit={3} 
            showNavigation={false}
            variant="default"
          />
          <div className="text-center mt-12">
            <Link
              href="/success-stories"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
            >
              {t('testimonials.viewAll')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </div>
  )
}