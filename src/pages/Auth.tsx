
import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
  Navigate
} from 'react-router-dom'
import type { Session } from '@supabase/supabase-js'

import { supabase } from './lib/supabase'
import Auth from './pages/Auth'

import Dashboard from './pages/Dashboard'
import Contacts from './pages/Contacts'
import Companies from './pages/Companies'
import Leads from './pages/Leads'
import Deals from './pages/Deals'
import Tasks from './pages/Tasks'

import './App.css'

function RequireAuth() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setLoading(false)
    })

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data.session)
        setLoading(false)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  if (loading) {
    return <p>Checking authentication...</p>
  }

  return session
    ? <Outlet />
    : <Navigate to="/auth" replace />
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
        <Route path="/auth" element={<Auth />} />

        <Route element={<RequireAuth />}>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="companies" element={<Companies />} />
            <Route path="leads" element={<Leads />} />
            <Route path="deals" element={<Deals />} />
            <Route path="tasks" element={<Tasks />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
