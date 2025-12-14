import { Link } from 'react-router-dom';

const Layout = ({ children }) => {
  const isLoggedIn = !!localStorage.getItem('token');
  
  return (
    <div>
      <nav style={styles.nav}>
        <div style={styles.navContent}>
          <Link to="/" style={styles.navLink}>Home</Link>
          <Link to="/login" style={styles.navLink}>Login</Link>
          <Link to="/profile" style={styles.navLink}>Profile</Link>
          <Link to="/logout" style={styles.navLink}>Logout</Link>
          {isLoggedIn && (
            <span style={styles.loginStatus}>
              ✅ Logged in
            </span>
          )}
        </div>
      </nav>
      <main style={styles.main}>
        {children}
      </main>
    </div>
  );
};

const styles = {
  nav: {
    backgroundColor: '#333',
    padding: '1rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  navContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  navLink: {
    color: 'white',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    transition: 'background-color 0.3s',
  },
  loginStatus: {
    marginLeft: 'auto',
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  main: {
    maxWidth: '1200px',
    margin: '2rem auto',
    padding: '0 1rem',
  },
};

export default Layout;
