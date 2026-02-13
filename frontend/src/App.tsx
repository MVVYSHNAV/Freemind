import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Onboarding from './pages/Onboarding';
import Learn from './pages/Learn';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { getCurrentUser } from './services/authService';
import useLearningStore from './store/useLearningStore';
import './App.css';

function App() {
    const { setUser, clearAuth } = useLearningStore();

    // Check authentication on app mount
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const user = await getCurrentUser();
                if (user) {
                    setUser(user);
                } else {
                    clearAuth();
                }
            } catch (error) {
                console.error('Auth check error:', error);
                clearAuth();
            }
        };

        checkAuth();
    }, [setUser, clearAuth]);

    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Navigate to="/onboarding" replace />} />
                <Route
                    path="/onboarding"
                    element={
                        <ProtectedRoute>
                            <Onboarding />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/learn/:lessonId"
                    element={
                        <ProtectedRoute>
                            <Learn />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/learn"
                    element={
                        <ProtectedRoute>
                            <Learn />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </Router>
    );
}

export default App;
