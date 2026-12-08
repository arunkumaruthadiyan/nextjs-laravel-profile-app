'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { API_URL, getToken, removeToken } from '@/lib/auth';

export default function DashboardPage() {

    const router = useRouter();
    const [form, setForm] = useState({
        name: '',
        email: '',
        dob: '',
        phone: '',
        address: '',
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {

        const token = getToken();
        if (!token) {
            router.replace('/login');
            return;
        }

        const fetchProfile = async () => {

            try {
                const res = await fetch(`${API_URL}/profile`, {
                    method: 'GET',
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: 'application/json'
                    }
                });

                if (res.status === 401) {
                    removeToken();
                    router.replace('/login');
                    return;
                }

                const data = await res.json();
                const u = data.user;
                setForm({
                    name: u.name || '',
                    email: u.email || '',
                    dob: u.dob || '',
                    phone: u.phone || '',
                    address: u.address || '',
                });
                setImagePreview(u.profile_image_url || null);

            } catch {
                setError('Failed to load profile');
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();

    }, [router]);

    // 2. Update Profile + Image Upload via FormData
    const handleUpdate = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        const token = getToken();

        const formData = new FormData();
        formData.append('name', form.name);
        formData.append('email', form.email);
        formData.append('dob', form.dob);
        formData.append('phone', form.phone);
        formData.append('address', form.address);
        if (imageFile) {
            formData.append('profile_image', imageFile);
        }

        try {
            const res = await fetch(`${API_URL}/profile/update`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                    // IMPORTANT: Do NOT set Content-Type for FormData!
                },
                body: formData,
            });

            const data = await res.json();
            if (!res.ok) {
                setError(data.message || 'Update failed');
                return;
            }

            setImagePreview(data.user.profile_image_url || imagePreview);
            setImageFile(null);
            setMessage('Profile updated successfully!');
        } catch {
            setError('Update error');
        }
    };


    // 3. Logout
    const handleLogout = async () => {
        const token = getToken();
        try {
            await fetch(`${API_URL}/logout`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            });
        } finally {
            removeToken();
            router.replace('/login');
        }
    };

    if (loading) return <p style={{ padding: 20 }}>Loading profile...</p>;

    return (
        <>
            <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2>Dashboard - Profile</h2>
                    <button onClick={handleLogout} style={{ padding: '6px 12px', cursor: 'pointer' }}>
                        Logout
                    </button>
                </div>

                {message && <p style={{ color: 'green' }}>{message}</p>}
                {error && <p style={{ color: 'red' }}>{error}</p>}

                {imagePreview && (
                    <div style={{ marginBottom: 15 }}>
                        <img
                            src={imagePreview}
                            alt="Profile"
                            style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: '50%' }}
                        />
                    </div>
                )}

                <form onSubmit={handleUpdate}>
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
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            required
                            style={{ width: '100%', padding: 8 }}
                        />
                    </div>

                    <div style={{ marginBottom: 12 }}>
                        <label>Date of Birth</label><br />
                        <input
                            type="date"
                            value={form.dob}
                            onChange={(e) => setForm({ ...form, dob: e.target.value })}
                            style={{ width: '100%', padding: 8 }}
                        />
                    </div>

                    <div style={{ marginBottom: 12 }}>
                        <label>Mobile Number</label><br />
                        <input
                            type="text"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            style={{ width: '100%', padding: 8 }}
                        />
                    </div>

                    <div style={{ marginBottom: 12 }}>
                        <label>Address</label><br />
                        <textarea
                            rows="3"
                            value={form.address}
                            onChange={(e) => setForm({ ...form, address: e.target.value })}
                            style={{ width: '100%', padding: 8 }}
                        />
                    </div>

                    <div style={{ marginBottom: 12 }}>
                        <label>Profile Image</label><br />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                        />
                    </div>

                    <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
                        Update Profile
                    </button>

                </form>
            </div>
        </>
    );
}
