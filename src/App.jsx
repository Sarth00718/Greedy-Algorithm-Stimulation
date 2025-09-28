import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ActivitySelectionPage from './pages/ActivitySelectionPage'
import OptimalMergePatternPage from './pages/OptimalMergePatternPage'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/activity-selection" element={<ActivitySelectionPage />} />
          <Route path="/optimal-merge-pattern" element={<OptimalMergePatternPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App