
function Dashboard() {
  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      <p>Welcome back! Here's your business overview.</p>

      <section className="stats">
        <div className="stat-card">
          <span>Total Contacts</span>
          <h2>1,284</h2>
          <small>Sample records</small>
        </div>

        <div className="stat-card">
          <span>Active Leads</span>
          <h2>248</h2>
          <small>Potential customers</small>
        </div>

        <div className="stat-card">
          <span>Active Deals</span>
          <h2>56</h2>
          <small>Open opportunities</small>
        </div>

        <div className="stat-card">
          <span>Revenue</span>
          <h2>₹2,45,000</h2>
          <small>Sample revenue</small>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
