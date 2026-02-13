import { useNavigate } from 'react-router-dom';
import { logout } from '../services/authService';
import useLearningStore from '../store/useLearningStore';

/**
 * Logout Button Component
 * 
 * Handles user logout and redirects to login page.
 */
function LogoutButton({ className = '' }) {
    const navigate = useNavigate();
    const { clearAuth, reset } = useLearningStore();

    const handleLogout = async () => {
        try {
            await logout();
            reset(); // Clear all app state
            navigate('/login');
        } catch (error) {
            console.error('Logout error:', error);
            // Even if logout fails, clear local state and redirect
            reset();
            navigate('/login');
        }
    };

    return (
        <button
            onClick={handleLogout}
            className={`px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 rounded-lg transition-all duration-200 border border-red-500/50 hover:border-red-500 ${className}`}
        >
            Logout
        </button>
    );
}

export default LogoutButton;
