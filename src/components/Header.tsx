import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }
  
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-900/90 to-purple-900/90 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img 
              src="https://cdn.chipify.dev/public/pwgLucM7vxtuhVycKj51GA/CINESIGNLOGO_20251214204722_f7c010efa090dcce.png"
              alt="Flappy Chippy Logo"
              className="h-10 w-10 rounded-lg"
            />
            <span className="text-xl font-bold text-white">Flappy Chippy</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className="text-white hover:text-blue-300 transition-colors duration-200 font-medium"
            >
              Home
            </Link>
            <Link 
              to="/game" 
              className="text-white hover:text-blue-300 transition-colors duration-200 font-medium"
            >
              Play
            </Link>
            <Link 
              to="/levels" 
              className="text-white hover:text-blue-300 transition-colors duration-200 font-medium"
            >
              Levels
            </Link>
            <Link 
              to="/leaderboard" 
              className="text-white hover:text-blue-300 transition-colors duration-200 font-medium"
            >
              Leaderboard
            </Link>
            <Link 
              to="/settings" 
              className="text-white hover:text-blue-300 transition-colors duration-200 font-medium"
            >
              Settings
            </Link>
          </nav>
          
          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors duration-200"
            aria-label="Toggle mobile menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col space-y-3">
              <Link 
                to="/" 
                onClick={closeMobileMenu}
                className="text-white hover:text-blue-300 transition-colors duration-200 font-medium py-2"
              >
                Home
              </Link>
              <Link 
                to="/game" 
                onClick={closeMobileMenu}
                className="text-white hover:text-blue-300 transition-colors duration-200 font-medium py-2"
              >
                Play
              </Link>
              <Link 
                to="/levels" 
                onClick={closeMobileMenu}
                className="text-white hover:text-blue-300 transition-colors duration-200 font-medium py-2"
              >
                Levels
              </Link>
              <Link 
                to="/leaderboard" 
                onClick={closeMobileMenu}
                className="text-white hover:text-blue-300 transition-colors duration-200 font-medium py-2"
              >
                Leaderboard
              </Link>
              <Link 
                to="/settings" 
                onClick={closeMobileMenu}
                className="text-white hover:text-blue-300 transition-colors duration-200 font-medium py-2"
              >
                Settings
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header