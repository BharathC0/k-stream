"use client";
import { useState } from 'react';

declare global {
    interface Window { kasware?: any; }
}

export const useKaspaWallet = () => {
    const [address, setAddress] = useState<string | null>(null);
    const [balance, setBalance] = useState<number>(0);
    const [history, setHistory] = useState<any[]>([]);

    const fetchBalance = async () => {
        if (typeof window !== 'undefined' && window.kasware) {
            const res = await window.kasware.getBalance();
            if (res) setBalance(res.total / 100000000); // 1 KAS = 10^8 Sompi
        }
    };

    const connect = async () => {
        if (typeof window !== 'undefined' && window.kasware) {
            const accounts = await window.kasware.requestAccounts();
            if (accounts?.length > 0) {
                setAddress(accounts[0]);
                await fetchBalance();
            }
        }
    };

    const addTxToHistory = (txid: string, from: string, to: string, amount: number) => {
        const newTx = {
            id: txid, from, to, amount,
            time: new Date().toISOString(),
            status: 'Confirmed'
        };
        setHistory(prev => [newTx, ...prev]);
    };

    const clearHistory = () => setHistory([]);

    return { address, balance, history, connect, fetchBalance, addTxToHistory, clearHistory };
};
