"use client"

import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function Pagination({ currentPage, totalPages, onPageChange }) {
  const getVisiblePages = () => {
    const delta = 2
    const range = []
    const rangeWithDots = []

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i)
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...")
    } else {
      rangeWithDots.push(1)
    }

    rangeWithDots.push(...range)

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages)
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages)
    }

    return rangeWithDots
  }

  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center space-x-2 mt-8">
      {/* Previous Button */}
      <motion.button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`
          inline-flex items-center px-3 py-2 text-sm font-medium rounded-md border
          transition-all duration-200
          ${
            currentPage === 1
              ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:text-gray-900"
          }
        `}
        whileHover={currentPage !== 1 ? { scale: 1.05, y: -1 } : {}}
        whileTap={currentPage !== 1 ? { scale: 0.95 } : {}}
        transition={{ duration: 0.1 }}
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Previous
      </motion.button>

      {/* Page Numbers */}
      {getVisiblePages().map((page, index) => (
        <motion.button
          key={index}
          onClick={() => typeof page === "number" && onPageChange(page)}
          disabled={page === "..."}
          className={`
            inline-flex items-center justify-center px-3 py-2 text-sm font-medium rounded-md border min-w-[40px]
            transition-all duration-200
            ${
              page === currentPage
                ? "bg-teal-600 text-white border-teal-600 hover:bg-teal-700 hover:border-teal-700"
                : page === "..."
                  ? "bg-white text-gray-400 border-gray-200 cursor-not-allowed"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:text-gray-900"
            }
          `}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, delay: index * 0.05 }}
          whileHover={
            page !== "..." && page !== currentPage ? { scale: 1.1, y: -2 } : page === currentPage ? { scale: 1.05 } : {}
          }
          whileTap={page !== "..." ? { scale: 0.9 } : {}}
        >
          {page === currentPage && (
            <motion.div
              className="absolute inset-0 bg-teal-600 rounded-md"
              layoutId="activePage"
              transition={{ duration: 0.3, ease: "easeInOut" }}
            />
          )}
          <span className="relative z-10">{page}</span>
        </motion.button>
      ))}

      {/* Next Button */}
      <motion.button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`
          inline-flex items-center px-3 py-2 text-sm font-medium rounded-md border
          transition-all duration-200
          ${
            currentPage === totalPages
              ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:text-gray-900"
          }
        `}
        whileHover={currentPage !== totalPages ? { scale: 1.05, y: -1 } : {}}
        whileTap={currentPage !== totalPages ? { scale: 0.95 } : {}}
        transition={{ duration: 0.1 }}
      >
        Next
        <ChevronRight className="h-4 w-4 ml-1" />
      </motion.button>
    </div>
  )
}
