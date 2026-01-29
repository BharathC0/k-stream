"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Transaction Structure - పక్కాగా From, To ఉండేలా!
interface Transaction {
    id: string;
    from: string;
    to: string;
    amount: number;
    time: string;
}

interface WalletContextType {
    address: string;
    balance: number; // 🔥 gh.jpg ఎర్రర్ ఫిక్స్ కోసం Number గా ఉంచాలి
    history: Transaction[];
    connect: () => Promise<void>;
    disconnect: () => void;
    addTxToHistory: (id: string, from: string, to: string, amount: number) => void;
    clearHistory: () => void;
    fetchBalance: () => Promise<void>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider = ({ children }: { children: React.ReactNode }) => {
    const [address, setAddress] = useState("");
    const [balance, setBalance] = useState<number>(0);
    const [history, setHistory] = useState<Transaction[]>([]);

    // పేజీ లోడ్ అయినప్పుడు లోకల్ స్టోరేజ్ నుండి హిస్టరీ లోడ్ చేస్తాం
    useEffect(() => {
        if (address) {
            const saved = localStorage.getItem(`kaspa_history_${address}`);
            if (saved) setHistory(JSON.parse(saved));
        } else {
            setHistory([]);
        }
    }, [address]);

    const fetchBalance = async () => {
        try {
            const { kasware } = window as any;
            if (kasware) {
                const bal = await kasware.getBalance();
                // 🔥 బ్యాలెన్స్‌ని నెంబర్‌గా మార్చడం వల్ల Navbar లో ఎర్రర్ రాదు
                setBalance(Number(bal.total) / 100000000);
            }
        } catch (e) { console.error(e); }
    };

    const connect = async () => {
        try {
            const { kasware } = window as any;
            if (!kasware) {
                window.open("https://www.kasware.xyz/", "_blank");
                return;
            }
            const accounts = await kasware.requestAccounts();
            if (accounts.length > 0) {
                setAddress(accounts[0]);
                setTimeout(fetchBalance, 500);
            }
        } catch (e) { console.error(e); }
    };

    const disconnect = () => {
        setAddress("");
        setBalance(0);
        setHistory([]);
    };

    // 🚀 FROM/TO CORRECT LOGIC: ఇక్కడ డేటా అస్సలు మిస్ అవ్వదు
    const addTxToHistory = (id: string, fromAddr: string, toAddr: string, amt: number) => {
        const newTx: Transaction = {
            id,
            from: fromAddr, // పంపిన నీ అడ్రస్
            to: toAddr,     // తీసుకున్న వాళ్ల అడ్రస్
            amount: Number(amt),
            time: new Date().toISOString(), // 'Invalid Date' రాకుండా ISO వాడుతున్నాం
        };

        const updatedHistory = [newTx, ...history];
        setHistory(updatedHistory);
        localStorage.setItem(`kaspa_history_${address}`, JSON.stringify(updatedHistory));
    };

    // 🔥 FIX: 'clearHistory is not a function' ఎర్రర్ పోవడానికి ఇక్కడ రాశాను
    const clearHistory = () => {
        if (confirm("History మొత్తం క్లియర్ చేయాలా మవా?")) {
            setHistory([]);
            localStorage.removeItem(`kaspa_history_${address}`);
        }
    };

    return (
        <WalletContext.Provider value={{
            address, balance, history, connect, disconnect, addTxToHistory, clearHistory, fetchBalance
        }}>
            {children}
        </WalletContext.Provider>
    );
};


export const useWallet = () => {
    const context = useContext(WalletContext);
    if (!context) throw new Error("useWallet must be used within WalletProvider");
    return context;
};
