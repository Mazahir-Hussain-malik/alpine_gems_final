"use client"
import { motion } from "framer-motion"
import Image from "next/image"

const categories = [
  {
    id: 1,
    name: "Ruby Stone (Manik)",
    imageUrl: "/images/homepage/stone1.jpg",
    currentPrice: 599,
    originalPrice: 699,
    href: "/ruby-stone",
  },
  {
    id: 2,
    name: "Coral Stone (Moonga)",
    imageUrl: "/images/homepage/stone2.jpg",
    currentPrice: 599,
    originalPrice: 750,
    href: "/coral-stone",
  },
  {
    id: 3,
    name: "Turquoise Stone (Feroza)",
    imageUrl: "/images/homepage/stone3.png",
    currentPrice: 599,
    originalPrice: 720,
    href: "/turquoise-stone",
  },
  {
    id: 4,
    name: "Ruby Stone (Manik)",
    imageUrl: "/images/homepage/stone4.jpg",
    currentPrice: 599,
    originalPrice: 850,
    href: "/ruby-stone-2",
  },
  {
    id: 5,
    name: "Aquila Specimen",
    imageUrl: "/images/homepage/stone5.jpg",
    currentPrice: 599,
    originalPrice: 699,
    href: "/aquila-specimen",
  },
  {
    id: 6,
    name: "Quartz",
    imageUrl: "/images/homepage/stone6.jpg",
    currentPrice: 599,
    originalPrice: 750,
    href: "/quartz",
  },
  {
    id: 7,
    name: "Pyrite Gemstone",
    imageUrl: "/images/homepage/stone1.jpg",
    currentPrice: 599,
    originalPrice: 720,
    href: "/pyrite-gemstone",
  },
  {
    id: 8,
    name: "Pyrite Specimen (15 Gram)",
    imageUrl: "/images/homepage/stone2.jpg",
    currentPrice: 599,
    originalPrice: 850,
    href: "/pyrite-specimen",
  },
]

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

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

const GemstoneCategories = () => {
  const handleAddToCart = (productName) => {
    console.log(`Added ${productName} to cart`)
    // Add your cart logic here
  }

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-gray-900 mb-4"
          >
            Explore Our Exquisite Collection
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Discover a world of beauty and elegance with our curated selection of gemstones.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={cardVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
                {/* Image Container */}
                <div className="relative aspect-square p-6 bg-gray-50">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    <Image
                      src={category.imageUrl || "/placeholder.svg"}
                      alt={category.name}
                      width={250}
                      height={250}
                      className="object-contain transition-transform duration-500 "
                    />

                    {/* Subtle shine effect on hover */}
                    <motion.div
                      initial={{ x: "-100%", opacity: 0 }}
                      whileHover={{
                        x: ["100%", "200%"],
                        opacity: [0, 0.3, 0],
                      }}
                      transition={{
                        duration: 0.8,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-12 pointer-events-none"
                    />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-3">
                  {/* Product Name */}
                  <h3 className="text-sm font-medium text-gray-800 text-center leading-tight">{category.name}</h3>

                  {/* Price Section */}
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-lg font-bold text-gray-900">${category.currentPrice}</span>
                    <span className="text-sm text-gray-400 line-through">${category.originalPrice}</span>
                    <span className="text-xs text-red-500 font-medium">
                      (${category.originalPrice - category.currentPrice} OFF)
                    </span>
                  </div>

                  {/* Add to Cart Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAddToCart(category.name)}
                    className="w-full py-2 px-4 text-white font-medium rounded-lg shadow-md transition-all duration-200 hover:shadow-lg"
                    style={{ backgroundColor: "#008FAB" }}
                  >
                    Add cart
                  </motion.button>
                </div>

                {/* Hover glow effect */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.05 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-br from-blue-400 to-teal-400 pointer-events-none rounded-2xl"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-center mt-12 flex items-center justify-center gap-[2rem]"
        >
        <div className=" bg-gray-300 h-[2px] md:w-[400px] ssm:w-[200px] w-[50px] "></div>
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 25px rgba(0, 143, 171, 0.25)",
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 text-black font-medium rounded-lg shadow-md transition-all duration-200"
            style={{ backgroundColor: "#B5EBE6B2" }}
          >
            View More Products
          </motion.button>
        <div className=" bg-gray-300 h-[2px] md:w-[400px] ssm:w-[200px] w-[50px] "></div>

        </motion.div>
      </div>
    </div>
  )
}

export default GemstoneCategories
