"use client";
import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { Send, Loader2, Wallet, UserCheck, Hash, ArrowDown, AlertTriangle } from 'lucide-react';

export const TransferCard = () => {
    const { address, balance, connect, addTxToHistory, fetchBalance } = useWallet();
    const [recipient, setRecipient] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);

    const handleTransfer = async () => {
        // --- 🛡️ SECURITY GUARDS ---
        if (!address) { await connect(); return; }
        if (!recipient || !amount) return alert("Fill all details mava!");

        // 1. Same-Address Check: Confusion లేకుండా ఉండటానికి
        if (recipient.trim().toLowerCase() === address.trim().toLowerCase()) {
            return alert("మవా.. నీ అడ్రస్ కి నువ్వే పంపడం కుదరదు. అది Invalid అవుతుంది!");
        }

        // 2. Sufficient Balance Check
        if (Number(amount) > balance) {
            return alert(`Balance చాలదు మవా! Available: ${balance.toFixed(2)} KAS`);
        }

        try {
            setLoading(true);
            // 3. Convert to Sompis for Network
            const sompi = Math.floor(Number(amount) * 100000000);
            const result = await (window as any).kasware?.sendKaspa(recipient, sompi);

            if (result) {
                // 🔥 6.jpg Fix: Extracting clean String ID
                let txId = typeof result === 'string' ? result : (result.id || result.hash);

                // If it's a JSON string object, parse it
                if (txId && txId.startsWith('{')) {
                    txId = JSON.parse(txId).id;
                }

                // 4. Update History with Proof
                addTxToHistory(txId, address, recipient, Number(amount));

                alert("Success! 🚀 Transaction sent to Kaspa BlockDAG.");
                setAmount(""); setRecipient("");

                // Refresh balance after network confirmation
                setTimeout(fetchBalance, 1500);
            }
        } catch (e: any) {
            console.error(e);
            alert("Error: " + (e.message || "Transaction cancelled"));
        } finally { setLoading(false); }
    };

    return (
        <div className="bg-[#1a1c20] p-10 rounded-[48px] border border-slate-800 shadow-2xl relative overflow-hidden">
            <h2 className="text-white font-black text-3xl mb-10 italic tracking-tighter uppercase">Execute Transfer</h2>

            <div className="space-y-4">
                {/* MY WALLET SECTION */}
                <div className="bg-[#0b0e11] p-6 rounded-[32px] border border-slate-800/50">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block flex items-center gap-1">
                        <Wallet size={12} className="text-primary" /> From (My Wallet)
                    </label>
                    <p className="font-mono text-[11px] text-slate-400 truncate font-bold">{address || "Not Connected"}</p>
                </div>

                <div className="flex justify-center -my-2 opacity-20"><ArrowDown size={20} /></div>

                {/* RECIPIENT SECTION */}
                <div className="bg-[#0b0e11] p-6 rounded-[32px] border border-slate-800 focus-within:border-primary/40 transition-all">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block flex items-center gap-1">
                        <UserCheck size={12} /> To (Recipient Address)
                    </label>
                    <input type="text" value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="kaspatest:qq..." className="w-full bg-transparent outline-none font-mono text-sm text-white font-bold" />
                </div>

                {/* AMOUNT SECTION - Big White Numbers */}
                <div className="bg-[#0b0e11] p-6 rounded-[32px] border border-slate-800 focus-within:border-primary/40 transition-all">
                    <div className="flex justify-between mb-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1"><Hash size={12} /> Amount</label>
                        <span className="text-[10px] font-black text-primary uppercase">Available: {balance.toFixed(2)} KAS</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" className="bg-transparent outline-none font-black text-5xl text-white placeholder:text-slate-900 w-full" />
                        <span className="text-xl font-black text-primary italic">KAS</span>
                    </div>
                </div>
            </div>

            <button onClick={handleTransfer} disabled={loading} className="w-full mt-10 py-7 bg-primary text-black font-black text-2xl rounded-[32px] shadow-[0_20px_40px_rgba(112,236,204,0.15)] hover:scale-[1.01] transition-all flex items-center justify-center gap-3">
                {loading ? <Loader2 className="animate-spin" /> : <Send size={28} />}
                {address ? "CONFIRM SEND" : "CONNECT WALLET"}
            </button>

            <div className="mt-8 flex items-center justify-center gap-2 text-slate-600">
                <AlertTriangle size={12} />
                <p className="text-[9px] font-black uppercase tracking-widest">Transactions are irreversible</p>
            </div>
        </div>
    );
};
