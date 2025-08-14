"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import { useState, useMemo } from "react"
import {
  product1,
  product2,
  product3,
  product4,
  stone1,
  stone2,
  stone3,
  stone4,
  stone5,
  stone6,
  stone7,
  stone8,
} from "../constrants"

// Fixed cards data with unique IDs and categories
export const cards_data = [
  {
    id: 1,
    image: product1,
    name: "Ruby Stone (Yakoot)",
    originalPrice: "$599",
    prev_price: "$699",
    off_price: "($100 off)",
    category: "Precious Stones",
  },
  {
    id: 2,
    image: product2,
    name: "Emerald Stone (Zumurrud)",
    originalPrice: "$799",
    prev_price: "$899",
    off_price: "($100 off)",
    category: "Precious Stones",
  },
  {
    id: 3,
    image: product3,
    name: "Sapphire Stone (Neelam)",
    originalPrice: "$699",
    prev_price: "$799",
    off_price: "($100 off)",
    category: "Precious Stones",
  },
  {
    id: 4,
    image: product4,
    name: "Diamond Stone (Heera)",
    originalPrice: "$1299",
    prev_price: "$1499",
    off_price: "($200 off)",
    category: "Precious Stones",
  },
  {
    id: 5,
    image: stone1,
    name: "Pearl Stone (Moti)",
    originalPrice: "$399",
    prev_price: "$499",
    off_price: "($100 off)",
    category: "Semi-Precious Stones",
  },
  {
    id: 6,
    image: stone2,
    name: "Topaz Stone (Pukhraj)",
    originalPrice: "$549",
    prev_price: "$649",
    off_price: "($100 off)",
    category: "Semi-Precious Stones",
  },
  {
    id: 7,
    image: stone3,
    name: "Garnet Stone (Gomed)",
    originalPrice: "$449",
    prev_price: "$549",
    off_price: "($100 off)",
    category: "Semi-Precious Stones",
  },
  {
    id: 8,
    image: stone4,
    name: "Coral Stone (Moonga)",
    originalPrice: "$349",
    prev_price: "$449",
    off_price: "($100 off)",
    category: "Organic Gems",
  },
  {
    id: 9,
    image: stone5,
    name: "Turquoise Stone (Feroza)",
    originalPrice: "$299",
    prev_price: "$399",
    off_price: "($100 off)",
    category: "Organic Gems",
  },
  {
    id: 10,
    image: stone6,
    name: "Amethyst Stone (Jamuniya)",
    originalPrice: "$399",
    prev_price: "$499",
    off_price: "($100 off)",
    category: "Semi-Precious Stones",
  },
  {
    id: 11,
    image: stone7,
    name: "Citrine Stone (Sunehla)",
    originalPrice: "$329",
    prev_price: "$429",
    off_price: "($100 off)",
    category: "Semi-Precious Stones",
  },
  {
    id: 12,
    image: stone8,
    name: "Moonstone (Chandrakanta)",
    originalPrice: "$279",
    prev_price: "$379",
    off_price: "($100 off)",
    category: "Organic Gems",
  },
]

// Get unique categories
const categories = ["All Categories", ...Array.from(new Set(cards_data.map((item) => item.category)))]

// Animation variants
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

// Search and Filter Component
const SearchAndFilter = ({ searchTerm, setSearchTerm, selectedCategory, setSelectedCategory, totalResults }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto mb-8 bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
    >
      <div className="flex flex-col md:flex-row gap-4 items-center">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search gemstones..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#008FAB] focus:border-transparent transition-all duration-200 text-gray-700"
          />
        </div>

        {/* Category Dropdown */}
        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-3 pr-8 focus:ring-2 focus:ring-[#008FAB] focus:border-transparent transition-all duration-200 text-gray-700 cursor-pointer min-w-[200px]"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Results Counter */}
        <div className="text-sm text-gray-500 whitespace-nowrap">
          {totalResults} {totalResults === 1 ? "result" : "results"} found
        </div>
      </div>

      {/* Active Filters */}
      {(searchTerm || selectedCategory !== "All Categories") && (
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
          <span className="text-sm text-gray-600">Active filters:</span>
          {searchTerm && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-1 px-3 py-1 bg-[#008FAB] text-white text-sm rounded-full"
            >
              Search: "{searchTerm}"
              <button onClick={() => setSearchTerm("")} className="ml-1 hover:bg-white/20 rounded-full p-0.5">
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.span>
          )}
          {selectedCategory !== "All Categories" && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-1 px-3 py-1 bg-green-500 text-white text-sm rounded-full"
            >
              Category: {selectedCategory}
              <button
                onClick={() => setSelectedCategory("All Categories")}
                className="ml-1 hover:bg-white/20 rounded-full p-0.5"
              >
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.span>
          )}
        </div>
      )}
    </motion.div>
  )
}

