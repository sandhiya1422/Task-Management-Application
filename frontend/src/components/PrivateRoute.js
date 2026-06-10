import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PrivateRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="full-page-loader">
        <div className="spinner"></div>
        <p>Loading TaskFlow...</p>
      </div>
    );
  }

  return user ? children : <Navigate to="/auth" replace />;
}
