"use client";
import React, { useState, useEffect } from 'react';
import { Play, Square, AlertCircle, Zap } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export const StreamCard = () => {
    const { address, balance, connect, addTx, fetchBalance } = useWallet();
    const [recipient, setRecipient] = useState("");
    const [isStreaming, setIsStreaming] = useState(false);
    const [amount, setAmount] = useState(0);
    const [errorMsg, setErrorMsg] = useState("");

    useEffect(() => {
        let interval: any;
        if (isStreaming) interval = setInterval(() => setAmount(p => p + 0.0001), 100);
        return () => clearInterval(interval);
    }, [isStreaming]);

    const handleStart = async () => {
        setErrorMsg("");
        if (!address) { await connect(); return; }
        if (!recipient) { setErrorMsg("Please enter recipient address!"); return; }

        try {
            // Real KasWare Integration
            const txid = await window.kasware?.sendKaspa(recipient, 10000000);
            if (txid) {
                addTx(txid, 0.1);
                setIsStreaming(true);
                fetchBalance();
            }
        } catch (e: any) {
            setErrorMsg(e.message || "Transaction was rejected.");
        }
    };

    return (
        <div className="bg-white/80 backdrop-blur-lg p-10 rounded-[40px] shadow-2xl border border-white text-left">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Live Streamed</p>
                    <h2 className="text-6xl font-mono font-bold text-slate-900">
                        {amount.toFixed(6)} <span className="text-xl text-slate-300 font-sans">KAS</span>
                    </h2>
                </div>
                <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100 text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider">Balance</p>
                    <p className="text-2xl font-bold text-primary">{balance.toFixed(2)} KAS</p>
                </div>
            </div>

            <div className="space-y-4 mb-8">
                <div className="bg-white p-5 rounded-2xl border-2 border-slate-50 focus-within:border-primary transition-all">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Recipient Wallet Address</label>
                    <input
                        type="text" value={recipient} onChange={e => setRecipient(e.target.value)}
                        placeholder="kaspa:qq..." className="w-full bg-transparent outline-none font-mono text-sm"
                    />
                </div>
                {errorMsg && <p className="text-red-500 text-[10px] font-bold uppercase animate-pulse flex items-center gap-1"><AlertCircle size={12} /> {errorMsg}</p>}
            </div>

            <button
                onClick={isStreaming ? () => setIsStreaming(false) : handleStart}
                className={`w-full py-6 rounded-[28px] font-black text-xl flex items-center justify-center gap-3 transition-all ${isStreaming ? 'bg-red-500 text-white shadow-red-100' : 'bg-primary text-white shadow-purple-200'}`}
            >
                {isStreaming ? <><Square fill="white" /> Stop Session</> : <><Play fill="white" /> Start Stream</>}
            </button>
        </div>
    );
};
