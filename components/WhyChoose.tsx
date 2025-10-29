'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { DollarSign, Star, Zap, Globe, Users, Shield } from 'lucide-react'

export default function WhyChoose() {
  const t = useTranslations('dentalTourism')

  const advantages = [
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: t('advantages.cost'),
      description: 'Significantly lower treatment costs compared to Western Europe and North America, without compromising on quality.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: t('advantages.quality'),
      description: 'International standards of care with modern equipment and highly trained dental professionals.',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: t('advantages.technology'),
      description: 'State-of-the-art dental technology including digital imaging, CAD/CAM systems, and laser dentistry.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: t('advantages.experience'),
      description: 'Experienced specialists with international training and continuous professional development.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: t('advantages.tourism'),
      description: 'Rich cultural heritage, beautiful landscapes, and tourist attractions to explore during your stay.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Safety & Security',
      description: 'Safe environment with excellent healthcare infrastructure and friendly, welcoming local community.',
      color: 'from-red-500 to-red-600'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-dental-900 mb-6">
            {t('whyChoose')}
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            Discover why North Macedonia is becoming a top destination for dental tourism.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${advantage.color} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {advantage.icon}
              </div>
              
              <h3 className="text-xl font-bold text-dental-900 mb-4">
                {advantage.title}
              </h3>
              
              <p className="text-dental-600 leading-relaxed">
                {advantage.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 text-center text-white"
        >
          <h3 className="text-3xl font-bold mb-6">
            Ready to Start Your Dental Tourism Journey?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Contact us today to plan your dental treatment and vacation in North Macedonia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Get Free Quote
            </a>
            <a
              href="tel:+38971208708"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors duration-200"
            >
              Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
