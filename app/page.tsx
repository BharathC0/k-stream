"use client";
import React from 'react';
import { Navbar } from './components/Navbar';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0b0e11] text-white">
      <Navbar />
      <section className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h1 className="text-8xl font-black tracking-tighter mb-4 italic">
          BEYOND <br /> <span className="text-primary not-italic">BLOCKDAG</span> LIMITS
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto mb-12 font-bold uppercase tracking-widest text-xs">
          Fastest DeFi experience on Kaspa Network
        </p>

        <div className="flex justify-center gap-6">
          {/* నువ్వు అడిగిన మార్పులు ఇవే మవా */}
          <Link href="/transfer" className="px-12 py-5 bg-primary text-black font-black rounded-2xl hover:scale-105 transition-all">
            TRANSFER
          </Link>
          <Link href="/swap" className="px-12 py-5 border-2 border-slate-700 font-black rounded-2xl hover:bg-slate-800 transition-all">
            SWAP
          </Link>
        </div>
      </section>
    </div>
  );
}
