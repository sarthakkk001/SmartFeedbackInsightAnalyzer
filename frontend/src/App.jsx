import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import FacultyModule from './pages/FacultyModule';
import SubmitFeedback from './pages/SubmitFeedback';
import Analytics from './pages/Analytics';
import ViewFeedback from './pages/ViewFeedback';
import UserManagement from './pages/UserManagement';

// Protected Route Wrapper
const ProtectedRoute = ({ children, requireAdmin = false, requireFacultyOrAdmin = false }) => {
  const { user, loading, isAdmin, isFaculty } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-slate-300">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Authenticating session...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to={isFaculty ? "/faculty" : "/dashboard"} replace />;
  }

  if (requireFacultyOrAdmin && !isAdmin && !isFaculty) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

// Root index redirect based on user role
const RootRedirect = () => {
  const { user, isFaculty } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (isFaculty) return <Navigate to="/faculty" replace />;
  return <Navigate to="/dashboard" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/faculty"
            element={
              <ProtectedRoute requireFacultyOrAdmin={true}>
                <FacultyModule />
              </ProtectedRoute>
            }
          />

          <Route
            path="/submit"
            element={
              <ProtectedRoute>
                <SubmitFeedback />
              </ProtectedRoute>
            }
          />

          <Route
            path="/feedback"
            element={
              <ProtectedRoute>
                <ViewFeedback />
              </ProtectedRoute>
            }
          />

          <Route
            path="/analytics"
            element={
              <ProtectedRoute>
                <Analytics />
              </ProtectedRoute>
            }
          />

          <Route
            path="/users"
            element={
              <ProtectedRoute requireFacultyOrAdmin={true}>
                <UserManagement />
              </ProtectedRoute>
            }
          />

          {/* Public Home & Landing */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />

          {/* Catch-all redirect to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
