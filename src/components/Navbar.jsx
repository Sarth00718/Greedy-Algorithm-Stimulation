import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()

  return (
    <nav className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
            Greedy Approaches
          </Link>
          
          <ul className="flex space-x-8">
            <li>
              <Link 
                to="/" 
                className={`text-base font-medium transition-colors hover:text-blue-600 ${
                  location.pathname === '/' 
                    ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                    : 'text-gray-700'
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/activity-selection" 
                className={`text-base font-medium transition-colors hover:text-blue-600 ${
                  location.pathname === '/activity-selection' 
                    ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                    : 'text-gray-700'
                }`}
              >
                Activity Selection
              </Link>
            </li>
            <li>
              <Link 
                to="/optimal-merge-pattern" 
                className={`text-base font-medium transition-colors hover:text-blue-600 ${
                  location.pathname === '/optimal-merge-pattern' 
                    ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                    : 'text-gray-700'
                }`}
              >
                Optimal Merge Pattern
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar