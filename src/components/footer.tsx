import Link from "next/link"
import { Heart, Mail, Phone, MapPin } from "lucide-react"
import { useTranslations } from 'next-intl'

export function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-primary-600 to-golden-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">MS</span>
              </div>
              <span className="text-xl font-bold">MuliaSmarak</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              {t('description')}
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Heart className="h-4 w-4 text-red-500" />
              <span>{t('memorial')}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors duration-200">
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link href="/scholarships" className="text-gray-300 hover:text-white transition-colors duration-200">
                  {t('scholarships')}
                </Link>
              </li>
              <li>
                <Link href="/apply" className="text-gray-300 hover:text-white transition-colors duration-200">
                  {t('apply')}
                </Link>
              </li>
              <li>
                <Link href="/success-stories" className="text-gray-300 hover:text-white transition-colors duration-200">
                  {t('successStories')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors duration-200">
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('contactTitle')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-golden-500" />
                <div className="flex flex-col space-y-1">
                  <a 
                    href="mailto:muliasmarak@gmail.com" 
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    muliasmarak@gmail.com
                  </a>
                  <a 
                    href="mailto:info@muliasmarak.org" 
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    info@muliasmarak.org
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-golden-500" />
                <span className="text-gray-300">
                  Bellaguntha, Ganjam District, Odisha
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} MuliaSmarak. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}