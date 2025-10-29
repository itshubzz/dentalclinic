'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Plane, MapPin, Clock, DollarSign } from 'lucide-react'

export default function TourismHero() {
  const t = useTranslations('dentalTourism')

  const highlights = [
    {
      icon: <DollarSign className="w-6 h-6" />,
      text: 'Save up to 70%',
      description: 'Compared to Western Europe'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      text: 'Same Day Treatment',
      description: 'No waiting lists'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      text: 'Beautiful Location',
      description: 'Explore North Macedonia'
    },
    {
      icon: <Plane className="w-6 h-6" />,
      text: 'Easy Access',
      description: 'Direct flights available'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dental-900 mb-6">
              {t('title')}
            </h2>
            <p className="text-lg text-dental-600 mb-8 leading-relaxed">
              {t('description')}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.text}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl shadow-lg"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white">
                      {highlight.icon}
                    </div>
                    <span className="font-bold text-dental-900">{highlight.text}</span>
                  </div>
                  <p className="text-sm text-dental-600">{highlight.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-lg"
            >
              <h3 className="font-bold text-dental-900 mb-3">Why Choose North Macedonia?</h3>
              <ul className="space-y-2 text-dental-600">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>EU-compatible dental standards</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Multilingual support (Albanian, English, Italian, German)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Rich cultural heritage and beautiful landscapes</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Easy visa requirements for EU citizens</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-primary-200 to-primary-300 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <span className="text-primary-600 text-6xl">✈️</span>
                </div>
                <h3 className="text-2xl font-bold text-dental-900 mb-2">
                  Dental Tourism
                </h3>
                <p className="text-dental-700">
                  Treatment + Vacation
                </p>
              </div>
            </div>

            {/* Floating Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-dental-900 text-lg">70%</p>
                  <p className="text-sm text-dental-600">Cost Savings</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="absolute -top-6 -right-6 bg-white p-6 rounded-xl shadow-lg"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-dental-900 text-lg">24h</p>
                  <p className="text-sm text-dental-600">Response Time</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
