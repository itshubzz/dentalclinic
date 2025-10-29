'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Team() {
  const teamMembers = [
    {
      name: 'Prof.Ass.Dr. Fuat Bislimi',
      position: 'Specialist Prosthodontist',
      image: '/images/staff/Prof.Ass.Dr_Fuat_Bislimi.jpg',
      description: 'Founder and lead specialist with over 15 years of experience in prosthodontics and dental implants.'
    },
    {
      name: 'Dr. Aleksovska Andrea',
      position: 'Dental Specialist',
      image: '/images/staff/Dr_Aleksovska_Andrea.jpg',
      description: 'Experienced dental specialist focusing on oral surgery and aesthetic dentistry.'
    },
    {
      name: 'Dr. Arbresha Tefiku',
      position: 'Dental Specialist',
      image: '/images/staff/Dr_Arbresha_Tefiku.jpg',
      description: 'Specialized in general dentistry and preventive care with a focus on patient comfort.'
    },
    {
      name: 'Aida Jashari',
      position: 'Dental Nurse',
      image: '/images/staff/nurse_Aida_Jashari.jpg',
      description: 'Certified dental nurse providing excellent patient care and support during treatments.'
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
            Meet Our Team
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            Our experienced team of dental professionals is dedicated to providing you with the highest quality care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative mb-6">
                <div className="aspect-square rounded-xl overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                    <span className="text-6xl">👨‍⚕️</span>
                  </div>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-dental-900 mb-2">
                {member.name}
              </h3>
              <p className="text-primary-600 font-semibold mb-4">
                {member.position}
              </p>
              <p className="text-dental-600 text-sm leading-relaxed">
                {member.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
