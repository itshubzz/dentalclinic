'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useLocale } from 'next-intl'
import { ArrowRight, Smile, Shield, Zap, Globe, Sparkles } from 'lucide-react'

export default function Services() {
  const t = useTranslations('home')
  const locale = useLocale()

  const services = [
    {
      icon: <Smile className="w-8 h-8" />,
      title: 'Prosthodontics',
      description: 'Advanced prosthetic solutions for restoring function and aesthetics',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Dental Implants',
      description: 'High-quality dental implants for permanent tooth replacement',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Oral Surgery',
      description: 'Safe and advanced surgical procedures for oral health',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Dental Tourism',
      description: 'Special packages combining treatment with vacation',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Aesthetic Dentistry',
      description: 'Beautiful smile makeovers and cosmetic treatments',
      color: 'from-pink-500 to-pink-600'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dental-900 mb-6">
            {t('servicesTitle')}
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            {t('servicesSubtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-dental-900 mb-4">
                {service.title}
              </h3>
              
              <p className="text-dental-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <a
                href={`/${locale}/services`}
                className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold group-hover:translate-x-1 transition-transform duration-200"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href={`/${locale}/services`}
            className="inline-flex items-center space-x-2 bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <span>View All Services</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
