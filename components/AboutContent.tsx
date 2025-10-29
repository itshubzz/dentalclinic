'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Heart, Target, Award, Users } from 'lucide-react'

export default function AboutContent() {
  const t = useTranslations('about')

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: t('mission'),
      description: t('missionText'),
      color: 'from-red-500 to-red-600'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: t('vision'),
      description: t('visionText'),
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: t('values'),
      description: t('valuesText'),
      color: 'from-green-500 to-green-600'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-dental-900 mb-6">
              Our Story
            </h2>
            <p className="text-lg text-dental-600 mb-6 leading-relaxed">
              Founded by Prof.Ass.Dr. Fuat Bislimi, our dental clinic has been serving 
              patients in Kumanovo and beyond for over 15 years. We combine traditional 
              dental care with modern technology to provide exceptional results.
            </p>
            <p className="text-lg text-dental-600 leading-relaxed">
              Our commitment to excellence and patient satisfaction has made us a trusted 
              destination for both local patients and international visitors seeking 
              high-quality dental care.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-6xl">🦷</span>
                </div>
                <h3 className="text-2xl font-bold text-dental-900 mb-2">
                  Modern Clinic
                </h3>
                <p className="text-dental-700">
                  State-of-the-art equipment and technology
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className={`w-20 h-20 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center text-white mx-auto mb-6`}>
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-dental-900 mb-4">
                {value.title}
              </h3>
              <p className="text-dental-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
