import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess } from '../store/authSlice';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);

  // If already logged in, redirect to profile
  useEffect(() => {
    if (token) navigate('/profile');
  }, [token, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Redux action: Send token and id to the global store
        dispatch(loginSuccess({ token: data.token, id: data.id }));
        navigate('/profile'); // Redirect
      } else {
        // Handle invalid credentials
        setError(data.message || 'Invalid username or password');
      }
    } catch (err) {
      setError('Network error occurred: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1>Login</h1>
      <form onSubmit={handleLogin} className="auth-form">
        <div className="input-group">
          <label>Username</label>
          <input 
            type="text" 
            placeholder="e.g., emilys (try any from provided users)" 
            value={username}
            onChange={(e) => setUsername(e.target.value)} 
            required 
            disabled={loading}
          />
        </div>
        
        <div className="input-group">
          <label>Password</label>
          <input 
            type="password" 
            placeholder="e.g., emilyspass (check user's password)" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            required 
            disabled={loading}
          />
        </div>

        {error && <p className="error-msg">Error: {error}</p>}
        
        <button type="submit" className="btn-white" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      {/* Helpful info */}
      <div className="info-box" style={{ marginTop: '20px', padding: '15px', backgroundColor: '#003d99', borderRadius: '5px', color: '#ffffff', border: '2px solid #0052cc' }}>
        <p style={{ margin: '0 0 10px 0', fontSize: '16px' }}><strong>✓ Test Credentials:</strong></p>
        <ul style={{ marginLeft: '20px', fontSize: '14px', margin: '10px 0' }}>
          <li>Username: <code style={{ backgroundColor: '#0052cc', padding: '2px 6px', borderRadius: '3px' }}>emilys</code> | Password: <code style={{ backgroundColor: '#0052cc', padding: '2px 6px', borderRadius: '3px' }}>emilyspass</code></li>
          <li>Username: <code style={{ backgroundColor: '#0052cc', padding: '2px 6px', borderRadius: '3px' }}>michaelw</code> | Password: <code style={{ backgroundColor: '#0052cc', padding: '2px 6px', borderRadius: '3px' }}>michaelwpass</code></li>
          <li>Username: <code style={{ backgroundColor: '#0052cc', padding: '2px 6px', borderRadius: '3px' }}>sophiab</code> | Password: <code style={{ backgroundColor: '#0052cc', padding: '2px 6px', borderRadius: '3px' }}>sophiabpass</code></li>
        </ul>
      </div>
    </div>
  );
};

export default Login;