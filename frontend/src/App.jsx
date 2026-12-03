
import { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import StatCard from './components/StatCard'
import './App.css'

function App() {
  const [stats, setStats] = useState({
    totalInspections: 0,
    defectsDetected: 0,
    passedInspections: 0,
    passRate: 0
  })

  return (
    <div className="app">
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard">

          <section className="welcome" id="dashboard">
            <h1>Defect Detection Dashboard</h1>
            <p>
              AI-powered steel surface inspection and defect analysis.
            </p>
          </section>

          <section className="stats-grid">
            <StatCard
              title="Total Inspections"
              value={stats.totalInspections}
              icon="🔍"
              color="blue"
            />

            <StatCard
              title="Defects Detected"
              value={stats.defectsDetected}
              icon="⚠️"
              color="red"
            />

            <StatCard
              title="Passed Inspections"
              value={stats.passedInspections}
              icon="✓"
              color="green"
            />

            <StatCard
              title="Pass Rate"
              value={`${stats.passRate}%`}
              icon="%"
              color="purple"
            />
          </section>

          <section className="upload-section" id="inspection">
            <h2>Upload Steel Surface Image</h2>
            <p>Select an image to begin defect inspection.</p>

            <input type="file" accept="image/*" />

            <button type="button">
              Analyze Image
            </button>
          </section>

          <section className="result-section" id="history">
  <h2>Recent Inspections</h2>

  <div className="empty-state">
    <p>No inspections available yet.</p>
    <span>Uploaded and analyzed images will appear here.</span>
  </div>
</section>

        </main>
      </div>
    </div>
  )
}

export default App
