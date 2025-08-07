// Local authentication is being used - no server required

interface User {
  id: number;
  username: string;
  email: string;
  createdAt: string;
  isAdmin?: boolean;
}

interface UserCredentials {
  username: string;
  email: string;
  password: string;
}


// Mock admin user
const ADMIN_CREDENTIALS = {
  email: 'authorsilentoath@gmail.com',
  password: 'admin123',
  username: 'Admin',
  id: 1,
  createdAt: new Date().toISOString()
};

export const authService = {
  async register({ username, email, password }: UserCredentials): Promise<User> {
    // For demo purposes, we'll simulate a successful registration
    // In a real app, this would be a server request
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
    
    if (email === ADMIN_CREDENTIALS.email) {
      throw new Error('This email is reserved for admin use');
    }
    
    // Return a mock user
    return {
      id: Math.floor(Math.random() * 10000),
      username,
      email,
      createdAt: new Date().toISOString()
    };
  },

  async login(email: string, password: string): Promise<User> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Check for admin login
    if (email === ADMIN_CREDENTIALS.email) {
      if (password === ADMIN_CREDENTIALS.password) {
        return { ...ADMIN_CREDENTIALS, isAdmin: true };
      }
      throw new Error('Invalid password');
    }
    
    // For non-admin users, we'll just return a mock user
    // In a real app, this would be a server request
    return {
      id: Math.floor(Math.random() * 10000),
      username: email.split('@')[0],
      email,
      createdAt: new Date().toISOString(),
      isAdmin: false
    };
  },

  async logout(): Promise<void> {
    // Clear any stored user data
    localStorage.removeItem('user');
  }
};
