"use client";

import React from 'react';
import { motion } from 'framer-motion';


const Hero = () => {
     const gemstones = [
    { src: "/placeholder.svg?height=120&width=120", alt: "Purple Gemstone", color: "from-purple-600 to-purple-800" },
    { src: "/placeholder.svg?height=140&width=140", alt: "Orange Gemstone", color: "from-orange-500 to-red-600" },
    { src: "/placeholder.svg?height=160&width=160", alt: "Red Gemstone", color: "from-red-500 to-red-700" },
    { src: "/placeholder.svg?height=140&width=140", alt: "Blue Gemstone", color: "from-blue-400 to-blue-600" },
    { src: "/placeholder.svg?height=120&width=120", alt: "Clear Gemstone", color: "from-gray-200 to-gray-400" },
  ]
  return (
      <section className="relative hero min-h-[600px] lg:min-h-[600px] xl:min-h-[488px] bg-gradient-to-br from-slate-800 via-teal-800 to-slate-900 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex flex-col justify-center items-center text-center h-full py-20 lg:py-32">
            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-3xl xl:text-5xl  text-white mb-8 lg:mb-12 leading-tight "
            >
            here Beauty Meets Healing – Explore Gilgit's Gemstones
             
            </motion.h1>

            {/* Shop Now Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              className=" bg-[#B5EBE6] my-[4rem]   w-[165px] h-[54px]  rounded-[10px] text-lg lg:text-xl shadow-2xl shadow-[#00000040] transition-all duration-300  "
            >
              Shop Now
            </motion.button>
          </div>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, -100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </section>
  )
}

export default Hero