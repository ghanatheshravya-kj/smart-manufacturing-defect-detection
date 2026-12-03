
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>ForgeVision</h2>
        <span>Smart Inspection</span>
      </div>

      <div className="navbar-user">
        <span>Manufacturing Dashboard</span>
        <div className="user-avatar">B</div>
      </div>
    </nav>
  )
}

export default Navbar
