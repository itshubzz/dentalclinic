'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Award, GraduationCap, Briefcase, BookOpen } from 'lucide-react'

export default function BiographyContent() {
  const t = useTranslations('biography')

  const sections = [
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: t('education'),
      content: t('educationText'),
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: t('experience'),
      content: t('experienceText'),
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: t('achievements'),
      content: t('achievementsText'),
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: t('specializations'),
      content: t('specializationsText'),
      color: 'from-purple-500 to-purple-600'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Doctor Image and Basic Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <div className="relative mb-8">
              <div className="aspect-square max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                  <span className="text-8xl">👨‍⚕️</span>
                </div>
              </div>
            </div>
            
            <h2 className="text-3xl font-bold text-dental-900 mb-4">
              {t('subtitle')}
            </h2>
            <p className="text-lg text-dental-600 mb-6 leading-relaxed">
              {t('description')}
            </p>
            
            <div className="bg-primary-50 rounded-xl p-6">
              <h3 className="font-bold text-dental-900 mb-3">Quick Facts</h3>
              <ul className="space-y-2 text-dental-700">
                <li>• 15+ years of experience</li>
                <li>• Specialist in Prosthodontics</li>
                <li>• International training</li>
                <li>• 1000+ successful treatments</li>
                <li>• Multilingual (Albanian, English, Italian, German)</li>
              </ul>
            </div>
          </motion.div>

          {/* Detailed Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-8"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${section.color} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                    {section.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-dental-900 mb-4">
                      {section.title}
                    </h3>
                    <p className="text-dental-600 leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 text-center text-white"
        >
          <h3 className="text-3xl font-bold mb-6">
            Ready to Meet Dr. Bislimi?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Schedule a consultation with our specialist prosthodontist and start your journey to a perfect smile.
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
        </motion.div>
      </div>
    </section>
  )
}
