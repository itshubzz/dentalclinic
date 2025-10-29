'use client'

import { motion } from 'framer-motion'
import { Trophy, BookOpen, Users, Globe } from 'lucide-react'

export default function Achievements() {
  const achievements = [
    {
      category: 'Publications',
      icon: <BookOpen className="w-8 h-8" />,
      items: [
        '15+ scientific articles in international journals',
        'Co-author of "Advanced Prosthodontic Techniques"',
        'Regular contributor to Dental Practice Magazine',
        'Speaker at 20+ international conferences'
      ],
      color: 'from-blue-500 to-blue-600'
    },
    {
      category: 'Awards & Recognition',
      icon: <Trophy className="w-8 h-8" />,
      items: [
        'Best Prosthodontist 2023 - North Macedonia Dental Association',
        'Excellence in Patient Care Award 2022',
        'International Prosthodontic Society Member',
        'European Association of Prosthodontists Fellow'
      ],
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      category: 'Professional Memberships',
      icon: <Users className="w-8 h-8" />,
      items: [
        'International Association of Dental Implantology',
        'European Prosthodontic Association',
        'American College of Prosthodontists',
        'North Macedonia Dental Chamber'
      ],
      color: 'from-green-500 to-green-600'
    },
    {
      category: 'International Experience',
      icon: <Globe className="w-8 h-8" />,
      items: [
        'Training in Vienna, Austria',
        'Fellowship in Barcelona, Spain',
        'Clinical rotations in Germany',
        'International patient consultations'
      ],
      color: 'from-purple-500 to-purple-600'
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
            Achievements & Recognition
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            Dr. Bislimi's dedication to excellence has earned him recognition both nationally and internationally.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-xl flex items-center justify-center text-white`}>
                  {achievement.icon}
                </div>
                <h3 className="text-xl font-bold text-dental-900">{achievement.category}</h3>
              </div>
              
              <ul className="space-y-3">
                {achievement.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-dental-700">{item}</span>
                  </li>
                ))}
              </ul>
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
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-6">
              Trusted by Patients Worldwide
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">1000+</div>
                <div className="text-primary-200">Happy Patients</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">15+</div>
                <div className="text-primary-200">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">50+</div>
                <div className="text-primary-200">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">4.9/5</div>
                <div className="text-primary-200">Patient Rating</div>
              </div>
            </div>
            <p className="text-xl opacity-90">
              Experience the difference that expertise, dedication, and international recognition can make in your dental care.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
