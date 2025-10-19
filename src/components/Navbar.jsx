import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

const Navbar = () => {
  const location = useLocation()

  return (
    <nav className="glass sticky top-0 z-50 border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg group-hover:shadow-blue-500/50 transition-all">
              <Sparkles className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold gradient-text">
              Greedy Algorithms
            </span>
          </Link>
          
          <ul className="flex space-x-2">
            <li>
              <Link 
                to="/" 
                className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
                  location.pathname === '/' 
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30' 
                    : 'text-gray-700 hover:bg-blue-50'
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/activity-selection" 
                className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
                  location.pathname === '/activity-selection' 
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30' 
                    : 'text-gray-700 hover:bg-blue-50'
                }`}
              >
                Activity Selection
              </Link>
            </li>
            <li>
              <Link 
                to="/optimal-merge-pattern" 
                className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
                  location.pathname === '/optimal-merge-pattern' 
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30' 
                    : 'text-gray-700 hover:bg-blue-50'
                }`}
              >
                Optimal Merge
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar