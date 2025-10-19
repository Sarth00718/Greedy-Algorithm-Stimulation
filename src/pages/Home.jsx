import React from 'react'
import { Link } from 'react-router-dom'
import { Activity, Merge, ArrowRight, BookOpen, Code, Play, Sparkles } from 'lucide-react'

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
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-blue-600/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center space-y-8 animate-fade-in">
            <div className="inline-block">
              <div className="flex items-center gap-3 glass px-6 py-3 rounded-full border border-blue-200 mb-6">
                <Sparkles className="text-blue-600" size={20} />
                <span className="text-blue-600 font-medium">Interactive Learning Platform</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              Master <span className="gradient-text">Greedy Algorithms</span>
              <br />Through Visualization
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Step-by-step interactive simulators that bring algorithms to life with 
              beautiful visualizations, complexity analysis, and hands-on learning.
            </p>
            <div className="flex flex-wrap justify-center gap-6 mt-12">
              <div className="glass px-6 py-4 rounded-2xl hover-lift border border-blue-100">
                <div className="flex items-center space-x-3">
                  <BookOpen className="text-blue-600" size={24} />
                  <span className="text-gray-700 font-medium">Educational</span>
                </div>
              </div>
              <div className="glass px-6 py-4 rounded-2xl hover-lift border border-blue-100">
                <div className="flex items-center space-x-3">
                  <Code className="text-blue-600" size={24} />
                  <span className="text-gray-700 font-medium">Visualization</span>
                </div>
              </div>
              <div className="glass px-6 py-4 rounded-2xl hover-lift border border-blue-100">
                <div className="flex items-center space-x-3">
                  <Play className="text-blue-600" size={24} />
                  <span className="text-gray-700 font-medium">Interactive</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simulators Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Explore Algorithms</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose a simulator to start your interactive learning journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {simulators.map((simulator, index) => (
              <div 
                key={simulator.id} 
                className="card-modern hover-lift animate-scale-in border border-blue-100"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`p-4 rounded-2xl shadow-lg ${
                      simulator.color === 'blue' 
                        ? 'bg-gradient-to-br from-blue-500 to-blue-600' 
                        : 'bg-gradient-to-br from-cyan-500 to-blue-600'
                    }`}>
                      <div className="text-white">
                        {simulator.icon}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{simulator.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 leading-relaxed mb-6">{simulator.description}</p>
                  
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-900">Key Features:</h4>
                    <ul className="space-y-3">
                      {simulator.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="mt-1 p-1 rounded-full bg-blue-100">
                            <ArrowRight size={14} className="text-blue-600" />
                          </div>
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-8 pb-8">
                  <Link 
                    to={simulator.path} 
                    className="btn-glow inline-flex items-center justify-center w-full px-6 py-4 text-white font-semibold rounded-xl transition-all duration-200 shadow-xl bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-blue-500/50"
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
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Why Learn Greedy Algorithms?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-modern text-center space-y-4 p-8 hover-lift border border-blue-100">
              <div className="inline-flex p-5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl animate-float">
                <BookOpen size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Fundamental Concept</h3>
              <p className="text-gray-600 leading-relaxed">Essential problem-solving techniques used in computer science and optimization.</p>
            </div>
            <div className="card-modern text-center space-y-4 p-8 hover-lift border border-blue-100" style={{ animationDelay: '0.1s' }}>
              <div className="inline-flex p-5 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl shadow-xl animate-float" style={{ animationDelay: '0.5s' }}>
                <Code size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Real-world Applications</h3>
              <p className="text-gray-600 leading-relaxed">Used in scheduling, networking, compression, and many practical applications.</p>
            </div>
            <div className="card-modern text-center space-y-4 p-8 hover-lift border border-blue-100" style={{ animationDelay: '0.2s' }}>
              <div className="inline-flex p-5 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                <Play size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Interactive Learning</h3>
              <p className="text-gray-600 leading-relaxed">Visual simulations help you understand step-by-step decision-making.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home