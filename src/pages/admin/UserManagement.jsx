import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';
import GlassCard from '../../components/ui/GlassCard';
import UserRow from '../../components/admin/UserRow';

export default function UserManagement() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchRegisteredUsers();
    }, []);

    const fetchRegisteredUsers = async () => {
        try {
            setLoading(true);
            setError('');

            const token = localStorage.getItem('token');

            const response = await axios.get('http://localhost:5000/api/admin/users', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setUsers(response.data.data || []);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load users. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleAccountStatusMod = async (userId, targetStatus) => {
        try {
            const token = localStorage.getItem('token');

            await axios.put(
                `http://localhost:5000/api/admin/users/${userId}/status`,
                { status: targetStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            // Ensures local UI state correctly overrides both possible key assignments safely
            setUsers(users.map(u => u._id === userId ? { ...u, accountStatus: targetStatus, status: targetStatus } : u));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update user status.');
        }
    };

    // 🌟 ADDED: Delete user handler
    const handleDeleteUser = async (userId, userName) => {
        const confirmDelete = window.confirm(`Are you sure you want to delete ${userName || 'this user'}? This action cannot be undone.`);

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem('token');

            await axios.delete(`http://localhost:5000/api/admin/users/${userId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            // Remove the user from local state immediately
            setUsers(prevUsers => prevUsers.filter(u => u._id !== userId));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete user account.');
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 max-w-6xl"
        >
            <div>
                <h1 className="text-xl font-black tracking-tight uppercase bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                    User Management
                </h1>
                <p className="text-xs text-slate-500 font-mono mt-1">
                    Manage user accounts, roles, and account status.
                </p>
            </div>

            {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-semibold flex items-center gap-2">
                    <ShieldAlert size={14} /> {error}
                </div>
            )}

            <GlassCard className="bg-slate-900/20 border-slate-900/60 overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-900 bg-slate-950/60 text-[10px] font-mono font-black text-slate-500 uppercase tracking-widest select-none">
                                <th className="py-4 px-6">User</th>
                                <th className="py-4 px-6">Role</th>
                                <th className="py-4 px-6">Joined On</th>
                                <th className="py-4 px-6">Status</th>
                                <th className="py-4 px-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-12 text-xs font-mono text-slate-500 h-32">
                                        Loading users...
                                    </td>
                                </tr>
                            ) : users.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-12 text-xs font-mono text-slate-500 h-32">
                                        No registered users found
                                    </td>
                                </tr>
                            ) : (
                                users.map(userItem => (
                                    <UserRow
                                        key={userItem._id}
                                        user={userItem}
                                        onStatusChange={handleAccountStatusMod}
                                        onDelete={handleDeleteUser}
                                    />
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </GlassCard>
        </motion.div>
    );
}