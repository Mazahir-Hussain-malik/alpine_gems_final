"use client"

import { motion } from "framer-motion"
import {  ArrowRight } from "lucide-react"
import Image from "next/image"

export default function ProductGrid() {
  const products = [
    {
      id: "1",
      name: "Tourmaline Gemstones",
      image: "/images/homepage/product1.jpg",
      currentPrice: 599,
      originalPrice: 699,
      discount: 100,
      slug: "tourmaline-gemstones",
    },
    {
      id: "2",
      name: "Topaz minerals",
      image: "/images/homepage/product2.png",
      currentPrice: 249,
      originalPrice: 299,
      discount: 50,
      slug: "topaz-minerals",
    },
    {
      id: "3",
      name: "Aquamarine Minerals",
      image: "/images/homepage/product3.png",
      currentPrice: 999,
      originalPrice: 1199,
      discount: 200,
      slug: "aquamarine-minerals",
    },
    {
      id: "4",
      name: "Tourmaline Minerals",
      image: "/images/homepage/product4.png",
      currentPrice: 1099,
      originalPrice: 1249,
      discount: 150,
      slug: "tourmaline-minerals",
    },
  ]

  const handleWhatsAppChat = (productName) => {
    const message = encodeURIComponent(`Hi! I'm interested in the ${productName}. Can you provide more details?`)
    const whatsappUrl = `https://wa.me/1234567890?text=${message}`
    window.open(whatsappUrl, "_blank")
  }

  const handleBuyNow = (productName) => {
    // Add your buy now logic here
    console.log(`Buy now clicked for ${productName}`)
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

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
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

  return (
    <section className="min-h-[600px] flex flex-col justify-center items-center py-12">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto lg:gap-8 mb-12"
      >
        {products.map((product) => (
          <motion.div
            key={product.id}
            variants={cardVariants}
            className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
          >
            {/* Product Image Container */}
            <div className="relative aspect-square bg-white overflow-hidden rounded-t-xl">
              <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-contain" />
            </div>

            {/* Product Info */}
            <div className="px-6 pb-6 space-y-4">
              {/* Product Name */}
              <h3 className="text-base font-normal text-gray-800 leading-tight">{product.name}</h3>

              {/* Price Section */}
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xl font-bold text-gray-900">${product.currentPrice}</span>
                <span className="text-base text-gray-400 line-through">${product.originalPrice}</span>
                <span className="text-sm font-medium text-red-500">(${product.discount} Off)</span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                {/* Buy Now Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleBuyNow(product.name)}
                  className="flex-1 px-4 py-2 text-white font-medium rounded-lg shadow-md transition-colors duration-200"
                  style={{ backgroundColor: "#008FAB" }}
                >
                  Buy Now
                </motion.button>

               
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>


            
      {/* Explore More Button */}

      <div className=" flex justify-center gap-[2rem] items-center">
      <div className=" md:w-[400px] sm:w-[250px] w-[50px] h-[2px] bg-gray-400"></div>
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-8 py-3 bg-[#B5EBE6B2] hover:bg-[#B5EBE6B2]/80 cursor-pointer text-black hover:text-black font-medium rounded-lg shadow-lg transition-colors duration-200"
      >
        Explore More
        <ArrowRight className="w-5 h-5" />
      </motion.button>
      <div className=" md:w-[400px] sm:w-[250px] w-[50px] h-[2px] bg-gray-400"></div>

      </div>
    </section>
  )
}
