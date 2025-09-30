'use client';
import { sendOtp, verifyOtp } from '@/api/auth';
import { useState, useEffect } from 'react';

const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [timeLeft, setTimeLeft] = useState(60);
    const [showOtp, setShowOtp] = useState(false);

    useEffect(() => {
        if (showOtp && timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [showOtp, timeLeft]);

    const handleSendOtp = async () => {
        const payload = { email };
        try {
            await sendOtp(payload);
            setShowOtp(true);
            setTimeLeft(60);
        } catch (error) {
            alert('Failed to send OTP');
            console.error(error);
        }
    };

    const handleVerifyOtp = async () => {
        const payload = { email, otp };
        try {
            const res = await verifyOtp(payload);

            if (res?.ok || res?.message === 'OTP verified successfully') {
                const cleanEmail = email.split('@')[0]; // remove domain
                window.location.href = `/profile/${cleanEmail}`;
            } else {
                alert('Invalid OTP');
            }
        } catch (error) {
            alert('Verification failed');
            console.error(error);
        }
    };

    return (
        <div className="w-full max-w-md p-6 border rounded shadow text-black">
            <h2 className="text-xl font-semibold mb-4">Login</h2>

            <input
                type="email"
                value={email}
                placeholder="Enter email"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 mb-4 border rounded text-black placeholder-black caret-black"
                disabled={showOtp}
            />

            {!showOtp ? (
                <button
                    onClick={handleSendOtp}
                    className="w-full bg-emerald-900 text-black text-sm font-semibold mt-4 py-2 rounded hover:bg-emerald-800 transition cursor-pointer"
                >
                    Send OTP
                </button>
            ) : (
                <>
                    <input
                        type="text"
                        value={otp}
                        placeholder="Enter OTP"
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full px-4 py-2 mt-4 border rounded text-black placeholder-black caret-black"
                    />
                    <button
                        type="submit"
                        className="w-full bg-green-600 text-black mt-2 py-2 rounded"
                        onClick={handleVerifyOtp}
                    >
                        Verify OTP
                    </button>

                    {timeLeft === 0 && (
                        <button
                            onClick={handleSendOtp}
                            className="text-sm text-blue-600 underline mt-2"
                        >
                            Resend OTP
                        </button>
                    )}

                    {timeLeft > 0 && (
                        <p className="text-sm text-black mt-2">
                            OTP expires in {timeLeft}s
                        </p>
                    )}
                </>
            )}
        </div>
    );
};

export default LoginForm;
