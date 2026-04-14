'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function NotFound() {
    const router = useRouter();

    const handleGoHome = () => {
        router?.push('/');
    };

    const handleGoBack = () => {
        if (typeof window !== 'undefined') {
            window.history?.back();
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4" style={{ background: '#FDFCF8' }}>
            <div className="text-center max-w-md">
                <div className="flex justify-center mb-6">
                    <div className="relative">
                        <h1 className="text-8xl font-bold opacity-10" style={{ color: '#0D7377' }}>404</h1>
                    </div>
                </div>

                <h2 className="text-2xl font-semibold mb-2" style={{ color: '#1A1A2E', fontFamily: 'Space Grotesk, system-ui, sans-serif' }}>Page Not Found</h2>
                <p className="mb-8" style={{ color: '#4A4A5E' }}>
                    The page you're looking for doesn't exist. Let's get you back on trail!
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                        onClick={handleGoBack}
                        className="btn-primary"
                        style={{ padding: '0.75rem 1.5rem' }}
                    >
                        <span>←</span>
                        Go Back
                    </button>

                    <button
                        onClick={handleGoHome}
                        className="btn-secondary"
                        style={{ padding: '0.75rem 1.5rem' }}
                    >
                        <span>◆</span>
                        Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
}