'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Users, GraduationCap, Award } from 'lucide-react'

export default function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Supporting underprivileged scholar students across Bellaguntha block, Ganjam District, Odisha
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-center bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="flex justify-center mb-6">
              <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <h3 className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">27+</h3>
            <p className="text-gray-600 dark:text-gray-300 font-medium">Students Supported</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">In 2024</p>
          </motion.div>

          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="flex justify-center mb-6">
              <div className="h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                <GraduationCap className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
            <h3 className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">24</h3>
            <p className="text-gray-600 dark:text-gray-300 font-medium">Schools Covered</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Government High Schools</p>
          </motion.div>

          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="flex justify-center mb-6">
              <div className="h-16 w-16 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                <Award className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <h3 className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">5+</h3>
            <p className="text-gray-600 dark:text-gray-300 font-medium">Years of Impact</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Transforming Lives</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}