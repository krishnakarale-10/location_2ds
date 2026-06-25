import { createContext, useContext, useState, useEffect } from 'react';
import { userAPI, driverAPI } from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user/driver is logged in on mount
    const savedUser = localStorage.getItem('user');
    const savedDriver = localStorage.getItem('driver');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedDriver) {
      setDriver(JSON.parse(savedDriver));
    }
    setLoading(false);
  }, []);

  const loginUser = async (credentials) => {
    const response = await userAPI.login(credentials);
    const userData = response.data.data;
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    return response;
  };

  const registerUser = async (userData) => {
    const response = await userAPI.register(userData);
    return response;
  };

  const logoutUser = async () => {
    await userAPI.logout();
    setUser(null);
    localStorage.removeItem('user');
  };

  const loginDriver = async (credentials) => {
    const response = await driverAPI.login(credentials);
    const driverData = response.data.data;
    setDriver(driverData);
    localStorage.setItem('driver', JSON.stringify(driverData));
    return response;
  };

  const registerDriver = async (driverData) => {
    const response = await driverAPI.register(driverData);
    return response;
  };

  const logoutDriver = async () => {
    await driverAPI.logout();
    setDriver(null);
    localStorage.removeItem('driver');
  };

  const value = {
    user,
    driver,
    loading,
    loginUser,
    registerUser,
    logoutUser,
    loginDriver,
    registerDriver,
    logoutDriver,
    isUserLoggedIn: !!user,
    isDriverLoggedIn: !!driver
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
