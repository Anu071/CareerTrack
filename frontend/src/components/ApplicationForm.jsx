
import { useEffect, useState } from 'react';

function ApplicationForm({
  onAddApplication,
  editingApplication,
  onUpdateApplication,
  onCancelEdit
}) {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('Applied');

  useEffect(() => {
    if (editingApplication) {
      setCompany(editingApplication.company);
      setRole(editingApplication.role);
      setDate(editingApplication.date);
      setStatus(editingApplication.status);
    } else {
      resetForm();
    }
  }, [editingApplication]);

  function resetForm() {
    setCompany('');
    setRole('');
    setDate('');
    setStatus('Applied');
  }

  function handleSubmit(e) {
    e.preventDefault();

    const application = {
      company: company.trim(),
      role: role.trim(),
      date,
      status
    };

    if (editingApplication) {
      onUpdateApplication({
        ...application,
        id: editingApplication.id
      });
    } else {
      // Database automatically generates the ID
      onAddApplication(application);
    }

    resetForm();
  }

  function handleCancel() {
    resetForm();
    onCancelEdit();
  }

  return (
    <section className="application-form">
      <h2>
        {editingApplication
          ? 'Edit Application'
          : 'Add New Application'}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Company Name</label>
          <input
            type="text"
            placeholder="e.g. Google"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Job Role</label>
          <input
            type="text"
            placeholder="e.g. Software Engineer"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Application Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Application Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            {editingApplication
              ? 'Update Application'
              : 'Add Application'}
          </button>

          {editingApplication && (
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ApplicationForm;
