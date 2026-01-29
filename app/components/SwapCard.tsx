"use client";
import React, { useState } from 'react';
import { ArrowDownUp, RefreshCw } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export const SwapCard = () => {
    const { balance, executeSwap } = useWallet();
    const [amount, setAmount] = useState("");

    return (
        <div className="bg-white/90 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border border-white">
            <h3 className="font-black text-2xl italic mb-6">Quick Swap</h3>
            <div className="space-y-2 bg-slate-50 p-6 rounded-[32px] border border-slate-100">
                <label className="text-[10px] font-black text-slate-400 uppercase">Amount to Swap</label>
                <div className="flex justify-between items-center">
                    <input
                        type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.0" className="bg-transparent text-2xl font-black outline-none w-full"
                    />
                    <span className="font-bold text-primary">KAS</span>
                </div>
            </div>
            <button
                onClick={() => executeSwap(Number(amount))}
                className="w-full mt-6 py-6 rounded-[28px] bg-slate-900 text-white font-black text-xl hover:bg-primary transition-all flex items-center justify-center gap-3"
            >
                <ArrowDownUp size={20} /> Swap to KRC-20
            </button>
        </div>
    );
};
