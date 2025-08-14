"use client"

import { motion, useInView } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"



export default function NewArrivals() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const products = [
    {
      id: "1",
      name: "Festivals of Diamonds",
      image: "/images/homepage/arival1.jpg",
      slug: "festivals-of-diamonds",
    },
    {
      id: "2",
      name: "Tales of Mystique",
      image: "/images/homepage/arival2.jpg",
      slug: "tales-of-mystique",
    },
    {
      id: "3",
      name: "Joy of Dressing",
      image: "/images/homepage/arival3.jpg",
      slug: "joy-of-dressing",
    },
    {
      id: "4",
      name: "Pretty in Pink",
      image: "/images/homepage/arival4.jpg",
      slug: "pretty-in-pink",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  }

  return (
    <section ref={sectionRef} className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section - Exact Match */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
        

          {/* Main Title */}
          <motion.h2
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="text-3xl lg:text-4xl font-normal text-teal-500 leading-relaxed"
          >
            New Arrival
          </motion.h2>
            {/* Decorative Lines with Ornament */}
          <div className="flex items-center justify-center mb-8">
            {/* Left Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="h-px bg-gradient-to-r from-transparent to-yellow-400 flex-1 max-w-xs lg:max-w-md"
            />

            {/* Center Ornament */}
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -90 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mx-6 relative"
            >
              {/* Golden Ornamental Design */}
              <div className="w-12 h-8 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-1 bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-300 rounded-full"></div>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-3 h-3 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full border border-yellow-300"></div>
                </div>
                {/* Side decorative elements */}
                <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-1">
                  <div className="w-2 h-2 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full"></div>
                </div>
                <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-1">
                  <div className="w-2 h-2 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full"></div>
                </div>
              </div>
            </motion.div>

            {/* Right Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="h-px bg-gradient-to-l from-transparent to-yellow-400 flex-1 max-w-xs lg:max-w-md"
            />
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{
                y: -8,
                scale: 1.03,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              className="group relative cursor-pointer"
            >
              {/* Product Card */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-gray-50">
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700"
                    />

                    {/* Shine Effect */}
                    <motion.div
                      animate={{
                        x: ["-120%", "120%"],
                        opacity: [0, 0.3, 0],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatDelay: 4,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 pointer-events-none"
                    />

                    {/* Hover Overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 0.1 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-gradient-to-br from-teal-400 to-blue-500 pointer-events-none"
                    />
                  </motion.div>
                </div>

                {/* Product Info */}
                <div className="p-6 text-center">
                  {/* Product Name */}
                  <motion.h3
                    whileHover={{ color: "#0d9488" }}
                    transition={{ duration: 0.2 }}
                    className="text-lg lg:text-xl font-medium text-gray-700 mb-4 group-hover:text-teal-600 transition-colors duration-300"
                  >
                    {product.name}
                  </motion.h3>

                  {/* Explore Link */}
                  <Link href={`/products/${product.slug}`}>
                    <motion.div
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex items-center gap-2 text-gray-500 group-hover:text-teal-600 transition-colors duration-300"
                    >
                      <span className="text-sm font-normal">Explore</span>
                      <ArrowRight className="w-3 h-3" />
                    </motion.div>
                  </Link>
                </div>
              </div>

              {/* Hover Shadow Effect */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{
                  opacity: 0.1,
                  scale: 1.1,
                  transition: { duration: 0.3 },
                }}
                className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-4/5 h-8 bg-teal-500 rounded-full blur-xl pointer-events-none"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Section with Decorative Lines and Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-center"
        >
          {/* Decorative Lines */}
          <div className="flex items-center justify-center mb-8">
            {/* Left Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="h-px bg-gradient-to-r from-transparent to-gray-300 flex-1 max-w-xs lg:max-w-sm"
            />

            {/* View More Button */}
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(45, 212, 191, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              className="mx-8 bg-teal-100 hover:bg-teal-200 text-teal-700 font-medium px-8 py-3 rounded-full transition-all duration-300 shadow-sm hover:shadow-md border border-teal-200/50"
            >
              View More
            </motion.button>

            {/* Right Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="h-px bg-gradient-to-l from-transparent to-gray-300 flex-1 max-w-xs lg:max-w-sm"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
