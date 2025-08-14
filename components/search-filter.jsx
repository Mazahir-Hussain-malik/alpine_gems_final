"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, ChevronDown } from "lucide-react"



export function SearchFilter({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const dropdownRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target )) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleCategorySelect = (category) => {
    onCategoryChange(category)
    setIsOpen(false)
  }

  const getDisplayValue = () => {
    if (selectedCategory === "all") return "All Categories"
    return selectedCategory
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8">
      {/* Custom Search Input */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 z-10" />
        <motion.input
          type="text"
          placeholder="Search gems..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            w-full pl-10 pr-4 py-2 
            border rounded-md 
            bg-white text-gray-900 placeholder-gray-500
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500
            ${isFocused ? "border-teal-500 ring-2 ring-teal-500" : "border-gray-300"}
            hover:border-gray-400
          `}
          whileFocus={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        />
      </div>

      {/* Custom Select Dropdown */}
      <div className="relative w-full sm:w-48" ref={dropdownRef}>
        <motion.button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`
            relative w-full cursor-pointer rounded-md border bg-white py-2 pl-3 pr-10 
            text-left shadow-sm transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500
            ${isOpen ? "border-teal-500 ring-2 ring-teal-500" : "border-gray-300"}
            hover:border-gray-400
          `}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          transition={{ duration: 0.1 }}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span className="block truncate text-gray-900 text-sm">{getDisplayValue()}</span>
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
            <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </motion.div>
          </span>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm"
            >
              <motion.button
                type="button"
                onClick={() => handleCategorySelect("all")}
                className={`
                  relative w-full cursor-pointer select-none py-2 pl-3 pr-9 text-left text-sm
                  transition-colors duration-150
                  ${selectedCategory === "all" ? "bg-teal-100 text-teal-900" : "text-gray-900 hover:bg-teal-50"}
                `}
                whileHover={{ backgroundColor: selectedCategory === "all" ? "rgb(204 251 241)" : "rgb(240 253 250)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.1 }}
              >
                <span className="block truncate font-normal">All Categories</span>
                {selectedCategory === "all" && (
                  <motion.span
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-teal-600"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </motion.span>
                )}
              </motion.button>

              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  type="button"
                  onClick={() => handleCategorySelect(category)}
                  className={`
                    relative w-full cursor-pointer select-none py-2 pl-3 pr-9 text-left text-sm
                    transition-colors duration-150
                    ${selectedCategory === category ? "bg-teal-100 text-teal-900" : "text-gray-900 hover:bg-teal-50"}
                  `}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  whileHover={{
                    backgroundColor: selectedCategory === category ? "rgb(204 251 241)" : "rgb(240 253 250)",
                    x: 2,
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="block truncate font-normal">{category}</span>
                  {selectedCategory === category && (
                    <motion.span
                      className="absolute inset-y-0 right-0 flex items-center pr-4 text-teal-600"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </motion.span>
                  )}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
