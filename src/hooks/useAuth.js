import { useContext } from 'react';
import { AuthContext } from '../context/authContext';

export default function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be mounted inside an active AuthProvider configuration lifecycle.');
    }
    return context;
}