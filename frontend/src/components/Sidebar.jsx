
import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <h3 className="sidebar-heading">MAIN MENU</h3>

      <nav className="sidebar-nav">
        <a href="#dashboard" className="sidebar-link active">
          <span>▦</span>
          Dashboard
        </a>

        <a href="#inspection" className="sidebar-link">
          <span>⌕</span>
          New Inspection
        </a>

        <a href="#history" className="sidebar-link">
          <span>◷</span>
          Inspection History
        </a>

        <a href="#reports" className="sidebar-link">
          <span>▥</span>
          Reports & Analytics
        </a>
      </nav>
    </aside>
  )
}

export default Sidebar
