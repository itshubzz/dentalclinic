'use client'

import { motion } from 'framer-motion'
import { Calendar, User, Stethoscope, CheckCircle } from 'lucide-react'

export default function Process() {
  const steps = [
    {
      icon: <Calendar className="w-8 h-8" />,
      title: 'Book Consultation',
      description: 'Schedule your initial consultation to discuss your dental needs and treatment options.',
      step: '01'
    },
    {
      icon: <User className="w-8 h-8" />,
      title: 'Initial Examination',
      description: 'Comprehensive dental examination and assessment of your oral health condition.',
      step: '02'
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: 'Treatment Planning',
      description: 'Personalized treatment plan designed specifically for your dental requirements.',
      step: '03'
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Treatment & Follow-up',
      description: 'Professional treatment delivery with ongoing care and maintenance support.',
      step: '04'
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
            Our Treatment Process
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            We follow a systematic approach to ensure the best possible outcomes for every patient.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-primary-200 z-0">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-primary-200 border-t-2 border-b-2 border-t-transparent border-b-transparent"></div>
                </div>
              )}

              <div className="relative z-10 bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                  {step.icon}
                </div>
                
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-bold text-sm">{step.step}</span>
                </div>
                
                <h3 className="text-xl font-bold text-dental-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-dental-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
