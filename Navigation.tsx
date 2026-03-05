import React from 'react';
import Link from 'next/link';

export default function Navigation() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0D0D0D]/80 backdrop-blur-md border-b border-white/5">
            <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00F2FE] to-[#8A2387] flex items-center justify-center">
                    <span className="text-white font-bold text-lg">b</span>
                </div>
                <span className="text-xl font-bold text-white tracking-tight">blitz</span>
            </div>

            <div className="hidden md:flex space-x-8">
                <Link href="/" className="text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors">Features</Link>
                <Link href="/pricing" className="text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors">Pricing</Link>
                <Link href="/faq" className="text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors">FAQ</Link>
            </div>

            <div className="flex items-center space-x-4">
                <button className="text-sm font-medium text-white px-4 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-colors">
                    Log in
                </button>
                <button className="text-sm font-medium text-[#0D0D0D] bg-white px-4 py-2 rounded-full hover:bg-white/90 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                    Get Started
                </button>
            </div>
        </nav>
    );
}
