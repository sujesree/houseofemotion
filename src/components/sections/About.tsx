'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { Award, Users, Camera, Heart } from 'lucide-react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const stats = [
    { icon: Camera, number: '500+', label: 'Weddings Captured' },
    { icon: Heart, number: '1000+', label: 'Happy Couples' },
    { icon: Users, number: '5+', label: 'Years Experience' },
    { icon: Award, number: '10+', label: 'Awards Won' },
  ]

  return (
    <section id="about" className="section-padding bg-primary-ivory">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Section */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80"
                  alt="About Us - Wedding Photographer"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl border border-primary-blush"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-gold mb-1">500+</div>
                  <div className="text-sm text-gray-600">Weddings Captured</div>
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -top-4 -left-4 w-24 h-24 bg-accent-gold/10 rounded-full"
              ></motion.div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Subtitle */}
            <div className="text-accent-gold font-medium tracking-wide uppercase text-sm">
              About Us
            </div>

            {/* Main Heading */}
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              Crafting Timeless Stories Through
              <span className="text-accent-gold"> Photography</span>
            </h2>

            {/* Description */}
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Welcome to House of Emotion, where every photograph tells a unique love story. 
                We are passionate wedding and portrait photographers dedicated to capturing the 
                authentic emotions and intimate moments that make your special day unforgettable.
              </p>
              <p>
                With over 5 years of experience and hundreds of weddings captured, we blend 
                artistic vision with technical excellence to create stunning, timeless images 
                that you&apos;ll treasure for a lifetime.
              </p>
              <p>
                Our approach is personal, professional, and unobtrusive, allowing you to enjoy 
                your celebration while we document every precious moment with care and creativity.
              </p>
            </div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 gap-4 pt-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="text-center p-4 rounded-lg bg-white shadow-md border border-primary-blush/30"
                >
                  <stat.icon className="w-8 h-8 text-accent-gold mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              className="pt-4"
            >
              <a
                href="#contact"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <span>Let&apos;s Work Together</span>
                <Heart size={18} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About