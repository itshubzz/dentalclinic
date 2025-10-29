'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Check, Star, Crown, Diamond } from 'lucide-react'

export default function Packages() {
  const t = useTranslations('dentalTourism')

  const packages = [
    {
      name: t('packages.basic.title'),
      description: t('packages.basic.description'),
      price: '€299',
      duration: '3-5 days',
      icon: <Check className="w-6 h-6" />,
      color: 'from-green-500 to-green-600',
      features: [
        'Initial consultation',
        'Dental cleaning',
        'Basic fillings',
        'X-rays included',
        'Follow-up care',
        'Multilingual support'
      ],
      popular: false
    },
    {
      name: t('packages.premium.title'),
      description: t('packages.premium.description'),
      price: '€899',
      duration: '7-10 days',
      icon: <Star className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
      features: [
        'Everything in Basic',
        'Dental implants (1-2)',
        'Crowns or bridges',
        'Digital impressions',
        'Airport transfers',
        'Hotel recommendations',
        'Tourist activities',
        '24/7 support'
      ],
      popular: true
    },
    {
      name: t('packages.luxury.title'),
      description: t('packages.luxury.description'),
      price: '€1,599',
      duration: '10-14 days',
      icon: <Crown className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600',
      features: [
        'Everything in Premium',
        'Full mouth rehabilitation',
        'Aesthetic treatments',
        'Luxury accommodation',
        'Private transfers',
        'Personal tour guide',
        'Spa treatments',
        'Fine dining experiences',
        'Concierge service'
      ],
      popular: false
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
          <h2 className="text-4xl font-bold text-dental-900 mb-6">
            {t('packages.title')}
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            Choose the perfect package for your dental tourism needs. All packages include accommodation assistance and tourist activities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                pkg.popular ? 'ring-2 ring-primary-500 scale-105' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-2">
                    <Diamond className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`w-16 h-16 bg-gradient-to-r ${pkg.color} rounded-xl flex items-center justify-center text-white mx-auto mb-4`}>
                  {pkg.icon}
                </div>
                <h3 className="text-2xl font-bold text-dental-900 mb-2">
                  {pkg.name}
                </h3>
                <p className="text-dental-600 mb-4">
                  {pkg.description}
                </p>
                <div className="text-4xl font-bold text-dental-900 mb-2">
                  {pkg.price}
                </div>
                <div className="text-dental-600">
                  {pkg.duration}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-dental-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-lg font-semibold transition-all duration-300 ${
                pkg.popular
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white'
              }`}>
                Choose Package
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-dental-900 mb-4">
              Custom Packages Available
            </h3>
            <p className="text-dental-600 mb-6">
              Don't see exactly what you need? We can create a custom package tailored to your specific requirements and budget.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center space-x-2 bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200"
            >
              <span>Request Custom Package</span>
              <Check className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
