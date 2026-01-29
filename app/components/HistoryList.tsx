"use client";
import React from 'react';
import { History, ExternalLink, ShieldCheck, Trash2, ArrowUpRight, ArrowDownLeft, User, UserCheck } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export const HistoryList = () => {
    // Wallet context నుండి డేటాని తీసుకుంటున్నాం
    const { history = [], address, clearHistory } = useWallet();

    return (
        <div className="bg-[#1a1c20] p-8 rounded-[40px] border border-slate-800 shadow-2xl h-full flex flex-col">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-8">
                <h3 className="text-white font-black text-2xl italic flex items-center gap-2">
                    <History size={24} className="text-primary" /> ACTIVITY
                </h3>
                {/* హిస్టరీ ఉంటేనే డిలీట్ బటన్ కనిపిస్తుంది */}
                {history.length > 0 && (
                    <button
                        onClick={() => { if (confirm("Clear history mava?")) clearHistory(); }}
                        className="p-3 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all"
                    >
                        <Trash2 size={18} />
                    </button>
                )}
            </div>

            <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                {history.length === 0 ? (
                    <div className="py-20 text-center bg-[#0b0e11] rounded-[32px] border border-slate-800">
                        <p className="text-slate-600 text-sm font-bold italic">No transactions found mava...</p>
                    </div>
                ) : (
                    history.map((tx: any) => {
                        // Sent vs Received Logic
                        const isSent = tx.from === address;

                        return (
                            <div key={tx.id} className="bg-[#0b0e11] p-6 rounded-[32px] border border-slate-800 hover:border-primary/30 transition-all group">
                                <div className="flex justify-between items-start mb-5">
                                    <div className="flex items-center gap-3">
                                        {/* డైరెక్షన్ ని బట్టి ఐకాన్ మారుతుంది */}
                                        <div className={`p-3 rounded-2xl ${isSent ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                                            {isSent ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
                                        </div>
                                        <div>
                                            <span className="text-2xl font-black text-white font-mono">
                                                {isSent ? '-' : '+'}{tx.amount} <span className="text-xs text-primary">KAS</span>
                                            </span>
                                            <div className="flex items-center gap-1 text-[9px] font-black text-green-500 uppercase mt-1">
                                                <ShieldCheck size={10} /> {isSent ? "PAYMENT SENT" : "FUNDS RECEIVED"}
                                            </div>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-black text-slate-500 uppercase">{tx.time}</span>
                                </div>

                                {/* From/To Details Section */}
                                <div className="bg-[#1a1c20] p-4 rounded-2xl border border-slate-800 space-y-3 mb-5">
                                    <div className="flex justify-between items-center text-[9px] font-mono">
                                        <span className="text-slate-500 font-black flex items-center gap-1 uppercase"><User size={10} /> From</span>
                                        <span className="text-slate-400 truncate max-w-[140px] font-bold">{tx.from}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-[9px] font-mono">
                                        <span className="text-slate-500 font-black flex items-center gap-1 uppercase"><UserCheck size={10} /> To</span>
                                        <span className="text-slate-400 truncate max-w-[140px] font-bold">{tx.to}</span>
                                    </div>
                                </div>

                                {/* TN10 Explorer Link Integration */}
                                <a
                                    href={`https://explorer-tn10.kaspa.org/txs/${tx.id}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="w-full py-4 bg-[#1a1c20] text-primary text-[10px] font-black rounded-xl border border-slate-800 flex items-center justify-center gap-2 hover:bg-primary hover:text-black transition-all uppercase tracking-widest"
                                >
                                    VERIFY ON TN10 EXPLORER <ExternalLink size={12} />
                                </a>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};
