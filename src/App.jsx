import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { isAuthenticated } from './utils/auth';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Notes from './pages/Notes';

const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="notes" element={<Notes />} />
          <Route path="bookmarks" element={<Notes filterType="bookmark" />} />
          <Route path="snippets" element={<Notes filterType="snippet" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
