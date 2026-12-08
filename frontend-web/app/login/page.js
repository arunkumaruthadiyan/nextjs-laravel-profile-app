'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { API_URL, setToken } from '@/lib/auth';


export default function LoginPage() {
    const router = useRouter();
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify(form),
            });

            const data = await res.json();
            if (!res.ok) {
                setError(data.message || 'Invalid credentials');
                setLoading(false);
                return;
            }

            setToken(data.token);
            router.push('/dashboard');
        } catch {
            setError('Server connection error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div style={{ maxWidth: 400, margin: '50px auto', fontFamily: 'sans-serif' }}>
                <h2>Login</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 12 }}>
                        <label>Email</label><br />
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            required
                            style={{ width: '100%', padding: 8 }}
                        />
                    </div>

                    <div style={{ marginBottom: 12 }}>
                        <label>Password</label><br />
                        <input
                            type="password"
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            required
                            style={{ width: '100%', padding: 8 }}
                        />
                    </div>

                    <button type="submit" disabled={loading} style={{ padding: '8px 16px' }}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <p style={{ marginTop: 15 }}>
                    New user? <Link href="/register">Register</Link>
                </p>
            </div>

        </>
    );
}