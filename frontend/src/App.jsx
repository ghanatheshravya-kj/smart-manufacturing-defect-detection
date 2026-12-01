
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h2>ForgeVision</h2>
        <p>Smart Manufacturing Inspection System</p>
      </header>

      <main className="dashboard">
        <section className="welcome">
          <h1>Defect Detection Dashboard</h1>
          <p>
            AI-powered steel surface inspection and defect analysis.
          </p>
        </section>

        <section className="upload-section">
          <h2>Upload Steel Surface Image</h2>
          <p>Select an image to begin defect inspection.</p>

          <input type="file" accept="image/*" />

          <button type="button">
            Analyze Image
          </button>
        </section>

        <section className="result-section">
          <h2>Inspection Results</h2>
          <p>No inspection performed yet.</p>
        </section>
      </main>
    </div>
  )
}

export default App
