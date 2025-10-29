'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight, ArrowLeft } from 'lucide-react'

export default function BeforeAfter() {
  const t = useTranslations('gallery')

  const beforeAfterCases = [
    {
      title: 'Complete Smile Makeover',
      description: 'Full mouth rehabilitation with implants, crowns, and aesthetic treatments',
      before: 'Severe tooth decay and missing teeth affecting function and appearance',
      after: 'Beautiful, functional smile with natural-looking restorations',
      duration: '6 months',
      procedures: ['Dental Implants', 'Crowns & Bridges', 'Teeth Whitening', 'Gum Treatment']
    },
    {
      title: 'Single Tooth Replacement',
      description: 'Missing front tooth restored with dental implant and crown',
      before: 'Missing front tooth causing aesthetic and functional concerns',
      after: 'Seamless restoration that looks and functions like a natural tooth',
      duration: '3 months',
      procedures: ['Dental Implant', 'Custom Crown', 'Gum Shaping']
    },
    {
      title: 'Multiple Tooth Restoration',
      description: 'Several missing teeth replaced with implant-supported bridge',
      before: 'Multiple missing teeth affecting chewing and speech',
      after: 'Full function restored with natural-looking prosthetic teeth',
      duration: '4 months',
      procedures: ['Dental Implants', 'Implant Bridge', 'Bone Grafting']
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
            {t('beforeAfter')}
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            See the amazing transformations we've achieved for our patients. These real cases demonstrate our expertise and commitment to excellence.
          </p>
        </motion.div>

        <div className="space-y-16">
          {beforeAfterCases.map((case_, index) => (
            <motion.div
              key={case_.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-dental-900 mb-4">{case_.title}</h3>
                <p className="text-dental-600 text-lg">{case_.description}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Before */}
                <div className="text-center">
                  <h4 className="text-lg font-semibold text-red-600 mb-4 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Before Treatment
                  </h4>
                  <div className="aspect-square bg-gradient-to-br from-red-100 to-red-200 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-6xl">😞</span>
                  </div>
                  <p className="text-dental-600 text-sm">{case_.before}</p>
                </div>

                {/* After */}
                <div className="text-center">
                  <h4 className="text-lg font-semibold text-green-600 mb-4 flex items-center justify-center">
                    After Treatment
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </h4>
                  <div className="aspect-square bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-6xl">😊</span>
                  </div>
                  <p className="text-dental-600 text-sm">{case_.after}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-primary-50 rounded-xl p-6">
                  <h5 className="font-semibold text-dental-900 mb-3">Treatment Details</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-dental-600">Duration:</span>
                      <span className="font-semibold text-dental-900">{case_.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-dental-600">Procedures:</span>
                      <span className="font-semibold text-dental-900">{case_.procedures.length}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h5 className="font-semibold text-dental-900 mb-3">Procedures Performed</h5>
                  <div className="space-y-1">
                    {case_.procedures.map((procedure, procIndex) => (
                      <div key={procIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                        <span className="text-sm text-dental-700">{procedure}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-6">
              Ready for Your Own Transformation?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Let us help you achieve the smile you've always wanted. Book your consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Book Consultation
              </a>
              <a
                href="tel:+38971208708"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors duration-200"
              >
                Call Now
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
