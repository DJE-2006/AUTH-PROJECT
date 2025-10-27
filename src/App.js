import React, { useState, useRef, useEffect } from 'react';
import { AlertCircle, CheckCircle, Lock, Mail, User, LogOut, LayoutDashboard, Users, Activity, Settings } from 'lucide-react';
import './App.css';

const App = () => {
  const [currentPage, setCurrentPage] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  // load users from localStorage (fallback to demo user)
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('users');
      return saved ? JSON.parse(saved) : [{ email: 'demo@example.com', password: 'demo123', name: 'Demo User' }];
    } catch {
      return [{ email: 'demo@example.com', password: 'demo123', name: 'Demo User' }];
    }
  });

  // persist users to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('users', JSON.stringify(users));
    } catch {
      // ignore storage errors (quota, privacy mode)
    }
  }, [users]);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const timeoutRef = useRef(null);
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

  const LoginPage = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleSubmit = () => {
      setError('');
      setSuccess('');

      const email = formData.email.trim();
      const password = formData.password;

      if (!email || !password) {
        setError('Email and password are required');
        return;
      }

      if (!isValidEmail(email)) {
        setError('Please enter a valid email address');
        return;
      }

      const user = users.find(
        u => u.email === email && u.password === password
      );

      if (user) {
        setIsLoggedIn(true);
        setCurrentUser(user);
        setSuccess('Login successful!');
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
          setCurrentPage('dashboard');
          setSuccess('');
          timeoutRef.current = null;
        }, 1000);
      } else {
        setError('Invalid email or password');
      }
    };

    return (
      <div className="page-container login-bg">
        <div className="auth-card">
          <div className="auth-header">
            <div className="icon-circle login-icon">
              <Lock className="icon" />
            </div>
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">Sign in to your account</p>
          </div>

          {error && (
            <div className="alert alert-error">
              <AlertCircle className="alert-icon" />
              <span className="alert-text">{error}</span>
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              <CheckCircle className="alert-icon" />
              <span className="alert-text">{success}</span>
            </div>
          )}

          <div className="form-container">
            <div className="form-group">
              <label className="form-label">Email</label>
              <div className="input-wrapper">
                <Mail className="input-icon" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="form-input"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrapper">
                <Lock className="input-icon" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="form-input"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <button type="button" onClick={handleSubmit} className="btn btn-primary login-btn">
              Sign In
            </button>
          </div>

          <div className="auth-footer">
            <p className="footer-text">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => { setCurrentPage('register'); setError(''); setSuccess(''); }}
                className="link-btn login-link"
              >
                Sign up
              </button>
            </p>
          </div>

          <div className="demo-credentials">
            <p className="demo-title">Demo Credentials:</p>
            <p className="demo-text">Email: demo@example.com</p>
            <p className="demo-text">Password: demo123</p>
          </div>
        </div>
      </div>
    );
  };

  const RegisterPage = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });

    const handleSubmit = () => {
      setError('');
      setSuccess('');

      const name = formData.name.trim();
      const email = formData.email.trim();
      const password = formData.password;
      const confirmPassword = formData.confirmPassword;

      if (!name || !email || !password || !confirmPassword) {
        setError('All fields are required');
        return;
      }

      if (!isValidEmail(email)) {
        setError('Please enter a valid email address');
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }

      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }

      if (users.find(u => u.email === email)) {
        setError('Email already registered');
        return;
      }

      const newUser = {
        name,
        email,
        password
      };

      setUsers(prev => [...prev, newUser]);
      setSuccess('Registration successful! Redirecting to login...');

      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setCurrentPage('login');
        setSuccess('');
        timeoutRef.current = null;
      }, 2000);
    };

    return (
      <div className="page-container register-bg">
        <div className="auth-card">
          <div className="auth-header">
            <div className="icon-circle register-icon">
              <User className="icon" />
            </div>
            <h1 className="auth-title">Create Account</h1>
            <p className="auth-subtitle">Join us today</p>
          </div>

          {error && (
            <div className="alert alert-error">
              <AlertCircle className="alert-icon" />
              <span className="alert-text">{error}</span>
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              <CheckCircle className="alert-icon" />
              <span className="alert-text">{success}</span>
            </div>
          )}

          <div className="form-container">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-wrapper">
                <User className="input-icon" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="form-input"
                  placeholder="Enter your name"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <div className="input-wrapper">
                <Mail className="input-icon" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="form-input"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrapper">
                <Lock className="input-icon" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="form-input"
                  placeholder="Create a password"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div className="input-wrapper">
                <Lock className="input-icon" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="form-input"
                  placeholder="Confirm your password"
                />
              </div>
            </div>

            <button type="button" onClick={handleSubmit} className="btn btn-primary register-btn">
              Create Account
            </button>
          </div>

          <div className="auth-footer">
            <p className="footer-text">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => { setCurrentPage('login'); setError(''); setSuccess(''); }}
                className="link-btn register-link"
              >
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  };

  const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'profile'
    const [profileData, setProfileData] = useState({
      name: currentUser?.name || '',
      email: currentUser?.email || '',
      currentPassword: '',
      newPassword: '',
      confirmNewPassword: ''
    });

    // keep profile form in sync when currentUser changes
    useEffect(() => {
      setProfileData({
        name: currentUser?.name || '',
        email: currentUser?.email || '',
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: ''
      });
    }, [currentUser]);

    const handleLogout = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      setIsLoggedIn(false);
      setCurrentUser(null);
      setCurrentPage('login');
      setError('');
      setSuccess('');
    };

    const handleProfileSave = () => {
      setError('');
      setSuccess('');

      if (!currentUser) {
        setError('No user signed in');
        return;
      }

      const name = profileData.name.trim();
      const email = profileData.email.trim();
      const currentPassword = profileData.currentPassword;
      const newPassword = profileData.newPassword;
      const confirmNewPassword = profileData.confirmNewPassword;

      if (!name || !email) {
        setError('Name and email are required');
        return;
      }

      if (!/^\S+@\S+\.\S+$/.test(email)) {
        setError('Please enter a valid email address');
        return;
      }

      // if changing email, ensure it's not used by another user
      const emailTaken = users.some(u => u.email === email && u.email !== currentUser.email);
      if (emailTaken) {
        setError('Email already in use by another account');
        return;
      }

      // handle password change if requested
      let finalPassword = currentUser.password;
      if (newPassword || confirmNewPassword || currentPassword) {
        if (!currentPassword) {
          setError('Enter your current password to change password');
          return;
        }
        if (currentPassword !== currentUser.password) {
          setError('Current password is incorrect');
          return;
        }
        if (newPassword.length < 6) {
          setError('New password must be at least 6 characters');
          return;
        }
        if (newPassword !== confirmNewPassword) {
          setError('New passwords do not match');
          return;
        }
        finalPassword = newPassword;
      }

      // update users list
      setUsers(prev =>
        prev.map(u =>
          u.email === currentUser.email
            ? { ...u, name, email, password: finalPassword }
            : u
        )
      );

      // update currentUser in state
      const updatedUser = { ...currentUser, name, email, password: finalPassword };
      setCurrentUser(updatedUser);

      setSuccess('Profile updated successfully');

      // clear sensitive fields
      setProfileData(pd => ({ ...pd, currentPassword: '', newPassword: '', confirmNewPassword: '' }));

      // optionally return to overview tab
      timeoutRef.current && clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setActiveTab('overview');
        timeoutRef.current = null;
      }, 1000);
    };

    return (
      <div className="dashboard">
        <header className="dashboard-header">
          <div className="header-content">
            <div className="header-left">
              <div className="dashboard-icon-wrapper">
                <LayoutDashboard className="dashboard-icon" />
              </div>
              <h1 className="dashboard-title">Dashboard</h1>
            </div>

            <div className="header-right" style={{ alignItems: 'center' }}>
              <nav aria-label="Dashboard tabs" style={{ display: 'flex', gap: '0.5rem', marginRight: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`link-btn ${activeTab === 'overview' ? 'login-link' : ''}`}
                  aria-pressed={activeTab === 'overview'}
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className={`link-btn ${activeTab === 'profile' ? 'register-link' : ''}`}
                  aria-pressed={activeTab === 'profile'}
                >
                  Profile
                </button>
              </nav>

              <div className="user-info" style={{ textAlign: 'right', marginRight: '1rem' }}>
                <p className="user-name">{currentUser?.name}</p>
                <p className="user-email">{currentUser?.email}</p>
              </div>

              <button type="button" onClick={handleLogout} className="logout-btn">
                <LogOut className="logout-icon" />
                Logout
              </button>
            </div>
          </div>
        </header>

        <main className="dashboard-main">
          {activeTab === 'overview' && (
            <>
              <div className="welcome-section">
                <h2 className="welcome-title">Welcome back, {currentUser?.name}! 👋</h2>
                <p className="welcome-subtitle">Here's what's happening with your account today.</p>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-header">
                    <div className="stat-icon-wrapper stat-icon-blue">
                      <Users className="stat-icon" />
                    </div>
                    <span className="stat-number">1,234</span>
                  </div>
                  <h3 className="stat-title">Total Users</h3>
                  <p className="stat-change stat-positive">↑ 12% from last month</p>
                </div>

                <div className="stat-card">
                  <div className="stat-header">
                    <div className="stat-icon-wrapper stat-icon-purple">
                      <Activity className="stat-icon" />
                    </div>
                    <span className="stat-number">5,678</span>
                  </div>
                  <h3 className="stat-title">Active Sessions</h3>
                  <p className="stat-change stat-positive">↑ 8% from last week</p>
                </div>

                <div className="stat-card">
                  <div className="stat-header">
                    <div className="stat-icon-wrapper stat-icon-green">
                      <Settings className="stat-icon" />
                    </div>
                    <span className="stat-number">42</span>
                  </div>
                  <h3 className="stat-title">Projects</h3>
                  <p className="stat-change stat-info">3 active projects</p>
                </div>
              </div>

              <div className="activity-section">
                <h3 className="activity-title">Recent Activity</h3>
                <div className="activity-list">
                  {[
                    { action: 'Logged in successfully', time: 'Just now', color: 'activity-blue' },
                    { action: 'Profile updated', time: '2 hours ago', color: 'activity-green' },
                    { action: 'New project created', time: 'Yesterday', color: 'activity-purple' },
                    { action: 'Settings changed', time: '2 days ago', color: 'activity-orange' }
                  ].map((activity, index) => (
                    <div key={index} className="activity-item">
                      <div className={`activity-dot ${activity.color}`}></div>
                      <div className="activity-content">
                        <p className="activity-action">{activity.action}</p>
                        <p className="activity-time">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'profile' && (
            <div style={{ maxWidth: '40rem', margin: '0 auto' }}>
              {(error || success) && (
                <div role="status" aria-live="polite" style={{ marginBottom: '1rem' }}>
                  {error && (
                    <div className="alert alert-error" role="alert">
                      <AlertCircle className="alert-icon" />
                      <span className="alert-text">{error}</span>
                    </div>
                  )}
                  {success && (
                    <div className="alert alert-success" role="status">
                      <CheckCircle className="alert-icon" />
                      <span className="alert-text">{success}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="auth-card" style={{ padding: '1.25rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Edit Profile</h2>

                <div className="form-container">
                  <div className="form-group">
                    <label className="form-label">Full name</label>
                    <div className="input-wrapper">
                      <User className="input-icon" />
                      <input
                        className="form-input"
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        placeholder="Your name"
                        type="text"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <div className="input-wrapper">
                      <Mail className="input-icon" />
                      <input
                        className="form-input"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        placeholder="Your email"
                        type="email"
                      />
                    </div>
                  </div>

                  <div style={{ marginTop: '0.5rem', marginBottom: '0.25rem', color: '#6b7280', fontSize: '0.9rem' }}>
                    Change password (optional)
                  </div>

                  <div className="form-group">
                    <label className="form-label">Current password</label>
                    <div className="input-wrapper">
                      <Lock className="input-icon" />
                      <input
                        className="form-input"
                        value={profileData.currentPassword}
                        onChange={(e) => setProfileData({ ...profileData, currentPassword: e.target.value })}
                        placeholder="Current password"
                        type="password"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">New password</label>
                    <div className="input-wrapper">
                      <Lock className="input-icon" />
                      <input
                        className="form-input"
                        value={profileData.newPassword}
                        onChange={(e) => setProfileData({ ...profileData, newPassword: e.target.value })}
                        placeholder="New password"
                        type="password"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Confirm new password</label>
                    <div className="input-wrapper">
                      <Lock className="input-icon" />
                      <input
                        className="form-input"
                        value={profileData.confirmNewPassword}
                        onChange={(e) => setProfileData({ ...profileData, confirmNewPassword: e.target.value })}
                        placeholder="Confirm new password"
                        type="password"
                      />
                    </div>
                  </div>

                  <button type="button" onClick={handleProfileSave} className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    Save changes
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  };

  if (isLoggedIn && currentPage === 'dashboard') {
    return <Dashboard />;
  }

  return currentPage === 'login' ? <LoginPage /> : <RegisterPage />;
};

export default App;