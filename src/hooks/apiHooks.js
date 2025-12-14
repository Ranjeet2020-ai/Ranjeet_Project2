// Authentication hooks
export const useAuthentication = () => {
  const postLogin = async (inputs) => {
    console.log('Attempting login with:', inputs);
    
    // Mock API response for development
    // In production, replace with real API call
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockResponse = {
          token: 'mock-jwt-token-' + Date.now(),
          user: {
            id: 1,
            username: inputs.username,
            email: inputs.username + '@example.com',
            full_name: 'Mock User',
            created_at: new Date().toISOString()
          }
        };
        
        // Save to localStorage
        localStorage.setItem('token', mockResponse.token);
        localStorage.setItem('user', JSON.stringify(mockResponse.user));
        
        console.log('Mock login successful');
        resolve(mockResponse);
      }, 1000);
    });
  };

  return { postLogin };
};

// User hooks
export const useUser = () => {
  const getUserByToken = async () => {
    console.log('Getting user by token...');
    
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');
        
        if (!token || !userStr) {
          reject(new Error('No user logged in. Please login first.'));
          return;
        }
        
        try {
          const user = JSON.parse(userStr);
          console.log('Found user:', user);
          resolve(user);
        } catch (error) {
          reject(new Error('Failed to parse user data'));
        }
      }, 500);
    });
  };

  const postUser = async (userData) => {
    console.log('Registering user:', userData);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockResponse = {
          id: Date.now(),
          username: userData.username,
          email: userData.email,
          message: 'User registered successfully! (Mock)'
        };
        
        console.log('Registration successful:', mockResponse);
        resolve(mockResponse);
      }, 1000);
    });
  };

  return { getUserByToken, postUser };
};
