'use client';

import { verifyOtp } from '@/api/auth';
import { useEffect, useState } from 'react';

interface OtpFormProps {
    email: string;
}

export default function OtpForm({ email }: OtpFormProps) {

    const [otp, setOtp] = useState<string>('');
    const [timeLeft, setTimeLeft] = useState<number>(60);
    const [resendVisible, setResendVisible] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');

    useEffect(() => {
        if (timeLeft === 0) {
            setResendVisible(true);
            return;
        }

        const timer = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
        return () => clearTimeout(timer);
    }, [timeLeft]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const payload = {
                email: email,
                otp: otp
            }
            const res = await verifyOtp(payload)
            const data = await res.json();
            if (res.ok) {
                setMessage('✅ OTP verified successfully!');
                // Redirect or show success UI here
            } else {
                setMessage(data.message || '❌ Invalid OTP');
            }
        } catch (err) {
            setMessage('❌ Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="email" value={email} />
                <input
                    name="otp"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter OTP"
                    required
                    className="w-full px-4 py-2 border rounded"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-600 text-black py-2 rounded hover:bg-green-700 transition"
                >
                    {loading ? 'Verifying...' : 'Verify OTP'}
                </button>
            </form>

            {message && (
                <p className="mt-2 text-center text-sm text-red-600">{message}</p>
            )}

            {resendVisible ? (
                <form method="GET" className="mt-4 text-center">
                    <input type="hidden" name="email" value={email} />
                    <input type="hidden" name="otp" value="true" />
                    <button className="text-sm text-blue-600 hover:underline">
                        Resend OTP
                    </button>
                </form>
            ) : (
                <p className="mt-2 text-sm text-gray-600 text-center">
                    OTP expires in {timeLeft}s
                </p>
            )}
        </div>
    );
}
