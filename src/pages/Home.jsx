import React from 'react'
import { Link } from 'react-router-dom'
import { Activity, Merge, ArrowRight, BookOpen, Code, Play } from 'lucide-react'

const Home = () => {
  const simulators = [
    {
      id: 1,
      title: "Activity Selection Problem",
      description: "Learn how the greedy algorithm selects the maximum number of non-overlapping activities. Visualize the step-by-step process with interactive timeline animation.",
      path: "/activity-selection",
      icon: <Activity size={48} />,
      color: "blue",
      features: [
        "Interactive timeline visualization",
        "Step-by-step algorithm execution", 
        "Complexity analysis (O(n) to O(nlogn))",
        "Multiple example datasets"
      ]
    },
    {
      id: 2,
      title: "Optimal Merge Pattern",
      description: "Discover how to minimize file merging costs using greedy algorithms. Watch as the algorithm builds an optimal merge tree with visual feedback.",
      path: "/optimal-merge-pattern",
      icon: <Merge size={48} />,
      color: "green",
      features: [
        "Visual merge tree construction",
        "Cost calculation at each step",
        "Priority queue visualization",
        "Huffman coding connection"
      ]
    }
  ]

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Learn <span className="text-blue-600">Greedy Algorithms</span> in Action
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Interactive simulators that bring greedy algorithms to life with step-by-step 
              visualizations, complexity analysis, and hands-on learning experiences.
            </p>
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              <div className="flex items-center space-x-3 bg-white px-6 py-3 rounded-full shadow-md">
                <BookOpen className="text-blue-600" size={24} />
                <span className="text-gray-700 font-medium">Educational Content</span>
              </div>
              <div className="flex items-center space-x-3 bg-white px-6 py-3 rounded-full shadow-md">
                <Code className="text-green-600" size={24} />
                <span className="text-gray-700 font-medium">Algorithm Visualization</span>
              </div>
              <div className="flex items-center space-x-3 bg-white px-6 py-3 rounded-full shadow-md">
                <Play className="text-purple-600" size={24} />
                <span className="text-gray-700 font-medium">Interactive Simulation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simulators Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Explore Greedy Algorithms</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose a simulator to start learning and visualizing greedy algorithms
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {simulators.map((simulator) => (
              <div key={simulator.id} className="bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`p-3 rounded-xl ${
                      simulator.color === 'blue' 
                        ? 'bg-blue-100 text-blue-600' 
                        : 'bg-green-100 text-green-600'
                    }`}>
                      {simulator.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{simulator.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 leading-relaxed mb-6">{simulator.description}</p>
                  
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-900">Key Features:</h4>
                    <ul className="space-y-2">
                      {simulator.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <ArrowRight size={16} className="text-gray-400 mt-1 flex-shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-8 pb-8">
                  <Link 
                    to={simulator.path} 
                    className={`inline-flex items-center justify-center w-full px-6 py-3 text-white font-semibold rounded-xl transition-all duration-200 ${
                      simulator.color === 'blue'
                        ? 'bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-500/25'
                        : 'bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-green-500/25'
                    }`}
                  >
                    Start Simulator
                    <ArrowRight size={18} className="ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Why Learn Greedy Algorithms?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-6">
              <div className="inline-flex p-4 bg-blue-100 rounded-full">
                <BookOpen size={32} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Fundamental Concept</h3>
              <p className="text-gray-600 leading-relaxed">Greedy algorithms are essential problem-solving techniques used in computer science and optimization.</p>
            </div>
            <div className="text-center space-y-4 p-6">
              <div className="inline-flex p-4 bg-green-100 rounded-full">
                <Code size={32} className="text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Real-world Applications</h3>
              <p className="text-gray-600 leading-relaxed">Used in scheduling, networking, compression, and many other practical applications.</p>
            </div>
            <div className="text-center space-y-4 p-6">
              <div className="inline-flex p-4 bg-purple-100 rounded-full">
                <Play size={32} className="text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Interactive Learning</h3>
              <p className="text-gray-600 leading-relaxed">Visual simulations help you understand the step-by-step decision-making process.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home