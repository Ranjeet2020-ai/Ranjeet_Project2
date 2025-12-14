import React, { useState } from 'react';
import useForm from '../hooks/formHooks';
import { useAuthentication } from '../hooks/apiHooks';

const LoginForm = ({ onLoginSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { postLogin } = useAuthentication();

  const initValues = {
    username: "",
    password: "",
  };

  const doLogin = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('Logging in with:', inputs);
      const result = await postLogin(inputs);
      console.log('Login successful:', result);
      
      // Call the success callback if provided
      if (onLoginSuccess) {
        onLoginSuccess();
      } else {
        // Fallback: show alert and redirect
        alert('Login successful! Redirecting to profile...');
        window.location.href = '/profile';
      }
    } catch (err) {
      console.error('Login failed:', err);
      setError(err.message || 'Login failed. Please try again.');
      alert('Login failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const { inputs, handleInputChange, handleSubmit } = useForm(
    doLogin,
    initValues
  );

  return (
    <div style={styles.container}>
      <h1>Login</h1>
      {error && <div style={styles.error}>{error}</div>}
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label htmlFor="loginuser" style={styles.label}>Username</label>
          <input
            name="username"
            type="text"
            id="loginuser"
            value={inputs.username}
            onChange={handleInputChange}
            autoComplete="username"
            style={styles.input}
            placeholder="Enter username"
            disabled={loading}
            required
          />
        </div>
        <div style={styles.formGroup}>
          <label htmlFor="loginpassword" style={styles.label}>Password</label>
          <input
            name="password"
            type="password"
            id="loginpassword"
            value={inputs.password}
            onChange={handleInputChange}
            autoComplete="current-password"
            style={styles.input}
            placeholder="Enter password"
            disabled={loading}
            required
          />
        </div>
        <button 
          type="submit" 
          style={styles.button}
          disabled={loading}
        >
          {loading ? (
            <>
              <span style={{ marginRight: '8px' }}>⏳</span>
              Logging in...
            </>
          ) : 'Login'}
        </button>
      </form>
      
      <div style={styles.demoInfo}>
        <h3 style={{ marginTop: 0 }}>Demo Information</h3>
        <p><strong>This is a mock login system:</strong></p>
        <ul style={{ paddingLeft: '20px', margin: '10px 0' }}>
          <li>Any username/password will work</li>
          <li>No real authentication happens</li>
          <li>Data is stored in browser's LocalStorage</li>
          <li>Perfect for testing and learning</li>
        </ul>
        <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
          In a real application, this would connect to a backend API.
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '500px',
    margin: '0 auto',
    padding: '30px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontWeight: '600',
    fontSize: '15px',
    color: '#333',
  },
  input: {
    padding: '14px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '16px',
    transition: 'border-color 0.3s',
  },
  inputFocus: {
    borderColor: '#007bff',
    outline: 'none',
    boxShadow: '0 0 0 3px rgba(0, 123, 255, 0.1)',
  },
  button: {
    padding: '15px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '10px',
    fontWeight: '600',
    transition: 'background-color 0.3s',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
    cursor: 'not-allowed',
  },
  error: {
    color: '#dc3545',
    backgroundColor: '#f8d7da',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '20px',
    border: '1px solid #f5c6cb',
  },
  demoInfo: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    fontSize: '14px',
    border: '1px solid #e9ecef',
  },
};

// Add focus style dynamically
const addFocusStyle = () => {
  const style = document.createElement('style');
  style.textContent = `
    input:focus {
      border-color: #007bff !important;
      outline: none;
      box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1) !important;
    }
    
    button:disabled {
      background-color: #ccc !important;
      cursor: not-allowed !important;
    }
  `;
  document.head.appendChild(style);
};

// Call this function once
addFocusStyle();

export default LoginForm;
