
function ApplicationList({ applications, onDelete, onEdit }) {
  return (
    <section className="application-list">
      <h2>My Applications</h2>

      {applications.length === 0 ? (
        <p className="empty-message">
          No applications found. Add your first application!
        </p>
      ) : (
        <div className="application-grid">
          {applications.map((app) => (
            <div className="application-card" key={app.id}>
              <div className="card-header">
                <h3>{app.company}</h3>
                <span className={`status ${app.status.toLowerCase()}`}>
                  {app.status}
                </span>
              </div>

              <p>
                <strong>Job Role:</strong> {app.role}
              </p>

              <p>
                <strong>Application Date:</strong> {app.date}
              </p>

              <div className="card-actions">
                <button
                  type="button"
                  className="edit-btn"
                  onClick={() => onEdit(app)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => onDelete(app.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default ApplicationList
