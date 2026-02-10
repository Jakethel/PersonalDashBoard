'use client';

import Link from 'next/link';

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen">
            <nav className="bg-indigo-600 text-white p-4 shadow-lg">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Dashboard</h1>
                    <Link href="/settings" className="hover:bg-indigo-700 px-4 py-2 rounded">
                        Settings
                    </Link>
                </div>
            </nav>
            <div className="flex-1">{children}</div>
        </div>
    );
}