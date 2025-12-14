const Home = () => {
  const checkAuthStatus = () => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    alert(`Auth Status:\nToken: ${token ? '✅ Present' : '❌ Missing'}\nUser: ${user ? '✅ Present' : '❌ Missing'}`);
    
    console.log('Token:', token);
    console.log('User:', user ? JSON.parse(user) : 'No user data');
  };

  const mockLogin = () => {
    const mockUser = {
      id: 999,
      username: 'testuser',
      email: 'test@example.com',
      full_name: 'Test User'
    };
    
    localStorage.setItem('token', 'test-token-' + Date.now());
    localStorage.setItem('user', JSON.stringify(mockUser));
    
    alert('Mock login successful! Check Profile page now.');
  };

  const clearAuth = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    alert('Authentication data cleared!');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Welcome to Form Management System</h1>
      <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px', lineHeight: '1.6' }}>
        This application demonstrates form handling in React with custom hooks and API integration.
      </p>
      
      <div style={{ 
        backgroundColor: '#e7f3ff', 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '30px'
      }}>
        <h2>Quick Debug Tools</h2>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <button 
            onClick={checkAuthStatus}
            style={{ padding: '10px 20px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px' }}
          >
            Check Auth Status
          </button>
          <button 
            onClick={mockLogin}
            style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}
          >
            Mock Login
          </button>
          <button 
            onClick={clearAuth}
            style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}
          >
            Clear Auth
          </button>
        </div>
        <p><small>Use these buttons to test authentication without using the forms.</small></p>
      </div>
      
      <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h2>Features:</h2>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '10px' }}>Custom form hooks for state management</li>
          <li style={{ marginBottom: '10px' }}>API integration with mock authentication</li>
          <li style={{ marginBottom: '10px' }}>User registration and login forms</li>
          <li style={{ marginBottom: '10px' }}>Profile page with user data</li>
          <li style={{ marginBottom: '10px' }}>Form validation and error handling</li>
          <li style={{ marginBottom: '10px' }}>Routing between different pages</li>
          <li style={{ marginBottom: '10px' }}>LocalStorage for token management</li>
        </ul>
      </div>
      
      <div style={{ background: '#e7f3ff', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h2>How to Use:</h2>
        <ol style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '10px' }}>Click "Login" in the navigation</li>
          <li style={{ marginBottom: '10px' }}>Try the login form (use any username/password)</li>
          <li style={{ marginBottom: '10px' }}>Click "Register here" to switch to registration form</li>
          <li style={{ marginBottom: '10px' }}>Fill the registration form</li>
          <li style={{ marginBottom: '10px' }}>Check the browser console for form data updates</li>
          <li style={{ marginBottom: '10px' }}>Visit "Profile" page to see user data (after login)</li>
          <li style={{ marginBottom: '10px' }}>Click "Logout" to clear authentication data</li>
        </ol>
      </div>
      
      <div style={{ background: '#fff3cd', padding: '15px', borderRadius: '6px', borderLeft: '4px solid #ffc107' }}>
        <p>
          <strong>Note:</strong> Check your browser console (F12) to see form data 
          being logged in real-time as you type.
        </p>
      </div>
    </div>
  );
};

export default Home;
