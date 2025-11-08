'use client'

import { motion } from 'framer-motion'
import { Heart, Phone, Mail, MapPin, Instagram, Facebook, Camera } from 'lucide-react'
import Link from 'next/link'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ]

  const services = [
    { name: 'Wedding Photography', href: '#services' },
    { name: 'Engagement Sessions', href: '#services' },
    { name: 'Pre-Wedding Shoots', href: '#services' },
    { name: 'Elopement Packages', href: '#services' },
    { name: 'Bridal Portraits', href: '#services' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-accent-gold rounded-full flex items-center justify-center">
                  <Camera className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-accent-gold">
                  House of Emotion
                </h3>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                Capturing life&apos;s most precious moments with elegance and emotion. 
                We specialize in wedding and portrait photography, creating timeless 
                memories that tell your unique love story.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <a 
                  href="tel:+1234567890"
                  className="flex items-center space-x-3 text-gray-300 hover:text-accent-gold transition-colors duration-300"
                >
                  <Phone className="w-5 h-5" />
                  <span>+1 (234) 567-8900</span>
                </a>
                <a 
                  href="mailto:hello@houseofemotion.com"
                  className="flex items-center space-x-3 text-gray-300 hover:text-accent-gold transition-colors duration-300"
                >
                  <Mail className="w-5 h-5" />
                  <span>hello@houseofemotion.com</span>
                </a>
                <div className="flex items-start space-x-3 text-gray-300">
                  <MapPin className="w-5 h-5 mt-0.5" />
                  <div>
                    <div>New York City & Tri-State Area</div>
                    <div className="text-sm text-gray-400">Available for destination weddings</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-accent-gold transition-colors duration-300 block py-1"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold text-lg mb-6">Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.name}>
                    <Link
                      href={service.href}
                      className="text-gray-300 hover:text-accent-gold transition-colors duration-300 block py-1"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Social Media & Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="border-t border-gray-800 mt-12 pt-12"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
              {/* Social Media */}
              <div>
                <h4 className="font-semibold text-lg mb-4 text-center lg:text-left">
                  Follow Our Work
                </h4>
                <div className="flex items-center justify-center lg:justify-start space-x-4">
                  <a
                    href="https://instagram.com/houseofemotion"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:bg-accent-gold hover:text-white transition-all duration-300 transform hover:scale-110"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="https://facebook.com/houseofemotion"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:bg-accent-gold hover:text-white transition-all duration-300 transform hover:scale-110"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="max-w-md w-full">
                <h4 className="font-semibold text-lg mb-4 text-center lg:text-left">
                  Stay Updated
                </h4>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-accent-gold text-white placeholder-gray-400"
                  />
                  <button className="px-6 py-3 bg-accent-gold text-white rounded-r-lg hover:bg-accent-gold/90 transition-colors duration-300 font-medium">
                    Subscribe
                  </button>
                </div>
                <p className="text-gray-400 text-sm mt-2">
                  Get photography tips and special offers
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-400">
              <Heart className="w-4 h-4 text-accent-gold" />
              <span>© {currentYear} House of Emotion Photography. All rights reserved.</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-accent-gold transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-accent-gold transition-colors duration-300">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="hover:text-accent-gold transition-colors duration-300">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer