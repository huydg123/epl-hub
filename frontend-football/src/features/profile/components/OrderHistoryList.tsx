import React from 'react';
import { ShoppingCart } from 'lucide-react';

interface Order {
  id: string;
  date: string;
  total: number;
  status: string;
}

export default function OrderHistoryList({ orders }: { orders: Order[] }) {
  return (
    <div className="space-y-3">
      <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-1.5">
        <ShoppingCart className="w-4 h-4 text-pl-green" /> Jersey Order History
      </h3>
      <div className="space-y-2">
        {orders.map((o) => (
          <div key={o.id} className="glass-card p-4 border border-white/5 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-xs font-mono text-gray-400 block">{o.id}</span>
              <span className="text-[10px] text-gray-500">{o.date}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-white">${o.total.toFixed(2)}</span>
              <span className="text-xs bg-white/5 border border-white/10 text-gray-300 px-2 py-0.5 rounded font-bold">
                {o.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
