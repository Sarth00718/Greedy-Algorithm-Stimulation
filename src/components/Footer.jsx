import React from 'react'
import { Github, ExternalLink } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900">Greedy Approaches</h3>
            <p className="text-gray-600 leading-relaxed">
              Interactive educational platform for learning greedy algorithms through visualization and simulation.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900">Simulators</h4>
            <ul className="space-y-2">
              <li>
                <a href="/activity-selection" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Activity Selection
                </a>
              </li>
              <li>
                <a href="/optimal-merge-pattern" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Optimal Merge Pattern
                </a>
              </li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Algorithm Theory
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Complexity Analysis
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Interactive Examples
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-200 bg-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            © 2025 Greedy Approaches. Built for educational purposes.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer