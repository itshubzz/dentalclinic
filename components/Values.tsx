'use client'

import { motion } from 'framer-motion'
import { Shield, Heart, Award, Users, Clock, Star } from 'lucide-react'

export default function Values() {
  const values = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Safety First',
      description: 'We prioritize patient safety with strict sterilization protocols and modern safety equipment.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Patient Care',
      description: 'Every patient receives personalized attention and care tailored to their specific needs.',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Excellence',
      description: 'We maintain the highest standards of dental care using advanced technology and techniques.',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Teamwork',
      description: 'Our collaborative approach ensures comprehensive care and better treatment outcomes.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Punctuality',
      description: 'We respect your time with efficient scheduling and minimal waiting periods.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Quality',
      description: 'Continuous improvement and quality assurance in all our dental procedures.',
      color: 'from-orange-500 to-orange-600'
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
            Our Core Values
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            These values guide everything we do and ensure that every patient receives exceptional care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className={`w-20 h-20 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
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
