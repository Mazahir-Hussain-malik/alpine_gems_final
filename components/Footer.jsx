"use client"


import { motion } from "framer-motion"
import { Facebook, Instagram, Twitter, PinIcon as Pinterest, Youtube, Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function Footer() {
  const [email, setEmail] = useState("")
  const [hoveredLink, setHoveredLink] = useState(null)

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Birthstone", href: "/birthstone" },
    { name: "Gemstone", href: "/gemstone" },
    { name: "About Us", href: "/about" },
    { name: "Contact us", href: "/contact" },
  ]

  const legalLinks = [
    { name: "Terms & Conditions", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "FAQs", href: "/faqs" },
    { name: "Customer Support", href: "/support" },
    { name: "Franchise Enquiry", href: "/franchise" },
    { name: "Our Certifications", href: "/certifications" },
  ]

  const orderLinks = [
    { name: "Shipping Policy", href: "/shipping" },
    { name: "Return Policy", href: "/returns" },
    { name: "Cancellation Policy", href: "/cancellation" },
    { name: "Track Order", href: "/track" },
    { name: "Check Order Status", href: "/order-status" },
  ]

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com", color: "hover:text-blue-500" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com", color: "hover:text-pink-500" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com", color: "hover:text-blue-400" },
    { name: "Pinterest", icon: Pinterest, href: "https://pinterest.com", color: "hover:text-red-500" },
    { name: "YouTube", icon: Youtube, href: "https://youtube.com", color: "hover:text-red-600" },
  ]

  const handleSubscribe = (e) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log("Subscribing email:", email)
    setEmail("")
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <footer className="bg-white text-gray-900">
      {/* Top Border */}
      <div className="h-1 bg-gradient-to-r from-teal-300 via-cyan-300 to-teal-300"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12"
        >
          {/* Logo Section */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }} className="cursor-pointer">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Logo</h3>
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link href={link.href}>
                    <motion.span
                      whileHover={{ x: 5, color: "#14b8a6" }}
                      transition={{ duration: 0.2 }}
                      onHoverStart={() => setHoveredLink(link.name)}
                      onHoverEnd={() => setHoveredLink(null)}
                      className="text-gray-600 hover:text-teal-600 transition-colors duration-200 cursor-pointer block"
                    >
                      {link.name}
                      {hoveredLink === link.name && (
                        <motion.div
                          layoutId="linkUnderline"
                          className="h-0.5 bg-teal-500 mt-1"
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 0.2 }}
                        />
                      )}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link href={link.href}>
                    <motion.span
                      whileHover={{ x: 5, color: "#14b8a6" }}
                      transition={{ duration: 0.2 }}
                      className="text-gray-600 hover:text-teal-600 transition-colors duration-200 cursor-pointer block"
                    >
                      {link.name}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Order */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Order</h3>
            <ul className="space-y-3">
              {orderLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link href={link.href}>
                    <motion.span
                      whileHover={{ x: 5, color: "#14b8a6" }}
                      transition={{ duration: 0.2 }}
                      className="text-gray-600 hover:text-teal-600 transition-colors duration-200 cursor-pointer block"
                    >
                      {link.name}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Contact</h3>
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="flex items-start gap-3"
              >
                <MapPin className="w-5 h-5 text-teal-500 mt-1 flex-shrink-0" />
                <div className="text-gray-600">
                  <p className="font-medium text-gray-900">XYZ Gems Pvt. Ltd.</p>
                  <p className="text-sm">56 W, Broadway Street, Park Avenue,</p>
                  <p className="text-sm">Gilgit, Pakistan - 056</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, color: "#14b8a6" }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3 cursor-pointer"
              >
                <Phone className="w-5 h-5 text-teal-500" />
                <span className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                  +1 (226) 152-4722
                </span>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, color: "#14b8a6" }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3 cursor-pointer"
              >
                <Phone className="w-5 h-5 text-teal-500" />
                <span className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                  +315 652 415 452
                </span>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, color: "#14b8a6" }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3 cursor-pointer"
              >
                <Mail className="w-5 h-5 text-teal-500" />
                <span className="text-gray-600 hover:text-teal-600 transition-colors duration-200">
                  info@xyzgems.com
                </span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-200"
        >
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            {/* Newsletter Subscription */}
            <div className="flex-1 max-w-md">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Subscribe for our daily Offers & News later</h4>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                  required
                />
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "#0f766e" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  type="submit"
                  className="px-6 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium transition-colors duration-200"
                >
                  Subscribe
                </motion.button>
              </form>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className={`p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-all duration-200 text-gray-600 ${social.color}`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <p className="text-gray-500 text-sm">© XYZGems Pvt.Ltd</p>
          </motion.div>
        </motion.div>
      </div>
      <div className=" w-full h-[30px] bg-[#B5EBE6]"></div>
    </footer>
  )
}
