'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import Image from 'next/image'

const Testimonials = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Sarah & Michael Johnson',
      wedding: 'Garden Wedding - May 2023',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      rating: 5,
      text: 'House of Emotion captured our wedding day beyond our wildest dreams! Every single photo tells a story and brings back the exact emotions we felt in those moments. Their attention to detail and ability to blend into the background while capturing intimate moments is truly remarkable. We couldn\'t be happier with our choice!',
    },
    {
      id: 2,
      name: 'Emily & David Chen',
      wedding: 'Beach Wedding - August 2023',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      rating: 5,
      text: 'From our engagement session to our wedding day, the team at House of Emotion was absolutely phenomenal. They made us feel so comfortable and natural in front of the camera. The photos are not just beautiful - they\'re pieces of art that we\'ll treasure forever. Highly recommend to any couple looking for exceptional photography!',
    },
    {
      id: 3,
      name: 'Jessica & Ryan Martinez',
      wedding: 'Vineyard Wedding - September 2023',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      rating: 5,
      text: 'We were blown away by the creativity and professionalism of House of Emotion. They captured moments we didn\'t even know happened! The lighting, composition, and editing are all top-notch. Our families and friends keep asking who our photographer was because they\'re amazed by the quality. Worth every penny!',
    },
    {
      id: 4,
      name: 'Amanda & James Wilson',
      wedding: 'City Hall Wedding - October 2023',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      rating: 5,
      text: 'Even for our small, intimate ceremony, House of Emotion treated us like we were their only clients. The personal attention and care they put into every shot is evident in the final gallery. They captured the essence of our love story perfectly. We feel so lucky to have found them!',
    },
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    )
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    )
  }

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-br from-primary-blush/30 to-primary-champagne/30">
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
            Client Reviews
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            What Our Couples
            <span className="text-accent-gold"> Say</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Don&apos;t just take our word for it. Here&apos;s what our happy couples have to say 
            about their experience with House of Emotion Photography.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Main Testimonial Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 opacity-10">
              <Quote size={80} className="text-accent-gold" />
            </div>

            <div className="relative z-10">
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-accent-gold text-accent-gold" />
                ))}
              </div>

              {/* Testimonial Text */}
              <motion.blockquote
                key={currentTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-lg md:text-xl text-gray-700 leading-relaxed text-center mb-8 font-light italic"
              >
                &ldquo;{testimonials[currentTestimonial].text}&rdquo;
              </motion.blockquote>

              {/* Client Info */}
              <motion.div
                key={`client-${currentTestimonial}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4"
              >
                <div className="relative w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-accent-gold font-medium">
                    {testimonials[currentTestimonial].wedding}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center space-x-6 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-white shadow-lg text-accent-gold hover:bg-accent-gold hover:text-white transition-all duration-300 transform hover:scale-110"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'bg-accent-gold scale-125'
                      : 'bg-gray-300 hover:bg-accent-gold/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-white shadow-lg text-accent-gold hover:bg-accent-gold hover:text-white transition-all duration-300 transform hover:scale-110"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { number: '500+', label: 'Happy Couples' },
            { number: '5★', label: 'Average Rating' },
            { number: '100%', label: 'Satisfaction Rate' },
            { number: '50+', label: '5-Star Reviews' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="text-center bg-white/70 rounded-xl p-6 backdrop-blur-sm"
            >
              <div className="text-3xl md:text-4xl font-bold text-accent-gold mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-6">
            Ready to create your own unforgettable memories?
          </p>
          <a
            href="#contact"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>Book Your Session</span>
            <Star size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials