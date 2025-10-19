import React from 'react'
import { Heart, Sparkles } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-400 to-blue-500 border-t border-blue-500 mt-auto shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="text-white" size={24} />
              <h3 className="text-xl font-bold text-white">Greedy Algorithms</h3>
            </div>
            <p className="text-white/90 leading-relaxed">
              Interactive educational platform for learning greedy algorithms through visualization and simulation.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Simulators</h4>
            <ul className="space-y-2">
              <li>
                <a href="/activity-selection" className="text-white/80 hover:text-white transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  Activity Selection
                </a>
              </li>
              <li>
                <a href="/optimal-merge-pattern" className="text-white/80 hover:text-white transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  Optimal Merge Pattern
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  Algorithm Theory
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  Complexity Analysis
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  Interactive Examples
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-blue-200 bg-blue-300 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-white flex items-center justify-center gap-2">
            © 2025 Greedy Algorithms. Built with for education
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer