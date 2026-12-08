export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export const getToken = () => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth_token');
};

export const setToken = (token) => {
    localStorage.setItem('auth_token', token);
};

export const removeToken = () => {
    localStorage.removeItem('auth_token');
};