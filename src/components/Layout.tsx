import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">NEXORA<span>.</span></h2>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          <NavLink to="/" end>▦ Dashboard</NavLink>
          <NavLink to="/contacts">♙ Contacts</NavLink>
          <NavLink to="/companies">◎ Companies</NavLink>
          <NavLink to="/leads">◈ Leads</NavLink>
          <NavLink to="/deals">▤ Deals</NavLink>
          <NavLink to="/tasks">✓ Tasks</NavLink>
        </nav>

        <div className="profile">
          <div className="avatar">A</div>
          <div>
            <strong>Admin User</strong>
            <small>Free Workspace</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
