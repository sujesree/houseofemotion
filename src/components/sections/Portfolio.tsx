'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

const Portfolio = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightboxImage, setLightboxImage] = useState<number | null>(null)

  const categories = ['All', 'Wedding', 'Engagement', 'Pre-Wedding', 'Reception']

  const portfolioImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Wedding',
      title: 'Romantic Garden Wedding',
      description: 'Beautiful outdoor ceremony in a botanical garden',
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Engagement',
      title: 'City Engagement Session',
      description: 'Urban love story captured in downtown',
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Wedding',
      title: 'Elegant Church Ceremony',
      description: 'Traditional wedding in historic church',
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Pre-Wedding',
      title: 'Beach Pre-Wedding',
      description: 'Sunset photoshoot by the ocean',
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Reception',
      title: 'Reception Dancing',
      description: 'First dance under twinkling lights',
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Wedding',
      title: 'Destination Wedding',
      description: 'Intimate ceremony in Tuscany',
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1605372736412-e0b5241b5594?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Engagement',
      title: 'Park Engagement',
      description: 'Casual couple session in Central Park',
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Pre-Wedding',
      title: 'Mountain Adventure',
      description: 'Adventurous couple in the mountains',
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Reception',
      title: 'Garden Party Reception',
      description: 'Outdoor celebration with fairy lights',
    },
  ]

  const filteredImages = selectedCategory === 'All' 
    ? portfolioImages 
    : portfolioImages.filter(img => img.category === selectedCategory)

  const handlePrevImage = () => {
    if (lightboxImage === null) return
    const currentIndex = filteredImages.findIndex(img => img.id === lightboxImage)
    const prevIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1
    setLightboxImage(filteredImages[prevIndex].id)
  }

  const handleNextImage = () => {
    if (lightboxImage === null) return
    const currentIndex = filteredImages.findIndex(img => img.id === lightboxImage)
    const nextIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1
    setLightboxImage(filteredImages[nextIndex].id)
  }

  const currentImage = filteredImages.find(img => img.id === lightboxImage)

  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="text-accent-gold font-medium tracking-wide uppercase text-sm mb-4">
            Our Work
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Portfolio
            <span className="text-accent-gold"> Gallery</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Browse through our collection of beautiful moments we&apos;ve captured for couples 
            just like you. Each image tells a unique love story.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-accent-gold text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-accent-gold/10 hover:text-accent-gold'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative aspect-square overflow-hidden rounded-xl shadow-lg cursor-pointer"
                onClick={() => setLightboxImage(image.id)}
              >
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white p-4">
                    <ZoomIn className="w-8 h-8 mx-auto mb-2" />
                    <h3 className="font-serif text-lg font-semibold mb-1">{image.title}</h3>
                    <p className="text-sm opacity-90">{image.description}</p>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-accent-gold text-white px-3 py-1 rounded-full text-xs font-medium">
                  {image.category}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <button className="btn-secondary">
            View Complete Gallery
          </button>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors duration-200"
            >
              <X size={24} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                handlePrevImage()
              }}
              className="absolute left-4 z-10 p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors duration-200"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation()
                handleNextImage()
              }}
              className="absolute right-4 z-10 p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors duration-200"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[80vh] w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={currentImage.src}
                alt={currentImage.title}
                fill
                className="object-contain"
                sizes="100vw"
              />

              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <h3 className="font-serif text-xl font-semibold text-white mb-1">
                  {currentImage.title}
                </h3>
                <p className="text-gray-300">{currentImage.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Portfolio