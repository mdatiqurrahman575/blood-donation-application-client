// 'use client';

// import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
// import { useSession, signOut } from '@/lib/auth-client';
// import axiosInstance from '@/lib/axios';

// const AuthContext = createContext(null);

// export const AuthProvider = ({ children }) => {
//   const { data: session, isPending: isSessionPending } = useSession();
//   const [dbUser, setDbUser] = useState(null);
//   const [authLoading, setAuthLoading] = useState(true);

//   const syncUserWithBackend = useCallback(async (email) => {
//     try {
//       setAuthLoading(true);
//       // 1. Get JWT Token from Express Server
//       const jwtRes = await axiosInstance.post('/auth/jwt', { email });
//       if (jwtRes.data?.token) {
//         localStorage.setItem('blood_access_token', jwtRes.data.token);
//       }

//       // 2. Fetch Full User Profile (role, status, bloodGroup, address) from MongoDB
//       const userRes = await axiosInstance.get(`/users/${email}`);
//       if (userRes.data?.success) {
//         setDbUser(userRes.data.data);
//       }
//     } catch (error) {
//       console.error('Failed to sync user with backend:', error);
//     } finally {
//       setAuthLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     if (isSessionPending) {
//       setAuthLoading(true);
//       return;
//     }

//     if (session?.user?.email) {
//       syncUserWithBackend(session.user.email);
//     } else {
//       localStorage.removeItem('blood_access_token');
//       setDbUser(null);
//       setAuthLoading(false);
//     }
//   }, [session, isSessionPending, syncUserWithBackend]);

//   const logoutUser = async () => {
//     try {
//       await axiosInstance.post('/auth/logout');
//       localStorage.removeItem('blood_access_token');
//       setDbUser(null);
//       await signOut();
//     } catch (error) {
//       console.error('Logout failed:', error);
//     }
//   };

//   const refreshProfile = async () => {
//     if (session?.user?.email) {
//       await syncUserWithBackend(session.user.email);
//     }
//   };

//   const authInfo = {
//     sessionUser: session?.user || null,
//     user: dbUser,
//     role: dbUser?.role || 'donor',
//     status: dbUser?.status || 'active',
//     loading: isSessionPending || authLoading,
//     logoutUser,
//     refreshProfile,
//   };

//   return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { useSession, signOut } from "@/lib/auth-client";
import axiosInstance from "@/lib/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const { data: session, isPending: isSessionPending } = useSession();
  const [dbUser, setDbUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const syncUserWithBackend = useCallback(async (sessionUserObj) => {
    const email = sessionUserObj?.email;
    if (!email) {
      setAuthLoading(false);
      return;
    }

    const fallbackProfile = {
      name: sessionUserObj.name || email.split("@")[0],
      email,
      avatar: sessionUserObj.image || "",
      bloodGroup: "O+",
      district: "Dhaka",
      upazila: "Dhanmondi",
      role: "donor",
      status: "active",
    };

    try {
      setAuthLoading(true);

      // Step 1: Get & save JWT token FIRST
      let token = "";
      try {
        const jwtRes = await axiosInstance.post("/auth/jwt", { email });
        if (jwtRes.data?.token) {
          token = jwtRes.data.token;
          localStorage.setItem("blood_access_token", token);
        }
      } catch (jwtErr) {
        console.error("JWT fetch warning:", jwtErr);
      }

      // Step 2: Fetch full profile (including role: 'admin') with explicit Bearer header
      try {
        const userRes = await axiosInstance.get(`/users/${email}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (userRes.data?.success && userRes.data?.data) {
          setDbUser(userRes.data.data);
        } else {
          throw new Error("User not found in DB");
        }
      } catch {
        try {
          const createRes = await axiosInstance.post("/users", fallbackProfile);
          if (createRes.data?.success && createRes.data?.data) {
            setDbUser(createRes.data.data);
          } else {
            setDbUser(fallbackProfile);
          }
        } catch {
          setDbUser(fallbackProfile);
        }
      }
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
      syncUserWithBackend(session.user);
    } else {
      localStorage.removeItem("blood_access_token");
      setDbUser(null);
      setAuthLoading(false);
    }
  }, [session, isSessionPending, syncUserWithBackend]);

  const logoutUser = async () => {
    try {
      await axiosInstance.post("/auth/logout");
    } catch (error) {
      console.error("Logout API warning:", error);
    } finally {
      localStorage.removeItem("blood_access_token");
      setDbUser(null);
      await signOut();
    }
  };

  const refreshProfile = async () => {
    if (session?.user?.email) {
      await syncUserWithBackend(session.user);
    }
  };

  const activeUser =
    dbUser ||
    (session?.user
      ? {
          name: session.user.name,
          email: session.user.email,
          avatar: session.user.image || "",
          bloodGroup: "O+",
          district: "Dhaka",
          upazila: "Dhanmondi",
          role: "donor",
          status: "active",
        }
      : null);

  const authInfo = {
    sessionUser: session?.user || null,
    user: activeUser,
    role: activeUser?.role || "donor",
    status: activeUser?.status || "active",
    loading: isSessionPending || authLoading,
    logoutUser,
    refreshProfile,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
