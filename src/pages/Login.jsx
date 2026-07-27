import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, AlertTriangle } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import InputField from '../components/ui/InputField';
import CustomButton from '../components/ui/CustomButton';

export default function Login() {
    const [fields, setFields] = useState({ email: '', password: '' });
    const [runtimeError, setRuntimeError] = useState('');
    const [executing, setExecuting] = useState(false);

    const { login, user } = useAuth();
    const navigate = useNavigate();

    const handleAuthentication = async (e) => {
        e.preventDefault();
        setRuntimeError('');
        setExecuting(true);

        try {
            console.log('--- FRONTEND LOGIN TRIGGERED ---');
            const sessionUser = await login(fields.email, fields.password);

            console.log('Immediate return payload from login context:', sessionUser);

            const resolvedUser = sessionUser?.user || sessionUser;
            const targetRole = resolvedUser?.role || user?.role;

            console.log('Evaluated User Role Matrix Target:', targetRole);

            if (!targetRole) {
                throw new Error("Authentication succeeded, but no user role was found in the session data.");
            }

            if (targetRole === 'admin') {
                console.log('Executing Navigation Command -> /admin/dashboard');
                navigate('/admin/dashboard', { replace: true });
            } else {
                console.log('Executing Navigation Command -> /dashboard');
                navigate('/dashboard', { replace: true });
            }

        } catch (err) {
            console.error('--- CRITICAL CRASH DETECTED INSIDE LOGIN VIEW ---');
            console.dir(err);

            const displayError = err.message || err.response?.data?.message || 'Invalid email or password.';
            setRuntimeError(displayError);
        } finally {
            setExecuting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h3 className="text-lg font-bold text-slate-200">Welcome Back</h3>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Sign in to access your saved trips</p>
            </div>

            <form onSubmit={handleAuthentication} className="space-y-4">
                {runtimeError && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-semibold flex items-center gap-2 select-all">
                        <AlertTriangle size={14} className="shrink-0 text-red-500" />
                        <span>{runtimeError}</span>
                    </div>
                )}

                <InputField
                    label="Email Address" type="email" required placeholder="name@domain.com"
                    icon={<Mail size={16} />} value={fields.email}
                    onChange={e => setFields({ ...fields, email: e.target.value })}
                />

                <InputField
                    label="Password" type="password" required placeholder="••••••••"
                    icon={<Lock size={16} />} value={fields.password}
                    onChange={e => setFields({ ...fields, password: e.target.value })}
                />

                <CustomButton type="submit" disabled={executing} className="w-full !py-3.5 mt-2 bg-gradient-to-r from-teal-500 to-emerald-500 border-none hover:shadow-lg hover:shadow-teal-500/10 text-white">
                    <LogIn size={15} /> {executing ? 'Verifying Account...' : 'Sign In'}
                </CustomButton>
            </form>

            <div className="text-center text-xs text-slate-500 font-mono pt-2">
                Don't have an account yet?{' '}
                <Link to="/register" className="text-teal-400 hover:underline">
                    Create an Account
                </Link>
            </div>
        </div>
    );
}