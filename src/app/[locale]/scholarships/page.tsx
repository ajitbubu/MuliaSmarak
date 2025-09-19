'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Users, CheckCircle, ArrowRight, DollarSign, Clock, FileText } from 'lucide-react';
import Link from 'next/link';

export default function ScholarshipsPage() {
  const t = useTranslations('scholarships');

  const scholarshipPrograms = [
    {
      icon: Award,
      title: t('merit.title'),
      description: t('merit.description'),
      amount: t('merit.amount'),
      duration: t('merit.duration'),
      criteria: t('merit.criteria'),
      color: 'from-blue-600 to-indigo-700'
    },
    {
      icon: Users,
      title: t('need.title'),
      description: t('need.description'),
      amount: t('need.amount'),
      duration: t('need.duration'),
      criteria: t('need.criteria'),
      color: 'from-green-600 to-emerald-700'
    },
    {
      icon: GraduationCap,
      title: t('special.title'),
      description: t('special.description'),
      amount: t('special.amount'),
      duration: t('special.duration'),
      criteria: t('special.criteria'),
      color: 'from-purple-600 to-violet-700'
    }
  ];

  const applicationSteps = [
    {
      step: '1',
      title: t('step1'),
      description: t('step1Desc'),
      icon: FileText
    },
    {
      step: '2',
      title: t('step2'),
      description: t('step2Desc'),
      icon: CheckCircle
    },
    {
      step: '3',
      title: t('step3'),
      description: t('step3Desc'),
      icon: Users
    },
    {
      step: '4',
      title: t('step4'),
      description: t('step4Desc'),
      icon: Award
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
            <p className="text-xl text-gray-600 mb-4 max-w-3xl mx-auto">
              {t('subtitle')}
            </p>
            <p className="text-lg text-gray-500 max-w-4xl mx-auto">
              {t('description')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Eligibility Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {t('eligibilityTitle')}
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              {t('eligibilityDesc')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Scholarship Programs */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('programsTitle')}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {scholarshipPrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-r ${program.color} p-6 text-white`}>
                  <div className="flex items-center mb-4">
                    <program.icon className="w-8 h-8 mr-3" />
                    <h3 className="text-xl font-bold">{program.title}</h3>
                  </div>
                  <p className="text-blue-100">{program.description}</p>
                </div>

                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <DollarSign className="w-5 h-5 text-green-600 mr-3" />
                      <div>
                        <p className="font-semibold text-gray-900">Amount</p>
                        <p className="text-gray-600">{program.amount}</p>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-blue-600 mr-3" />
                      <div>
                        <p className="font-semibold text-gray-900">Duration</p>
                        <p className="text-gray-600">{program.duration}</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-purple-600 mr-3 mt-1" />
                      <div>
                        <p className="font-semibold text-gray-900">Criteria</p>
                        <p className="text-gray-600">{program.criteria}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <Link
                      href="/apply"
                      className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300 font-medium flex items-center justify-center"
                    >
                      {t('applyNow')}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('processTitle')}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {applicationSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center relative"
              >
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {step.step}
                </div>
                <step.icon className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  {step.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
                
                {index < applicationSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-gray-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="text-center mt-12"
          >
            <Link
              href="/apply"
              className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-colors duration-300 font-medium text-lg inline-flex items-center"
            >
              {t('applyNow')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}