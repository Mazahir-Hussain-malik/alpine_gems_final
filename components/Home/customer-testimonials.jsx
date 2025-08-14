"use client"

import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { useRef } from "react"



export default function CustomerTestimonials() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const testimonials = [
    {
      id: "1",
      name: "Joseph",
      location: "Australia",
      image: "/images/homepage/testimonials1.jpg",
      quote: "I love the designs which are original, beautiful, simple, universal and elegant.",
    },
    {
      id: "2",
      name: "Laura",
      location: "France",
      image: "/images/homepage/testimonials2.jpg",
      quote: "Absolutely love the ring that Lilian made for me.",
    },
    {
      id: "3",
      name: "Sarrah",
      location: "NY",
      image: "/images/homepage/testimonials3.jpg",
      quote: "I love Lilian's jewelry. It is so different to anything I can get in New York.",
    },
    {
      id: "4",
      name: "Maria",
      location: "Russia",
      image: "/images/homepage/testimonials4.jpg",
      quote: "MAGIC! This is the first word that came to my mind when I opened my delivery.",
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
            Customers Love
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

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              whileHover={{
                y: -8,
                scale: 1.03,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              className="group relative cursor-pointer"
            >
              {/* Testimonial Card */}
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-200 rounded-3xl p-6 lg:p-8 hover:border-teal-300 transition-all duration-300 shadow-sm hover:shadow-lg">
                {/* Profile Image */}
                <div className="flex justify-center mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="relative"
                  >
                    <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden border-3 border-white shadow-lg">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={`${testimonial.name} from ${testimonial.location}`}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Floating ring effect */}
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: index * 0.5,
                      }}
                      className="absolute inset-0 rounded-full border-2 border-teal-300 pointer-events-none"
                    />
                  </motion.div>
                </div>

                {/* Customer Name and Location */}
                <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }} className="text-center mb-4">
                  <h3 className="text-lg lg:text-xl font-semibold text-gray-800 group-hover:text-teal-700 transition-colors duration-300">
                    {testimonial.name} - {testimonial.location}
                  </h3>
                </motion.div>

                {/* Quote */}
                <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }} className="text-center">
                  <p className="text-sm lg:text-base text-gray-600 leading-relaxed italic group-hover:text-gray-700 transition-colors duration-300">
                    "{testimonial.quote}"
                  </p>
                </motion.div>

                {/* Quote marks decoration */}
                <div className="absolute top-4 left-4 text-teal-200 text-2xl font-serif opacity-50">"</div>
                <div className="absolute bottom-4 right-4 text-teal-200 text-2xl font-serif opacity-50 rotate-180">
                  "
                </div>
              </div>

              {/* Hover Glow Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-3xl pointer-events-none"
              />

              {/* Floating Shadow */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{
                  opacity: 0.15,
                  scale: 1.1,
                  transition: { duration: 0.3 },
                }}
                className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-4/5 h-8 bg-teal-400 rounded-full blur-xl pointer-events-none"
              />

              {/* Sparkle effects on hover */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 pointer-events-none"
              >
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-teal-400 rounded-full"
                    style={{
                      left: `${20 + i * 30}%`,
                      top: `${15 + i * 20}%`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.3,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
