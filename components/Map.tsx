'use client'

import { motion } from 'framer-motion'
import { MapPin, Navigation, Clock, Phone } from 'lucide-react'

export default function Map() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl p-8 shadow-lg"
    >
      <h3 className="text-2xl font-bold text-dental-900 mb-6">
        Find Us
      </h3>
      
      {/* Google Maps Embed */}
      <div className="relative rounded-xl overflow-hidden mb-6">
        <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-primary-600 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-dental-900 mb-2">Interactive Map</h4>
            <p className="text-dental-600 mb-4">
              Boris Kidric 49, Kumanovo 1300, North Macedonia
            </p>
            <a
              href="https://maps.google.com/?q=Boris+Kidric+49,+Kumanovo+1300,+North+Macedonia"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200"
            >
              <Navigation className="w-5 h-5" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>
      </div>

      {/* Location Details */}
      <div className="space-y-4">
        <div className="flex items-start space-x-4">
          <MapPin className="w-6 h-6 text-primary-600 mt-1" />
          <div>
            <h4 className="font-semibold text-dental-900 mb-1">Address</h4>
            <p className="text-dental-600 text-sm">
              Boris Kidric 49<br />
              Kumanovo 1300<br />
              North Macedonia
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <Clock className="w-6 h-6 text-primary-600 mt-1" />
          <div>
            <h4 className="font-semibold text-dental-900 mb-1">Working Hours</h4>
            <p className="text-dental-600 text-sm">
              Monday - Friday: 08:00 - 18:00<br />
              Saturday: 09:00 - 14:00<br />
              Sunday: Closed
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <Phone className="w-6 h-6 text-primary-600 mt-1" />
          <div>
            <h4 className="font-semibold text-dental-900 mb-1">Emergency Contact</h4>
            <p className="text-dental-600 text-sm">
              +389(0)71208708<br />
              Available 24/7 for emergencies
            </p>
          </div>
        </div>
      </div>

      {/* Directions */}
      <div className="mt-8 p-6 bg-gray-50 rounded-xl">
        <h4 className="font-semibold text-dental-900 mb-4">How to Reach Us</h4>
        <div className="space-y-3 text-sm text-dental-600">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">1</div>
            <p>From Skopje Airport: Take the E-75 highway north towards Kumanovo (45 minutes)</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">2</div>
            <p>From Kumanovo city center: Follow Boris Kidric street to number 49</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">3</div>
            <p>Look for our modern dental clinic building with our logo</p>
          </div>
        </div>
      </div>

      {/* Parking Info */}
      <div className="mt-6 p-4 bg-primary-50 rounded-xl">
        <h5 className="font-semibold text-dental-900 mb-2">Parking Information</h5>
        <p className="text-sm text-dental-600">
          Free parking available in front of the clinic. Additional parking spaces available in the nearby public parking lot.
        </p>
      </div>
    </motion.div>
  )
}
