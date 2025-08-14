"use client"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, User } from "lucide-react" // Import User icon
import { useState } from "react"
import { usePathname } from "next/navigation"

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Birth Stone", href: "/birth-stone" },
    { name: "Gemstone", href: "/gemstone" },
    { name: "About Us", href: "/about" },
    { name: "Contact us", href: "/contact" },
  ]

  const isActive = (href) => pathname === href

  return (
    <header className="bg-white py-4 shadow-md relative z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold text-gray-800">Logo</div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 xl:space-x-12">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, color: "#008FAB" }}
                className={`font-medium text-sm xl:text-base transition-colors duration-200 relative group ${
                  isActive(item.href) ? "text-[#008FAB]" : "text-gray-700 hover:text-[#008FAB]"
                }`}
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#008FAB] transition-all duration-300 ${
                    isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </motion.a>
            ))}
          </nav>

          {/* Desktop Contact Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 8px 16px rgba(0, 143, 171, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 text-white font-medium rounded-lg shadow-md transition-all duration-200 bg-gradient-to-r from-[#008FAB] to-[#006B7D] hover:from-[#006B7D] hover:to-[#008FAB]"
            >
              Contact Now
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle mobile menu">
              {isMobileMenuOpen ? <X className="w-7 h-7 text-gray-700" /> : <Menu className="w-7 h-7 text-gray-700" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-gray-50 shadow-lg rounded-b-lg mt-2 overflow-hidden absolute w-full left-0"
          >
            <div className="px-4 sm:px-6 py-4">
              <div className="space-y-4">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    onClick={() => setIsMobileMenuOpen(false)} // Close menu on item click
                    className={`block font-medium py-2 px-3 rounded-md transition-colors duration-200 ${
                      isActive(item.href)
                        ? "text-[#008FAB] bg-[#008FAB]/10"
                        : "text-gray-700 hover:text-[#008FAB] hover:bg-gray-100"
                    }`}
                  >
                    {item.name}
                  </motion.a>
                ))}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 text-gray-600 hover:text-[#008FAB] transition-colors duration-200"
                    aria-label="User profile"
                  >
                    <User className="w-6 h-6" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 text-white font-medium rounded-lg shadow-md transition-colors duration-200 bg-gradient-to-r from-[#008FAB] to-[#006B7D] hover:from-[#006B7D] hover:to-[#008FAB]"
                  >
                    Contact Now
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
