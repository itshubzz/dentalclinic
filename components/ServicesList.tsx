'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Smile, Shield, Zap, Globe, Sparkles, ArrowRight } from 'lucide-react'

export default function ServicesList() {
  const t = useTranslations('services')

  const services = [
    {
      icon: <Smile className="w-8 h-8" />,
      title: t('prosthodontics.title'),
      description: t('prosthodontics.description'),
      color: 'from-blue-500 to-blue-600',
      features: ['Crowns & Bridges', 'Dentures', 'Veneers', 'Full Mouth Rehabilitation']
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: t('implants.title'),
      description: t('implants.description'),
      color: 'from-green-500 to-green-600',
      features: ['Single Implants', 'Multiple Implants', 'All-on-4', 'Implant Maintenance']
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: t('surgery.title'),
      description: t('surgery.description'),
      color: 'from-purple-500 to-purple-600',
      features: ['Tooth Extraction', 'Wisdom Teeth', 'Gum Surgery', 'Bone Grafting']
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: t('tourism.title'),
      description: t('tourism.description'),
      color: 'from-orange-500 to-orange-600',
      features: ['Treatment Packages', 'Accommodation', 'Transportation', 'Tourist Activities']
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: t('aesthetic.title'),
      description: t('aesthetic.description'),
      color: 'from-pink-500 to-pink-600',
      features: ['Teeth Whitening', 'Smile Design', 'Gum Contouring', 'Composite Bonding']
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="flex items-start space-x-6">
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-dental-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-dental-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                        <span className="text-sm text-dental-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center text-primary-600 font-semibold group-hover:translate-x-1 transition-transform duration-200">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
