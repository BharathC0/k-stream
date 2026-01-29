"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Wallet, LogOut, Zap, ArrowRightLeft, Send } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export const Navbar = () => {
    const { address, balance, connect, disconnect } = useWallet();
    const pathname = usePathname();

    // Helper to check if link is active
    const isActive = (path: string) => pathname === path;

    return (
        <nav className="sticky top-0 z-50 bg-[#0b0e11]/80 backdrop-blur-md border-b border-slate-800/50 px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">

                {/* Logo Section */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(112,236,204,0.3)]">
                        <Zap size={20} className="text-black" />
                    </div>
                    <span className="text-2xl font-black italic tracking-tighter text-white">
                        K-FLOW<span className="text-primary not-italic">.</span>
                    </span>
                </Link>

                {/* Navigation Links Integrated */}
                <div className="hidden md:flex items-center bg-[#1a1c20] p-1.5 rounded-2xl border border-slate-800">
                    <Link
                        href="/"
                        className={`flex items-center gap-2 px-6 py-2 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${isActive('/') ? 'bg-slate-800 text-primary' : 'text-slate-400 hover:text-white'
                            }`}
                    >
                        <Send size={14} /> Transfer
                    </Link>
                    <Link
                        href="/swap"
                        className={`flex items-center gap-2 px-6 py-2 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${isActive('/swap') ? 'bg-slate-800 text-primary' : 'text-slate-400 hover:text-white'
                            }`}
                    >
                        <ArrowRightLeft size={14} /> Swap
                    </Link>
                </div>

                {/* Wallet Section */}
                <div className="flex items-center gap-4">
                    {address ? (
                        <div className="flex items-center gap-3">
                            <div className="hidden sm:block text-right">
                                <p className="text-[10px] font-black text-slate-500 uppercase">Balance</p>
                                <p className="text-sm font-black text-primary italic">{balance.toFixed(2)} KAS</p>
                            </div>
                            <div className="flex items-center gap-2 bg-[#1a1c20] pl-4 pr-2 py-2 rounded-2xl border border-slate-800">
                                <span className="text-[10px] font-mono font-bold text-slate-400">
                                    {address.slice(0, 6)}...{address.slice(-4)}
                                </span>
                                <button
                                    onClick={disconnect}
                                    className="p-2 hover:bg-red-500/10 text-slate-500 hover:text-red-500 rounded-lg transition-colors"
                                >
                                    <LogOut size={16} />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <button
                            onClick={connect}
                            className="flex items-center gap-2 bg-primary text-black px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_20px_rgba(112,236,204,0.2)]"
                        >
                            <Wallet size={16} /> Connect Wallet
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
};
