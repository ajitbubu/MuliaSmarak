'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Users, Mail } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 dark:from-blue-800 dark:to-purple-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join Us in Transforming Lives Through Education
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Help us provide scholarships and educational support to deserving students in rural Odisha. 
            Every contribution makes a difference in a child's future.
          </p>
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="/donate"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl"
            >
              <Users className="mr-2 h-5 w-5" />
              Support Our Mission
            </a>
            <div className="flex items-center text-blue-100">
              <Mail className="mr-2 h-5 w-5" />
              <span className="text-sm">
                For scholarship applications: <a href="mailto:scholarship@muliasmarak.org" className="underline hover:text-white">scholarship@muliasmarak.org</a>
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}