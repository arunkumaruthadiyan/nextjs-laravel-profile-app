'use client';

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getToken } from '@/lib/auth';

export default function HomePage() {

    const router = useRouter();

    useEffect(() => {
        router.replace(getToken() ? '/dashboard' : '/login');
    }, [router]);


    return <p style={{ padding: 20 }}>Redirecting...</p>
};