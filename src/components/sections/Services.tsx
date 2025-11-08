'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Check, Star, Camera, Heart, Users } from 'lucide-react'

const Services = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const services = [
    {
      icon: Heart,
      name: 'Wedding Photography',
      price: '$2,999',
      duration: 'Full Day Coverage',
      description: 'Complete wedding day documentation from getting ready to reception',
      features: [
        '8-10 hours of coverage',
        '500+ edited high-resolution photos',
        'Online gallery with download rights',
        'Engagement session included',
        '2 photographers for comprehensive coverage',
        'Same-day sneak peek (5-10 photos)',
      ],
      popular: true,
    },
    {
      icon: Camera,
      name: 'Engagement Session',
      price: '$599',
      duration: '1-2 Hours',
      description: 'Intimate photo session to capture your love story before the big day',
      features: [
        '1-2 hours of shooting',
        '50+ edited high-resolution photos',
        'Online gallery with download rights',
        '2-3 location changes',
        'Styling consultation included',
        'Perfect for save-the-dates',
      ],
      popular: false,
    },
    {
      icon: Users,
      name: 'Elopement Package',
      price: '$1,899',
      duration: '4 Hours',
      description: 'Intimate ceremony coverage for smaller celebrations',
      features: [
        '4 hours of coverage',
        '200+ edited high-resolution photos',
        'Online gallery with download rights',
        'Ceremony and portrait sessions',
        'Timeline planning assistance',
        '48-hour sneak peek delivery',
      ],
      popular: false,
    },
  ]

  const addOns = [
    { name: 'Second Photographer', price: '$500' },
    { name: 'Additional Hour', price: '$200' },
    { name: 'Engagement Session', price: '$599' },
    { name: 'Wedding Album (20 pages)', price: '$899' },
    { name: 'USB Drive with All Photos', price: '$150' },
    { name: 'Same-Day Highlight Reel', price: '$400' },
  ]

  return (
    <section id="services" className="section-padding bg-gradient-to-br from-primary-blush/20 to-primary-champagne/20">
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
            Our Services
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Wedding Photography
            <span className="text-accent-gold"> Packages</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Choose the perfect package for your special day. All packages include professional 
            editing, online gallery, and our signature style of romantic, timeless photography.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative bg-white rounded-2xl shadow-xl p-8 border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
                service.popular 
                  ? 'border-accent-gold transform scale-105' 
                  : 'border-gray-100 hover:border-accent-gold/50'
              }`}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-accent-gold text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Star size={16} />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              {/* Service Header */}
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-accent-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 text-accent-gold" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">
                  {service.name}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="text-3xl font-bold text-accent-gold mb-1">
                  {service.price}
                </div>
                <div className="text-sm text-gray-500">{service.duration}</div>
              </div>

              {/* Features List */}
              <div className="space-y-3 mb-8">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-accent-gold mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button className={`w-full py-3 rounded-lg font-medium transition-all duration-300 ${
                service.popular
                  ? 'bg-accent-gold text-white hover:bg-accent-gold/90'
                  : 'bg-gray-900 text-white hover:bg-gray-800'
              }`}>
                Choose Package
              </button>
            </motion.div>
          ))}
        </div>

        {/* Add-ons Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <h3 className="font-serif text-2xl font-bold text-gray-900 text-center mb-8">
            Popular Add-Ons
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {addOns.map((addon, index) => (
              <motion.div
                key={addon.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-accent-gold/50 hover:bg-accent-gold/5 transition-all duration-300"
              >
                <span className="font-medium text-gray-900">{addon.name}</span>
                <span className="text-accent-gold font-bold">{addon.price}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-6">
            Need a custom package or have questions? We&apos;re here to help create the perfect photography experience for your special day.
          </p>
          <a
            href="#contact"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>Get Custom Quote</span>
            <Heart size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Services