'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Award, BookOpen } from 'lucide-react'

export default function Education() {
  const education = [
    {
      degree: 'Doctor of Dental Medicine',
      institution: 'Faculty of Dental Medicine, Skopje',
      year: '2005',
      description: 'Graduated with honors, specializing in prosthodontics and oral rehabilitation.',
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      degree: 'Specialization in Prosthodontics',
      institution: 'International Prosthodontic Institute, Vienna',
      year: '2008',
      description: 'Advanced training in fixed and removable prosthodontics, dental implants, and aesthetic dentistry.',
      icon: <Award className="w-6 h-6" />
    },
    {
      degree: 'Master of Science in Dental Implantology',
      institution: 'European University, Barcelona',
      year: '2012',
      description: 'Comprehensive training in implant surgery, bone grafting, and advanced prosthetic rehabilitation.',
      icon: <BookOpen className="w-6 h-6" />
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
            Education & Training
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            Dr. Bislimi's extensive educational background and continuous professional development ensure the highest quality of care.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`mb-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex flex-col lg:flex-row items-center gap-8`}
            >
              <div className="flex-1">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center text-white">
                      {edu.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-dental-900">{edu.degree}</h3>
                      <p className="text-primary-600 font-semibold">{edu.institution}</p>
                    </div>
                  </div>
                  <p className="text-dental-600 leading-relaxed mb-4">{edu.description}</p>
                  <div className="text-sm text-dental-500 font-medium">{edu.year}</div>
                </div>
              </div>
              
              {index < education.length - 1 && (
                <div className="hidden lg:block w-0.5 h-16 bg-primary-200"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
