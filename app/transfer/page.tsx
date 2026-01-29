"use client";
import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { HistoryList } from '../components/HistoryList';
import { useWallet } from '../context/WalletContext';
import { Send, Loader2, Wallet, UserCheck, Hash, ArrowDown } from 'lucide-react';

export default function TransferPage() {
    const { address, balance, connect, addTxToHistory, fetchBalance } = useWallet();
    const [recipient, setRecipient] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);

    const handleTransfer = async () => {
        if (!address) { await connect(); return; }
        if (!recipient || !amount) return alert("Fill all details mava!");

        // Anti-Self Transfer Logic
        if (recipient.trim().toLowerCase() === address.trim().toLowerCase()) {
            return alert("మవా.. నీ అడ్రస్ కి నువ్వే పంపడం కుదరదు!");
        }

        try {
            setLoading(true);
            const sompi = Math.floor(Number(amount) * 100000000); //
            const result = await (window as any).kasware?.sendKaspa(recipient, sompi);

            if (result) {
                // 🔥 CRITICAL FIX: Extract String ID to avoid "Not Accepted" error
                let txId = typeof result === 'string' ? result : (result.id || result.hash);

                // If it's a JSON string object, parse it to get only the ID
                if (txId && txId.startsWith('{')) {
                    txId = JSON.parse(txId).id;
                }

                if (txId) {
                    addTxToHistory(txId, address, recipient, Number(amount));
                    alert("Success! Transaction broadcasted to Kaspa BlockDAG.");
                    setAmount(""); setRecipient("");
                    // Wait for network to update then refresh balance
                    setTimeout(fetchBalance, 2000);
                }
            }
        } catch (e: any) {
            alert("Error: " + (e.message || "Rejected"));
        } finally { setLoading(false); }
    };

    return (
        <div className="min-h-screen bg-[#0b0e11] text-white">
            <Navbar />
            <main className="max-w-7xl mx-auto p-6 md:p-12">
                <h1 className="text-5xl font-black italic tracking-tighter mb-12 uppercase">K-TRANSFER<span className="text-primary">.</span></h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Send Section */}
                    <div className="lg:col-span-7 bg-[#1a1c20] p-10 rounded-[40px] border border-slate-800 shadow-2xl">
                        <div className="space-y-4 mb-8">
                            <div className="bg-[#0b0e11] p-6 rounded-3xl border border-slate-800">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1 mb-2">
                                    <Wallet size={12} className="text-primary" /> From (My Wallet)
                                </label>
                                <p className="font-mono text-[11px] text-slate-400 truncate">{address || "Not Connected"}</p>
                            </div>

                            <div className="flex justify-center -my-2 opacity-20"><ArrowDown size={20} /></div>

                            <div className="bg-[#0b0e11] p-6 rounded-3xl border border-slate-800 focus-within:border-primary/40 transition-all">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1 mb-2"><UserCheck size={12} /> Recipient Address</label>
                                <input type="text" value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="kaspatest:qq..." className="w-full bg-transparent outline-none font-mono text-sm text-white font-bold" />
                            </div>

                            <div className="bg-[#0b0e11] p-6 rounded-3xl border border-slate-800 focus-within:border-primary/40 transition-all">
                                <div className="flex justify-between mb-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1"><Hash size={12} /> Amount</label>
                                    <span className="text-[10px] font-black text-primary">Balance: {balance.toFixed(2)} KAS</span>
                                </div>
                                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" className="w-full bg-transparent outline-none font-black text-5xl text-white" />
                            </div>
                        </div>

                        <button onClick={handleTransfer} disabled={loading} className="w-full py-7 bg-primary text-black font-black text-2xl rounded-[32px] hover:scale-[1.01] transition-all flex items-center justify-center gap-3">
                            {loading ? <Loader2 className="animate-spin" /> : "SEND KASPA"}
                        </button>
                    </div>

                    {/* History Section */}
                    <div className="lg:col-span-5">
                        <HistoryList />
                    </div>
                </div>
            </main>
        </div>
    );
}