// Individual Card Component
const ProductCard = ({ product }) => {
  const handleBuyNow = (productName) => {
    console.log(`Buying ${productName}`)
    // Add your buy now logic here
  }

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 w-full max-w-[350px] mx-auto"
    >
      {/* Product Image Container */}
      <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
        />
        {/* Category Badge */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-xs font-medium shadow-md">
          {product.category}
        </div>
        {/* Discount Badge */}
        <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
          {product.off_price}
        </div>
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Product Info */}
      <div className="p-6 space-y-4">
        {/* Product Name */}
        <h3 className="text-lg font-semibold text-gray-800 leading-tight group-hover:text-[#008FAB] transition-colors duration-200">
          {product.name}
        </h3>

        {/* Price Section */}
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-2xl font-bold text-gray-900">{product.originalPrice}</span>
          <span className="text-lg text-gray-400 line-through">{product.prev_price}</span>
        </div>

        {/* Savings Info */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
            Save {product.off_price.replace("(", "").replace(")", "")}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          {/* Buy Now Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleBuyNow(product.name)}
            className="flex-1 px-6 py-3 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 bg-gradient-to-r from-[#008FAB] to-[#006B7D] hover:from-[#006B7D] hover:to-[#008FAB]"
          >
            Buy Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

// Pagination Component
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i)
        }
        pages.push("...")
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1)
        pages.push("...")
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        pages.push(1)
        pages.push("...")
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i)
        }
        pages.push("...")
        pages.push(totalPages)
      }
    }

    return pages
  }

  if (totalPages <= 1) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="flex items-center justify-center space-x-2 bg-white rounded-2xl shadow-lg p-4 border border-gray-100"
    >
      {/* Previous Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`flex items-center px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
          currentPage === 1
            ? "text-gray-400 cursor-not-allowed"
            : "text-[#008FAB] hover:bg-[#008FAB] hover:text-white shadow-md hover:shadow-lg"
        }`}
      >
        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Previous
      </motion.button>

      {/* Page Numbers */}
      <div className="flex items-center space-x-1">
        {getPageNumbers().map((page, index) => (
          <div key={index}>
            {page === "..." ? (
              <span className="px-3 py-2 text-gray-400">...</span>
            ) : (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onPageChange(page)}
                className={`w-10 h-10 rounded-xl font-semibold transition-all duration-200 ${
                  currentPage === page
                    ? "bg-gradient-to-r from-[#008FAB] to-[#006B7D] text-white shadow-lg"
                    : "text-gray-600 hover:bg-gray-100 hover:text-[#008FAB]"
                }`}
              >
                {page}
              </motion.button>
            )}
          </div>
        ))}
      </div>

      {/* Next Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`flex items-center px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
          currentPage === totalPages
            ? "text-gray-400 cursor-not-allowed"
            : "text-[#008FAB] hover:bg-[#008FAB] hover:text-white shadow-md hover:shadow-lg"
        }`}
      >
        Next
        <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </motion.button>
    </motion.div>
  )
}

// Main Cards Component with Search, Filter, and Pagination
const Cards = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Categories")
  const itemsPerPage = 6

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    return cards_data.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "All Categories" || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

  // Reset to first page when filters change
  useMemo(() => {
    setCurrentPage(1)
  }, [searchTerm, selectedCategory])

  // Calculate pagination for filtered products
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentProducts = filteredProducts.slice(startIndex, endIndex)

  const handlePageChange = (page) => {
    setCurrentPage(page)
    // Smooth scroll to top of cards section
    document.getElementById("cards-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <section
      id="cards-section"
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 flex flex-col justify-center items-center py-16 px-4"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Featured Gemstones</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover our premium collection of authentic gemstones with exclusive offers
        </p>
      </motion.div>

      {/* Search and Filter */}
      <SearchAndFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        totalResults={filteredProducts.length}
      />

      {/* Results Info */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8 text-center">
        <div className="text-sm text-gray-500">
          {filteredProducts.length > 0 ? (
            <>
              Showing {startIndex + 1}-{Math.min(endIndex, filteredProducts.length)} of {filteredProducts.length}{" "}
              products
            </>
          ) : (
            "No products found matching your criteria"
          )}
        </div>
      </motion.div>

      {/* Cards Grid or No Results */}
      {currentProducts.length > 0 ? (
        <motion.div
          key={`${currentPage}-${searchTerm}-${selectedCategory}`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-12"
        >
          {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16">
          <div className="text-6xl mb-4">💎</div>
          <h3 className="text-2xl font-semibold text-gray-700 mb-2">No gemstones found</h3>
          <p className="text-gray-500 mb-6">Try adjusting your search or filter criteria</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setSearchTerm("")
              setSelectedCategory("All Categories")
            }}
            className="px-6 py-3 bg-[#008FAB] text-white rounded-xl font-semibold hover:bg-[#006B7D] transition-colors duration-200"
          >
            Clear All Filters
          </motion.button>
        </motion.div>
      )}

      {/* Pagination Component */}
      {totalPages > 1 && (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
      )}
    </section>
  )
}

export default Cards
