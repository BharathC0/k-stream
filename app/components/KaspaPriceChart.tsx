"use client";
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

export const KaspaPriceChart = () => {
    const [data, setData] = useState([]);
    const [currentPrice, setCurrentPrice] = useState(0);

    useEffect(() => {
        const fetchPrice = async () => {
            try {
                const response = await fetch('https://api.coingecko.com/api/v3/coins/kaspa/market_chart?vs_currency=usd&days=7');
                const result = await response.json();
                const formattedData = result.prices.map((item: [number, number]) => ({
                    date: new Date(item[0]).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
                    price: item[1]
                }));
                setData(formattedData);
                setCurrentPrice(result.prices[result.prices.length - 1][1]);
            } catch (error) {
                console.error("Price fetch error mava:", error);
            }
        };
        fetchPrice();
    }, []);

    return (
        <div className="bg-white/80 backdrop-blur-lg p-8 rounded-[40px] shadow-xl border border-white h-full">
            <div className="flex justify-between items-center mb-6 text-left">
                <div>
                    <h3 className="flex items-center gap-2 font-black text-xl tracking-tight text-slate-900">
                        <TrendingUp className="text-primary" size={24} />
                        KAS Market Trend
                    </h3>
                </div>
                <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Price</p>
                    <p className="text-2xl font-mono font-bold text-primary">${currentPrice.toFixed(4)}</p>
                </div>
            </div>

            <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} minTickGap={40} />
                        <YAxis hide domain={['auto', 'auto']} />

                        {/* TS Error Fixed Here Mava */}
                        <Tooltip
                            contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                            labelStyle={{ color: '#64748b', fontSize: '12px', fontWeight: '800', marginBottom: '4px' }}
                            formatter={(value: any) => [`$${Number(value).toFixed(4)}`, 'Price']}
                        />

                        <Area type="monotone" dataKey="price" stroke="#7c3aed" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
