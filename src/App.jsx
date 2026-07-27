import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout Framework Frames
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import AuthLayout from './layouts/AuthLayout';

// Shared Global Context State Providers
import { AdminProvider } from './context/AdminContext';

// Guard Boundary Security Nodes
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminRoute from './components/common/AdminRoute';

// Standard User Space View Components
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Planner from './pages/Planner';
import SavedTrips from './pages/SavedTrips';
import TripDetails from './pages/TripDetails';
import ChatBot from './pages/ChatBot';
import NotFound from './pages/NotFound';

// Administrative Back-Office View Components
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';


export default function App() {
    return (
        <Router>
            <Routes>
                {/* 1. PUBLIC PRESENTATION ENTRYPOINT */}
                <Route path="/" element={<Home />} />

                {/* 2. IDENTITY CREDENTIAL SECURITY FRAMEWORKS */}
                <Route element={<AuthLayout />}>
                    <Route path="login" element={<Login />} />
                    <Route path="register" element={<Register />} />
                </Route>

                {/* 3. PROTECTED CLIENT APP WORKSPACE LAYER */}
                <Route element={<MainLayout />}>
                    <Route path="dashboard" element={
                        <ProtectedRoute><Dashboard /></ProtectedRoute>
                    } />
                    <Route path="planner" element={
                        <ProtectedRoute><Planner /></ProtectedRoute>
                    } />
                    <Route path="trip/:id" element={
                        <ProtectedRoute><TripDetails /></ProtectedRoute>
                    } />
                    <Route path="saved-trips" element={
                        <ProtectedRoute><SavedTrips /></ProtectedRoute>
                    } />
                    <Route path="chat" element={
                        <ProtectedRoute><ChatBot /></ProtectedRoute>
                    } />
                </Route>

                {/* 4. PROTECTED ADMINISTRATIVE TELEMETRY GRID SUITE */}
                <Route path="/admin" element={
                    <AdminRoute>
                        <AdminProvider>
                            <AdminLayout />
                        </AdminProvider>
                    </AdminRoute>
                }>
                    {/* Baseline Administrative Traversal Catch */}
                    <Route index element={<Navigate to="/admin/dashboard" replace />} />

                    {/* Core Analytical Frameworks */}
                    <Route path="dashboard" element={<AdminDashboard />} />

                    {/* Supervision Operations Panels */}
                    <Route path="users" element={<UserManagement />} />
                </Route>

                {/* 5. APP SCOPE EXCEPTION CATCH BOUNDARY */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
}