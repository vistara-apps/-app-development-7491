import React from 'react'
import { AlertTriangle, Menu } from 'lucide-react'

const Header = ({ onNavClick, isHero }) => {
  const navItems = [
    { label: 'Features', href: '#features' },
    { label: 'Use Cases', href: '#use-cases' },
    { label: 'Documentation', href: '#docs' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Company', href: '#company' },
    { label: 'Contact', href: '#contact' },
  ]

  if (isHero) {
    return (
      <header className="relative z-10 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-8 w-8 text-primary-600" />
              <span className="text-xl font-bold text-gray-900">RescueLens</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => onNavClick('dashboard')}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Sign In
              </button>
              <button 
                onClick={() => onNavClick('dashboard')}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
              >
                Get Started
              </button>
            </div>

            <button className="md:hidden">
              <Menu className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">RescueLens</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <div className="w-2 h-2 bg-success-500 rounded-full"></div>
              <span>All systems operational</span>
            </div>
            <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-gray-700">JD</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header