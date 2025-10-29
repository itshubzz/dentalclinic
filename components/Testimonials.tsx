'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Star, Quote } from 'lucide-react'

export default function Testimonials() {
  const t = useTranslations('home')

  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'London, UK',
      rating: 5,
      text: 'Amazing experience! The dental implant procedure was painless and the results are perfect. The staff was incredibly professional and the clinic is modern and clean.',
      treatment: 'Dental Implants'
    },
    {
      name: 'Marco Rossi',
      location: 'Milan, Italy',
      rating: 5,
      text: 'I came for dental tourism and it exceeded all my expectations. Great treatment, beautiful country, and saved thousands compared to Italy. Highly recommended!',
      treatment: 'Dental Tourism'
    },
    {
      name: 'Anna Müller',
      location: 'Berlin, Germany',
      rating: 5,
      text: 'Dr. Bislimi is a true specialist. The prosthodontic work he did for me is outstanding. The clinic uses the latest technology and the results are amazing.',
      treatment: 'Prosthodontics'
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
          <h2 className="text-4xl md:text-5xl font-bold text-dental-900 mb-6">
            {t('testimonialsTitle')}
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            {t('testimonialsSubtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl p-8 relative group hover:shadow-lg transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-primary-600 absolute top-6 right-6 opacity-20" />
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-dental-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-dental-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-dental-600">
                      {testimonial.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-primary-600">
                      {testimonial.treatment}
                    </p>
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
          <div className="bg-primary-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-8 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-dental-900">4.9</div>
                <div className="flex items-center justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div className="text-sm text-dental-600 mt-1">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-dental-900">1000+</div>
                <div className="text-sm text-dental-600 mt-1">Happy Patients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-dental-900">15+</div>
                <div className="text-sm text-dental-600 mt-1">Years Experience</div>
              </div>
            </div>
            <p className="text-dental-700 font-medium">
              Join thousands of satisfied patients who trust Dr. Fuati Dental Clinic
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
