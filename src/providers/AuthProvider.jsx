'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useSession, signOut } from '@/lib/auth-client';
import axiosInstance from '@/lib/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const { data: session, isPending: isSessionPending } = useSession();
  const [dbUser, setDbUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const syncUserWithBackend = useCallback(async (email) => {
    try {
      setAuthLoading(true);
      // 1. Get JWT Token from Express Server
      const jwtRes = await axiosInstance.post('/auth/jwt', { email });
      if (jwtRes.data?.token) {
        localStorage.setItem('blood_access_token', jwtRes.data.token);
      }

      // 2. Fetch Full User Profile (role, status, bloodGroup, address) from MongoDB
      const userRes = await axiosInstance.get(`/users/${email}`);
      if (userRes.data?.success) {
        setDbUser(userRes.data.data);
      }
    } catch (error) {
      console.error('Failed to sync user with backend:', error);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isSessionPending) {
      setAuthLoading(true);
      return;
    }

    if (session?.user?.email) {
      syncUserWithBackend(session.user.email);
    } else {
      localStorage.removeItem('blood_access_token');
      setDbUser(null);
      setAuthLoading(false);
    }
  }, [session, isSessionPending, syncUserWithBackend]);

  const logoutUser = async () => {
    try {
      await axiosInstance.post('/auth/logout');
      localStorage.removeItem('blood_access_token');
      setDbUser(null);
      await signOut();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const refreshProfile = async () => {
    if (session?.user?.email) {
      await syncUserWithBackend(session.user.email);
    }
  };

  const authInfo = {
    sessionUser: session?.user || null,
    user: dbUser,
    role: dbUser?.role || 'donor',
    status: dbUser?.status || 'active',
    loading: isSessionPending || authLoading,
    logoutUser,
    refreshProfile,
  };

  return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
