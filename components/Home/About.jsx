"use client"

import { motion, useInView } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useRef } from "react"
import Image from "next/image"

export default function About() {
  const storyRef = useRef(null)
  const aboutRef = useRef(null)

  const isStoryInView = useInView(storyRef, { once: true, margin: "-100px" })
  const isAboutInView = useInView(aboutRef, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const textVariants = {
    hidden: { opacity: 0, x: -60, y: 30 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  }

  const textVariantsRight = {
    hidden: { opacity: 0, x: 60, y: 30 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  }

  const imageVariantsLeft = {
    hidden: { opacity: 0, scale: 0.8, rotateY: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  }

  const childVariants = {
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
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-32 lg:space-y-40">
        {/* Our Story Section */}
        <motion.section
          ref={storyRef}
          variants={containerVariants}
          initial="hidden"
          animate={isStoryInView ? "visible" : "hidden"}
          className="relative"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text Content - Left Side */}
            <motion.div variants={textVariants} className="space-y-6 lg:space-y-8">
              <motion.h2
                variants={childVariants}
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.2 },
                }}
                className="text-4xl lg:text-5xl  md:text-left text-center xl:text-6xl font-light text-[#008FAB] leading-tight"
              >
                Our Story
                <div className=" w-[170px] md:ml-[3rem] mx-auto h-[2px] bg-yellow-500"> </div>
              </motion.h2>

              <motion.p
                variants={childVariants}
                className="text-gray-600 text-base lg:text-lg leading-relaxed max-w-lg font-light"
              >
                Our story is one of passion, where every diamond is handpicked, every metal is ethically sourced, and
                every design tells a unique story. It's our philosophy. It's our business that creates the spark in
                every precious gemstone.
              </motion.p>

              <motion.div variants={childVariants} className="pt-2">
                <motion.button
                  whileHover={{
                    x: 8,
                    transition: { duration: 0.2, ease: "easeOut" },
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center text-[#008FAB] hover:text-teal-700 font-medium text-lg transition-all duration-300"
                >
                  <span className="mr-3">Read More</span>
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="transform transition-transform duration-200"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Image - Right Side */}
            <motion.div variants={imageVariants} className="relative group">
              <motion.div
                whileHover={{
                  scale: 1.03,
                  rotateY: 3,
                  transition: { duration: 0.4, ease: "easeOut" },
                }}
                className="relative overflow-hidden rounded-3xl shadow-2xl bg-white"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/images/homepage/about.jpg"
                    alt="Beautiful yellow gemstone on white textured fabric"
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-105"
                  />

                  {/* Subtle overlay on hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-teal-500/10"
                  />

                  {/* Animated shine effect */}
                  <motion.div
                    animate={{
                      x: [-200, 600],
                      opacity: [0, 0.4, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 3,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 pointer-events-none"
                  />
                </div>
              </motion.div>

              {/* Floating shadow */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                  opacity: [0.2, 0.05, 0.2],
                  scaleX: [1, 1.1, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-4/5 h-12 bg-black/10 rounded-full blur-2xl"
              />
            </motion.div>
          </div>
        </motion.section>

        {/* About Us Section */}
        <motion.section
          ref={aboutRef}
          variants={containerVariants}
          initial="hidden"
          animate={isAboutInView ? "visible" : "hidden"}
          className="relative"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image - Left Side */}
            <motion.div variants={imageVariantsLeft} className="relative group order-2 lg:order-1">
              <motion.div
                whileHover={{
                  scale: 1.03,
                  rotateY: -3,
                  transition: { duration: 0.4, ease: "easeOut" },
                }}
                className="relative overflow-hidden rounded-3xl shadow-2xl bg-white"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/images/homepage/about.jpg"
                    alt="Elegant yellow gemstone on white textured fabric"
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-105"
                  />

                  {/* Subtle overlay on hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-bl from-yellow-400/10 via-transparent to-teal-500/10"
                  />

                  {/* Animated shine effect - reverse direction */}
                  <motion.div
                    animate={{
                      x: [600, -200],
                      opacity: [0, 0.4, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 3,
                      ease: "easeInOut",
                      delay: 2,
                    }}
                    className="absolute inset-0 bg-gradient-to-l from-transparent via-white/40 to-transparent skew-x-12 pointer-events-none"
                  />
                </div>
              </motion.div>

              {/* Floating shadow */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                  opacity: [0.2, 0.05, 0.2],
                  scaleX: [1, 1.1, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 2.5,
                }}
                className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-4/5 h-12 bg-black/10 rounded-full blur-2xl"
              />
            </motion.div>

            {/* Text Content - Right Side */}
            <motion.div variants={textVariantsRight} className="space-y-6 lg:space-y-8 order-1 lg:order-2">
              <motion.h2
                variants={childVariants}
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.2 },
                }}
                className="text-4xl md:text-left text-center lg:text-5xl xl:text-6xl font-light text-[#008FAB] leading-tight"
              >
                About Us
                <div className=" w-[170px]  md:ml-[3rem] mx-auto h-[2px] bg-yellow-500"> </div>

              </motion.h2>

              <motion.p
                variants={childVariants}
                className="text-gray-600 text-base lg:text-lg leading-relaxed max-w-lg font-light"
              >
                Behind the sparkle and glamour, our brand stands out with its commitment to capturing the essence of
                sophistication in every creation. Each piece is a testament to timeless beauty, meticulously crafted to
                perfection that makes.
              </motion.p>

              <motion.div variants={childVariants} className="pt-2">
                <motion.button
                  whileHover={{
                    x: 8,
                    transition: { duration: 0.2, ease: "easeOut" },
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center text-[#008FAB] hover:text-teal-700 font-medium text-lg transition-all duration-300"
                >
                  <span className="mr-3">Read More</span>
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="transform transition-transform duration-200"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  )
}
