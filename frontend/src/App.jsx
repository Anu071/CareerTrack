
import { useEffect, useState } from 'react';

import API from './api/ApplicationApi.js';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';
import AuthForm from './components/AuthForm';

import './App.css';

function App() {
  const [applications, setApplications] = useState([]);
  const [editingApplication, setEditingApplication] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Load applications after login
  useEffect(() => {
    if (!user) {
      setApplications([]);
      return;
    }

    setLoading(true);
    setError('');

    API.get('/applications')
      .then((response) => {
        setApplications(response.data);
      })
      .catch((err) => {
        console.error('Fetch Error:', err);
        setError(
          err.response
            ? `Backend error: ${err.response.status}`
            : 'Unable to connect to backend.'
        );
      })
      .finally(() => setLoading(false));
  }, [user]);

  // Login
  async function handleLogin(credentials) {
    const response = await API.post('/auth/login', credentials);

    localStorage.setItem('token', response.data.token);

    const loggedInUser = {
      name: response.data.name,
      email: response.data.email
    };

    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  }

  // Register
  async function handleRegister(userData) {
    await API.post('/auth/register', userData);

    // Switch to login after successful registration
    alert('Registration successful! Please login.');
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    setUser(null);
    setApplications([]);
    setEditingApplication(null);
    setError('');
  }

  // Add application
  async function handleAddApplication(application) {
    try {
      const response = await API.post('/applications', application);
      setApplications((prev) => [...prev, response.data]);
    } catch (err) {
      console.error('Add Error:', err);
      alert('Unable to add application.');
    }
  }

  // Delete application
  async function handleDeleteApplication(id) {
    try {
      await API.delete(`/applications/${id}`);
      setApplications((prev) => prev.filter((app) => app.id !== id));
    } catch (err) {
      console.error('Delete Error:', err);
      alert('Unable to delete application.');
    }
  }

  // Edit application
  function handleEditApplication(application) {
    setEditingApplication(application);
  }

  // Update application
  async function handleUpdateApplication(updatedApplication) {
    try {
      const response = await API.put(
        `/applications/${updatedApplication.id}`,
        updatedApplication
      );

      setApplications((prev) =>
        prev.map((app) =>
          app.id === updatedApplication.id ? response.data : app
        )
      );

      setEditingApplication(null);
    } catch (err) {
      console.error('Update Error:', err);
      alert('Unable to update application.');
    }
  }

  // Search and filter
  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.role.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === 'All' || app.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app">
      <Navbar
        user={user}
        onLogout={handleLogout}
      />

      <main>
        {!user ? (
          <AuthForm
            onLogin={handleLogin}
            onRegister={handleRegister}
          />
        ) : (
          <>
            <Dashboard applications={applications} />

            <ApplicationForm
              onAddApplication={handleAddApplication}
              editingApplication={editingApplication}
              onUpdateApplication={handleUpdateApplication}
              onCancelEdit={() => setEditingApplication(null)}
            />

            <section className="filters">
              <input
                type="text"
                placeholder="Search company or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </section>

            {loading && <p>Loading applications...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
              <ApplicationList
                applications={filteredApplications}
                onDelete={handleDeleteApplication}
                onEdit={handleEditApplication}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
