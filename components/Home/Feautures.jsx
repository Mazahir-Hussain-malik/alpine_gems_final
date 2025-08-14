"use client"

import { motion, useInView } from "framer-motion"
import { Gem, Shield, Star, Headphones, Truck } from "lucide-react"
import { useRef } from "react"

export default function Features() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" })

  const features = [
    {
      icon: Gem,
      title: "2500+ Unique",
      subtitle: "Gems",
    },
    {
      icon: Shield,
      title: "Assured",
      subtitle: "Warranty",
    },
    {
      icon: Star,
      title: "Celebrity",
      subtitle: "Favorite",
    },
    {
      icon: Headphones,
      title: "Video Calling",
      subtitle: "Assistance",
    },
    {
      icon: Truck,
      title: "Shipping",
      subtitle: "Worldwide",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  return (
    <section ref={sectionRef} className="py-12 lg:py-16 bg-gray-50" aria-labelledby="features-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="features-heading" className="sr-only">
          Our Key Features and Services
        </h2>

        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          {/* Simple container with blue border */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-[#F1F0F0] rounded-lg  p-8 lg:p-12"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon

                return (
                  <motion.div key={index} variants={itemVariants} className="flex flex-col items-center text-center">
                    {/* Simple Icon */}
                    <div className="mb-4">
                      <IconComponent className="w-12 h-12 lg:w-14 lg:h-14 text-gray-700" />
                    </div>

                    {/* Text Content */}
                    <div className="space-y-1">
                      <h3 className="text-base lg:text-lg font-semibold text-gray-800 leading-tight">
                        {feature.title}
                      </h3>
                      <p className="text-base lg:text-lg font-semibold text-gray-800 leading-tight">
                        {feature.subtitle}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
