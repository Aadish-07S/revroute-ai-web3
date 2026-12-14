import React, { createContext, useState, useContext, useEffect } from 'react';
import { driverApi } from '../services/api';
import { storage } from '../utils/storage';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check for existing persisted session on app launch
    const loadSession = async () => {
      try {
        const savedUser = await storage.getItem();
        if (savedUser && savedUser.role === 'Driver') {
          setCurrentUser(savedUser);
        }
      } catch (err) {
        console.warn('Failed to load session:', err);
      } finally {
        setLoading(false);
      }
    };
    loadSession();
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      const user = await driverApi.login({ email, password });
      if (!user || user.role !== 'Driver') {
        throw new Error('Manager accounts must log in via the RevRoute AI Manager Web Portal.');
      }
      setCurrentUser(user);
      await storage.setItem(user);
      return user;
    } catch (err) {
      const errMsg = err.message || 'Login failed. Please check your driver credentials.';
      setError(errMsg);
      throw new Error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setCurrentUser(null);
      setError(null);
      await storage.removeItem();
    } catch (err) {
      console.warn('Logout storage clear error:', err);
    }
  };

  const setDemoDriver = async (driverEmail) => {
    let demoUser;
    if (driverEmail === 'driver1@revroute.ai' || driverEmail === 2) {
      demoUser = {
        id: 2,
        name: 'Ramesh Kumar',
        email: 'driver1@revroute.ai',
        role: 'Driver',
        assigned_vehicle_id: 'TRK-101',
        phone_number: '+91 98765 11111',
        license_number: 'DL-TN01-20210001',
      };
    } else {
      demoUser = {
        id: 3,
        name: 'Suresh Patel',
        email: 'driver2@revroute.ai',
        role: 'Driver',
        assigned_vehicle_id: 'TRK-102',
        phone_number: '+91 98765 22222',
        license_number: 'DL-TN02-20210002',
      };
    }
    setCurrentUser(demoUser);
    await storage.setItem(demoUser);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        user: currentUser, // Alias for screens expecting 'user'
        loading,
        error,
        login,
        logout,
        setDemoDriver,
        switchDemoDriver: setDemoDriver, // Alias for ProfileScreen
        isAuthenticated: !!currentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

