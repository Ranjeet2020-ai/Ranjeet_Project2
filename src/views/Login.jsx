import { useState, useEffect } from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [showRegister, setShowRegister] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    alert('Logged out successfully!');
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    navigate('/profile'); // Redirect to profile after login
  };

  if (isLoggedIn) {
    return (
      <div style={styles.loggedInContainer}>
        <h1>Already Logged In</h1>
        <p>You are already logged in. You can:</p>
        <div style={styles.buttonGroup}>
          <button 
            onClick={() => navigate('/profile')}
            style={styles.primaryButton}
          >
            Go to Profile
          </button>
          <button 
            onClick={handleLogout}
            style={styles.secondaryButton}
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {!showRegister ? (
        <>
          <LoginForm onLoginSuccess={handleLoginSuccess} />
          <p style={styles.switchText}>
            Don't have an account?{' '}
            <button 
              onClick={() => setShowRegister(true)} 
              style={styles.switchButton}
            >
              Register here
            </button>
          </p>
        </>
      ) : (
        <>
          <RegisterForm />
          <p style={styles.switchText}>
            Already have an account?{' '}
            <button 
              onClick={() => setShowRegister(false)} 
              style={styles.switchButton}
            >
              Login here
            </button>
          </p>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
    minHeight: '500px'
  },
  loggedInContainer: {
    padding: '40px',
    textAlign: 'center',
    maxWidth: '500px',
    margin: '0 auto',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    minHeight: '300px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  },
  switchText: {
    textAlign: 'center',
    marginTop: '30px',
    fontSize: '16px',
    color: '#666',
  },
  switchButton: {
    background: 'none',
    border: 'none',
    color: '#007bff',
    cursor: 'pointer',
    fontSize: '16px',
    textDecoration: 'underline',
    padding: '0',
    fontWeight: '600',
  },
  buttonGroup: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center',
    marginTop: '30px',
    flexWrap: 'wrap'
  },
  primaryButton: {
    padding: '12px 30px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
    minWidth: '150px'
  },
  secondaryButton: {
    padding: '12px 30px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
    minWidth: '150px'
  },
};

export default Login;
