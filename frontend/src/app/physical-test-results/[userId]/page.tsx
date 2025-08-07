"use client";

import React, { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import PhysicalTestResults from '@/app/PhysicalTestResults';
import { useAuth } from '@/hooks/useAuth';

export default function PhysicalTestResultsPage() {
    const params = useParams();
    const userId = params.userId;
    const { isAuthenticated } = useAuth();
    const router = useRouter();

    // 認証チェック
    useEffect(() => {
        if (isAuthenticated === false) {
            router.push('/login?redirect=true');
        }
    }, [isAuthenticated, router]);

    if (isAuthenticated === null) {
        return <div className="flex justify-center items-center min-h-screen">読み込み中...</div>;
    }

    if (!isAuthenticated) {
        return null; // リダイレクト中は何も表示しない
    }

    return (
        <div>
            <PhysicalTestResults userId={Number(userId)} />
        </div>
    );
}
