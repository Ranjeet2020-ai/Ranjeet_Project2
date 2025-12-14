import { useState, useEffect, useRef } from 'react';
import { useUser } from '../hooks/apiHooks';

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const hasFetched = useRef(false);
  
  const { getUserByToken } = useUser();

  useEffect(() => {
    // Prevent multiple fetches
    if (hasFetched.current) return;
    
    const fetchUserData = async () => {
      hasFetched.current = true;
      
      try {
        setLoading(true);
        console.log('Fetching user data...');
        const data = await getUserByToken();
        console.log('User data received:', data);
        setUserData(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching user data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
    
    // Cleanup function
    return () => {
      // Reset on unmount if needed
    };
  }, [getUserByToken]);

  const checkLocalStorage = () => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    console.log('LocalStorage Token:', token);
    console.log('LocalStorage User:', user);
    alert(`Token: ${token ? 'Present' : 'Missing'}\nUser: ${user ? 'Present' : 'Missing'}`);
  };

  const forceRefresh = () => {
    hasFetched.current = false;
    setLoading(true);
    setError(null);
    setUserData(null);
    
    // Trigger re-fetch
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  if (loading) {
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        minHeight: '300px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{ 
          fontSize: '18px', 
          color: '#666',
          marginBottom: '20px'
        }}>
          Loading profile...
        </div>
        <div style={{
          width: '50px',
          height: '50px',
          border: '5px solid #f3f3f3',
          borderTop: '5px solid #007bff',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <style>
          {`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}
        </style>
        <button 
          onClick={checkLocalStorage}
          style={{ 
            marginTop: '30px', 
            padding: '10px 20px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Check LocalStorage Status
        </button>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        padding: '20px', 
        maxWidth: '600px', 
        margin: '0 auto',
        minHeight: '400px'
      }}>
        <div style={{ 
          color: '#dc3545', 
          backgroundColor: '#f8d7da',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '30px',
          border: '1px solid #f5c6cb'
        }}>
          <h3 style={{ marginTop: 0 }}>⚠️ Error Loading Profile</h3>
          <p><strong>Message:</strong> {error}</p>
          <p>This usually happens when:</p>
          <ul style={{ paddingLeft: '20px', margin: '10px 0' }}>
            <li>You haven't logged in yet</li>
            <li>Your session has expired</li>
            <li>There's an issue with the stored data</li>
          </ul>
        </div>
        
        <div style={{ 
          backgroundColor: '#e7f3ff',
          padding: '25px',
          borderRadius: '8px',
          border: '1px solid #b8daff'
        }}>
          <h3 style={{ marginTop: 0, color: '#0c5460' }}>How to Fix This:</h3>
          <ol style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
            <li><strong>Go to the Login page</strong> (click Login in navigation)</li>
            <li><strong>Enter any username and password</strong> (it's a mock login)</li>
            <li><strong>Click the Login button</strong></li>
            <li><strong>Return to this Profile page</strong></li>
          </ol>
          
          <div style={{ 
            display: 'flex', 
            gap: '10px', 
            marginTop: '20px',
            flexWrap: 'wrap'
          }}>
            <button 
              onClick={checkLocalStorage}
              style={{ 
                padding: '10px 20px',
                backgroundColor: '#17a2b8',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                flex: '1',
                minWidth: '200px'
              }}
            >
              🔍 Check LocalStorage
            </button>
            
            <button 
              onClick={forceRefresh}
              style={{ 
                padding: '10px 20px',
                backgroundColor: '#ffc107',
                color: '#212529',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                flex: '1',
                minWidth: '200px'
              }}
            >
              🔄 Refresh Page
            </button>
            
            <button 
              onClick={() => {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                alert('LocalStorage cleared! Please login again.');
                window.location.href = '/login';
              }}
              style={{ 
                padding: '10px 20px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                flex: '1',
                minWidth: '200px'
              }}
            >
              🗑️ Clear Data & Login
            </button>
          </div>
          
          <div style={{ 
            marginTop: '20px', 
            padding: '15px',
            backgroundColor: 'white',
            borderRadius: '6px',
            fontSize: '14px'
          }}>
            <p><strong>Current Status:</strong></p>
            <p>Token: {localStorage.getItem('token') ? '✅ Present' : '❌ Missing'}</p>
            <p>User Data: {localStorage.getItem('user') ? '✅ Present' : '❌ Missing'}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '20px', 
      maxWidth: '800px', 
      margin: '0 auto',
      minHeight: '500px'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px'
      }}>
        <h1 style={{ margin: 0 }}>👤 User Profile</h1>
        <button 
          onClick={forceRefresh}
          style={{ 
            padding: '8px 16px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Refresh Data
        </button>
      </div>
      
      <div style={{ 
        background: 'white', 
        borderRadius: '12px', 
        padding: '30px', 
        boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
        marginBottom: '30px'
      }}>
        <h2 style={{ 
          color: '#333', 
          marginBottom: '25px',
          paddingBottom: '15px',
          borderBottom: '2px solid #f0f0f0'
        }}>Profile Information</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr',
          gap: '15px'
        }}>
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            padding: '15px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}>
            <span style={{ 
              fontWeight: 'bold', 
              minWidth: '120px',
              color: '#495057'
            }}>Username:</span>
            <span style={{ 
              fontSize: '16px',
              fontWeight: '500',
              color: '#212529'
            }}>{userData.username}</span>
          </div>
          
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            padding: '15px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}>
            <span style={{ 
              fontWeight: 'bold', 
              minWidth: '120px',
              color: '#495057'
            }}>Email:</span>
            <span style={{ 
              fontSize: '16px',
              color: '#212529'
            }}>{userData.email || 'Not provided'}</span>
          </div>
          
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            padding: '15px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}>
            <span style={{ 
              fontWeight: 'bold', 
              minWidth: '120px',
              color: '#495057'
            }}>User ID:</span>
            <span style={{ 
              fontSize: '16px',
              color: '#212529',
              fontFamily: 'monospace'
            }}>{userData.id}</span>
          </div>
          
          {userData.full_name && (
            <div style={{ 
              display: 'flex',
              alignItems: 'center',
              padding: '15px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px'
            }}>
              <span style={{ 
                fontWeight: 'bold', 
                minWidth: '120px',
                color: '#495057'
              }}>Full Name:</span>
              <span style={{ 
                fontSize: '16px',
                color: '#212529'
              }}>{userData.full_name}</span>
            </div>
          )}
          
          {userData.created_at && (
            <div style={{ 
              display: 'flex',
              alignItems: 'center',
              padding: '15px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px'
            }}>
              <span style={{ 
                fontWeight: 'bold', 
                minWidth: '120px',
                color: '#495057'
              }}>Member Since:</span>
              <span style={{ 
                fontSize: '16px',
                color: '#212529'
              }}>{new Date(userData.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</span>
            </div>
          )}
        </div>
      </div>

      <div style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '25px', 
        borderRadius: '12px',
        marginBottom: '30px'
      }}>
        <h3 style={{ 
          marginTop: 0,
          marginBottom: '20px',
          color: '#495057'
        }}>📊 Raw User Data</h3>
        <pre style={{ 
          background: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          overflowX: 'auto',
          fontSize: '14px',
          maxHeight: '300px',
          overflowY: 'auto',
          margin: 0,
          border: '1px solid #dee2e6'
        }}>
          {JSON.stringify(userData, null, 2)}
        </pre>
      </div>

      <div style={{ 
        backgroundColor: '#e7f3ff', 
        padding: '25px', 
        borderRadius: '12px',
        border: '1px solid #b8daff'
      }}>
        <h3 style={{ 
          marginTop: 0,
          marginBottom: '20px',
          color: '#0c5460'
        }}>🔧 Debug Tools</h3>
        
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
          marginBottom: '20px'
        }}>
          <button 
            onClick={checkLocalStorage}
            style={{ 
              padding: '12px',
              backgroundColor: '#17a2b8',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            🔍 Check LocalStorage
          </button>
          
          <button 
            onClick={forceRefresh}
            style={{ 
              padding: '12px',
              backgroundColor: '#ffc107',
              color: '#212529',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            🔄 Refresh Data
          </button>
          
          <button 
            onClick={() => {
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              alert('Authentication data cleared! Redirecting to login...');
              window.location.href = '/login';
            }}
            style={{ 
              padding: '12px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            🗑️ Clear & Logout
          </button>
        </div>
        
        <div style={{ 
          padding: '15px',
          backgroundColor: 'white',
          borderRadius: '8px',
          fontSize: '14px',
          border: '1px solid #dee2e6'
        }}>
          <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>Current Status:</p>
          <div style={{ 
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap'
          }}>
            <span>Token: {localStorage.getItem('token') ? '✅ Present' : '❌ Missing'}</span>
            <span>User Data: {localStorage.getItem('user') ? '✅ Present' : '❌ Missing'}</span>
            <span>User Loaded: {userData ? '✅ Yes' : '❌ No'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
