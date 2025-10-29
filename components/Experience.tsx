'use client'

import { motion } from 'framer-motion'
import { Briefcase, Calendar, Users, Award } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      position: 'Founder & Lead Prosthodontist',
      company: 'Dr. Fuati Dental Clinic',
      period: '2009 - Present',
      description: 'Established and leads the premier dental clinic in Kumanovo, specializing in prosthodontics and dental implants.',
      achievements: ['1000+ successful treatments', 'International patient base', 'Modern clinic establishment'],
      icon: <Briefcase className="w-6 h-6" />
    },
    {
      position: 'Senior Prosthodontist',
      company: 'University Dental Clinic, Skopje',
      period: '2005 - 2009',
      description: 'Provided advanced prosthodontic care and mentored junior dentists in complex restorative procedures.',
      achievements: ['Mentored 20+ junior dentists', 'Complex case management', 'Research collaboration'],
      icon: <Users className="w-6 h-6" />
    },
    {
      position: 'Dental Intern',
      company: 'General Hospital, Kumanovo',
      period: '2004 - 2005',
      description: 'Completed comprehensive dental internship with focus on general dentistry and emergency care.',
      achievements: ['Emergency care training', 'General dentistry practice', 'Patient management skills'],
      icon: <Calendar className="w-6 h-6" />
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
            Professional Experience
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            Dr. Bislimi's career spans over 15 years of dedicated service in dental care and prosthodontics.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200 hidden lg:block"></div>
            
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.position}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative mb-12 lg:flex lg:items-start lg:space-x-8"
              >
                {/* Timeline dot */}
                <div className="hidden lg:block absolute left-6 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>
                
                <div className="lg:ml-16 bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 flex-shrink-0">
                      {exp.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-dental-900 mb-1">{exp.position}</h3>
                      <p className="text-primary-600 font-semibold mb-2">{exp.company}</p>
                      <p className="text-dental-500 text-sm">{exp.period}</p>
                    </div>
                  </div>
                  
                  <p className="text-dental-600 mb-4 leading-relaxed">{exp.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-dental-900 mb-2">Key Achievements:</h4>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-center space-x-2 text-dental-600">
                          <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                          <span className="text-sm">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
