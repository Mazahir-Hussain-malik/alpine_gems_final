"use client"
import { motion } from "framer-motion"
import Image from "next/image"

const GilgitGemsHero = () => {
  return (
    <section className="relative hero_birth_stone min-h-[500px] lg:min-h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
       
        {/* Subtle overlay for better text readability */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full z-10">
        <div className="flex items-center h-full min-h-[500px] lg:min-h-[600px]">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 text-left space-y-6 py-16 lg:py-20">
            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-light text-gray-800 leading-tight tracking-wide">
                DISCOVER OUR LATEST COLLECTION OF
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-light text-gray-800 mt-1 tracking-wide">
                <span className="border-b-2 border-gray-800 pb-1">GILGIT GEMS</span>
              </h2>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="space-y-4 max-w-lg"
            >
              <p className="text-sm lg:text-base text-gray-700 leading-relaxed font-light">
                Each gem is a masterpiece of the mountains, showcasing the raw beauty and brilliance of Gilgit's natural
                treasures. From vibrant rubies and sparkling sapphires to rare emeralds and ancient quartz, our
                collection captures the spirit of the region. Perfect for every style and occasion, these gems are more
                than accessories – they're timeless pieces of nature's art.
              </p>
            </motion.div>

            {/* Shop Now Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="pt-4"
            >
              <button className="bg-black text-white px-6 py-2 text-sm font-medium hover:bg-gray-800 transition-colors duration-300">
                Shop Now →
              </button>
            </motion.div>
          </div>

          {/* Right side is left empty to showcase the gemstone background */}
          <div className="hidden lg:block lg:w-1/2" />
        </div>
      </div>
    </section>
  )
}

export default GilgitGemsHero
