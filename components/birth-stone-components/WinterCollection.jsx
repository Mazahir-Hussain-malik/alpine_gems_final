"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import { winter_gems_1 , winter_gems_2, winter_gems_3 } from "../constrants"

const WinterCollection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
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
    <section className="relative py-12 lg:py-16 bg-white overflow-hidden">
      {/* Background Decorative Elements - matching the design */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-8 right-8 w-20 h-20 bg-gray-200 rounded-full opacity-40" />
        <div className="absolute bottom-8 right-16 w-32 h-32 bg-gray-300 rounded-full opacity-30" />
        <div className="absolute top-1/2 right-4 w-16 h-16 bg-gray-200 rounded-full opacity-50" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-800 tracking-[0.15em] mb-6">
              WINTER GEMSTONE COLLECTION
            </h2>
          </motion.div>

          {/* Images Grid */}
          <motion.div variants={containerVariants} className="flex justify-center items-center gap-4 lg:gap-6 mb-8">
            {/* First Image - Necklace */}
            <motion.div variants={itemVariants} className="flex-shrink-0">
              <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-[250px] lg:h-[250px] overflow-hidden shadow-lg">
                <Image
                  src={winter_gems_1}
                  alt="Elegant necklace on woman's neck"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </motion.div>

            {/* Second Image - Hands */}
            <motion.div variants={itemVariants} className="flex-shrink-0">
              <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-[250px] lg:h-[250px] overflow-hidden shadow-lg">
                <Image
                  src={winter_gems_2}
                  alt="Hands displaying gemstones"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </motion.div>

            {/* Third Image - Ring */}
            <motion.div variants={itemVariants} className="flex-shrink-0">
              <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-[250px] lg:h-[250px] overflow-hidden shadow-lg">
                <Image
                  src={winter_gems_3}
                  alt="Hand wearing elegant ring"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Description Text */}
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto mb-8">
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light tracking-wide text-center px-4">
              Embrace the magic of winter with our exquisite gemstone collection, where each piece captures the serene
              beauty and crystalline elegance of the season. From delicate snowflake-inspired designs to bold statement
              pieces that mirror the stark beauty of winter landscapes, our collection offers something special for
              every occasion. Each gemstone is carefully selected for its exceptional quality and unique character,
              ensuring that your winter jewelry not only complements your style but also tells a story of timeless
              elegance and natural wonder.
            </p>
          </motion.div>

          {/* Teal Bottom Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="w-full h-0.5 bg-teal-400 mx-auto"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default WinterCollection
