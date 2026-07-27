// frontend/src/pages/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, ShieldAlert, KeyRound } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import InputField from '../components/ui/InputField';
import CustomButton from '../components/ui/CustomButton';
import axios from 'axios'; // Ensure axios is configured or use your custom API handler

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState(1); // 1 = Details, 2 = OTP Verification
    const [runtimeError, setRuntimeError] = useState('');
    const [executing, setExecuting] = useState(false);
    const { register } = useAuth(); // Assuming this handles logging them in post-verification
    const navigate = useNavigate();

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    // Step 1: Request OTP code from backend
    const handleRequestOtp = async (e) => {
        e.preventDefault();
        setRuntimeError('');
        setExecuting(true);
        try {
            // Change from /api/auth/send-otp to /api/auth/register
            await axios.post(`${API_URL}/api/auth/register`, { name: form.name, email: form.email, password: form.password });
            setStep(2);
        } catch (err) {
            setRuntimeError(err.response?.data?.message || 'Failed to send verification code.');
        } finally {
            setExecuting(false);
        }
    };

    // Step 2: Submit OTP and account details to complete registration
    const handleVerifyAndRegister = async (e) => {
        e.preventDefault();
        setRuntimeError('');
        setExecuting(true);
        try {
            // Finalize registration with details + OTP verification code
            const response = await axios.post(`${API_URL}/api/auth/verify-otp`, {
                email: form.email,
                otp: otp
            });
            
            // Log user in with the returned token (adapt this to your custom useAuth hook system)
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                navigate('/dashboard');
            } else {
                throw new Error('Verification completed but no token returned.');
            }
        } catch (err) {
            setRuntimeError(err.response?.data?.message || 'Invalid or expired verification code.');
        } finally {
            setExecuting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h3 className="text-lg font-bold text-slate-200">
                    {step === 1 ? 'Create Account' : 'Verify Email'}
                </h3>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                    {step === 1 ? 'Join to design custom AI itineraries' : `Enter the 4-digit code sent to ${form.email}`}
                </p>
            </div>

            {runtimeError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-semibold flex items-center gap-2">
                    <ShieldAlert size={14} className="shrink-0" /> {runtimeError}
                </div>
            )}

            {step === 1 ? (
                /* --- STEP 1 FORM: USER DETAILS --- */
                <form onSubmit={handleRequestOtp} className="space-y-4">
                    <InputField
                        label="Full Name" required placeholder="John Doe"
                        icon={<User size={16} />} value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                    />

                    <InputField
                        label="Email Address" type="email" required placeholder="john@roam.ai"
                        icon={<Mail size={16} />} value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                    />

                    <InputField
                        label="Password" type="password" required placeholder="Minimum 6 characters"
                        icon={<Lock size={16} />} value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })}
                    />

                    <CustomButton type="submit" disabled={executing} className="w-full !py-3.5 mt-2 bg-gradient-to-r from-teal-500 to-emerald-500 border-none hover:shadow-lg hover:shadow-teal-500/10 text-white">
                        {executing ? 'Sending Code...' : 'Get Verification Code'}
                    </CustomButton>
                </form>
            ) : (
                /* --- STEP 2 FORM: 4-DIGIT OTP VERIFICATION --- */
                <form onSubmit={handleVerifyAndRegister} className="space-y-4">
                    <InputField
                        label="4-Digit Verification Code"
                        required
                        maxLength={4}
                        placeholder="0000"
                        icon={<KeyRound size={16} />}
                        value={otp}
                        onChange={e => setOtp(e.target.value.replace(/\D/g, ''))} // only allow numbers
                    />

                    <CustomButton type="submit" disabled={executing} className="w-full !py-3.5 mt-2 bg-gradient-to-r from-teal-500 to-emerald-500 border-none hover:shadow-lg hover:shadow-teal-500/10 text-white">
                        {executing ? 'Verifying...' : 'Verify & Register'}
                    </CustomButton>

                    <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="w-full text-center text-xs font-mono text-slate-400 hover:text-teal-400 underline pt-1"
                    >
                        Change Email / Edit Details
                    </button>
                </form>
            )}

            <div className="text-center text-xs text-slate-500 font-mono pt-2">
                Already have an account?{' '}
                <Link to="/login" className="text-teal-400 hover:underline">
                    Sign In
                </Link>
            </div>
        </div>
    );
}