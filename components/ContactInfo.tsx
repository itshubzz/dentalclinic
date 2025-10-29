'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { MapPin, Phone, Mail, Clock, Calendar, MessageCircle } from 'lucide-react'

export default function ContactInfo() {
  const t = useTranslations('contact')

  const contactMethods = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Visit Our Clinic',
      details: [t('info.address')],
      action: 'Get Directions',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Call Us',
      details: [t('info.phone')],
      action: 'Call Now',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email Us',
      details: [t('info.email')],
      action: 'Send Email',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Working Hours',
      details: [t('info.hours')],
      action: 'Book Appointment',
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
            {t('title')}
          </h2>
          <p className="text-xl text-dental-600 max-w-3xl mx-auto">
            {t('description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${method.color} rounded-xl flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {method.icon}
              </div>
              
              <h3 className="text-xl font-bold text-dental-900 mb-4">
                {method.title}
              </h3>
              
              <div className="space-y-2 mb-6">
                {method.details.map((detail, detailIndex) => (
                  <p key={detailIndex} className="text-dental-600 text-sm">
                    {detail}
                  </p>
                ))}
              </div>
              
              <button className={`w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r ${method.color} hover:opacity-90 transition-opacity duration-200`}>
                {method.action}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Quick Contact Options */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 text-center text-white"
        >
          <h3 className="text-3xl font-bold mb-6">
            Get in Touch Today
          </h3>
          <p className="text-xl mb-8 opacity-90">
            We're here to answer your questions and help you schedule your appointment.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center justify-center space-x-3">
              <Calendar className="w-6 h-6" />
              <div className="text-left">
                <div className="font-semibold">Book Online</div>
                <div className="text-sm opacity-90">24/7 Available</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3">
              <MessageCircle className="w-6 h-6" />
              <div className="text-left">
                <div className="font-semibold">WhatsApp</div>
                <div className="text-sm opacity-90">Quick Response</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3">
              <Phone className="w-6 h-6" />
              <div className="text-left">
                <div className="font-semibold">Emergency</div>
                <div className="text-sm opacity-90">24/7 Support</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
