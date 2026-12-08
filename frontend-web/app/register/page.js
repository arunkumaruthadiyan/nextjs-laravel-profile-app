'use client';
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { API_URL } from '@/lib/auth';

export default function RegisterPage() {

    const router = useRouter();
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch(
                `${API_URL}/register`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json'
                    },
                    body: JSON.stringify(form)
                }

            );

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || 'Registration failed');
                setLoading(false);
                return;
            }

            router.push('/login');
        } catch {
            setError("Server connection error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div style={{ maxWidth: 400, margin: '50px auto', fontFamily: 'sans-serif' }}>
                <h2>Register</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 12 }}>
                        <label>Name</label><br />
                        <input
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            required
                            style={{ width: '100%', padding: 8 }}
                        />
                    </div>

                    <div style={{ marginBottom: 12 }}>
                        <label>Email</label><br />
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({
                                ...form, email: e.target.value
                            })}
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
                        {loading ? 'Submitting...' : 'Register'}
                    </button>

                    <p style={{ marginTop: 15 }}>
                        Already registered? <Link href="/login">Login</Link>
                    </p>
                </form>
            </div>
        </>
    );
}
