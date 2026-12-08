
function Dashboard({ applications }) {
  const total = applications.length

  const interviews = applications.filter(
    app => app.status === 'Interview'
  ).length

  const selected = applications.filter(
    app => app.status === 'Selected'
  ).length

  const rejected = applications.filter(
    app => app.status === 'Rejected'
  ).length

  const stats = [
    { title: 'Total Applications', count: total },
    { title: 'Interviews', count: interviews },
    { title: 'Selected', count: selected },
    { title: 'Rejected', count: rejected }
  ]

  return (
    <section className="dashboard">
      <h1>Dashboard</h1>
      <p>Overview of your job applications</p>

      <div className="stats">
        {stats.map((item) => (
          <div className="stat-card" key={item.title}>
            <h3>{item.title}</h3>
            <h2>{item.count}</h2>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Dashboard
