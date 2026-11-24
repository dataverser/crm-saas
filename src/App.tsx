
import { BrowserRouter, Routes, Route, NavLink, Outlet } from 'react-router-dom'

import Dashboard from './pages/Dashboard'

import './App.css'

function Deals() {
  return <div>Deals</div>
}

function Companies() {
  return <div>Companies</div>
}

function Contacts() {
  return <div>Contacts</div>
}

function Leads() {
  return <div>Leads</div>
}

function Tasks() {
  return <div>Tasks</div>
}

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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="companies" element={<Companies />} />
          <Route path="leads" element={<Leads />} />
          <Route path="deals" element={<Deals />} />
          <Route path="tasks" element={<Tasks />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
