'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function GalleryGrid() {
  const t = useTranslations('gallery')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const galleryImages = [
    {
      id: 1,
      category: 'Before & After',
      title: 'Smile Makeover',
      description: 'Complete smile transformation with veneers and whitening',
      image: '/images/gallery/smile-1.jpg',
      placeholder: '😊'
    },
    {
      id: 2,
      category: 'Dental Implants',
      title: 'Single Implant',
      description: 'Single tooth replacement with dental implant',
      image: '/images/gallery/implant-1.jpg',
      placeholder: '🦷'
    },
    {
      id: 3,
      category: 'Prosthodontics',
      title: 'Crown & Bridge',
      description: 'Multiple tooth restoration with crowns and bridge',
      image: '/images/gallery/crown-1.jpg',
      placeholder: '👑'
    },
    {
      id: 4,
      category: 'Before & After',
      title: 'Full Mouth Rehabilitation',
      description: 'Complete oral rehabilitation with implants and prosthetics',
      image: '/images/gallery/rehab-1.jpg',
      placeholder: '✨'
    },
    {
      id: 5,
      category: 'Aesthetic Dentistry',
      title: 'Teeth Whitening',
      description: 'Professional teeth whitening treatment results',
      image: '/images/gallery/whitening-1.jpg',
      placeholder: '⚪'
    },
    {
      id: 6,
      category: 'Dental Implants',
      title: 'All-on-4 Implants',
      description: 'Full arch restoration with All-on-4 implant system',
      image: '/images/gallery/all-on-4-1.jpg',
      placeholder: '🦷'
    }
  ]

  const categories = ['All', 'Before & After', 'Dental Implants', 'Prosthodontics', 'Aesthetic Dentistry']
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory)

  const openModal = (index: number) => {
    setSelectedImage(index)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1)
    }
  }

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
          <p className="text-xl text-dental-600 max-w-3xl mx-auto mb-8">
            {t('description')}
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-dental-700 hover:bg-primary-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onClick={() => openModal(index)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-square bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                  <span className="text-6xl">{image.placeholder}</span>
                </div>
                
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center">
                    <h3 className="text-xl font-bold mb-2">{image.title}</h3>
                    <p className="text-sm">{image.description}</p>
                  </div>
                </div>
                
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {image.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <div className="relative max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={closeModal}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors duration-200"
              >
                <X className="w-8 h-8" />
              </button>
              
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200"
              >
                <ChevronRight className="w-8 h-8" />
              </button>

              <div className="bg-white rounded-2xl overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                  <span className="text-8xl">{filteredImages[selectedImage].placeholder}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-dental-900 mb-2">
                    {filteredImages[selectedImage].title}
                  </h3>
                  <p className="text-dental-600 mb-4">
                    {filteredImages[selectedImage].description}
                  </p>
                  <span className="bg-primary-100 text-primary-600 px-3 py-1 rounded-full text-sm font-semibold">
                    {filteredImages[selectedImage].category}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
