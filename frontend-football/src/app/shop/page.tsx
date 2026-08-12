'use client';

import React, { useState } from 'react';
import { useProducts } from '@/features/shop/services/shop.service';
import JerseyCard from '@/features/shop/components/JerseyCard';
import { TEAMS } from '@/data/mockDb';

export default function ShopPage() {
  const { data: products, isLoading } = useProducts();
  const [selectedTeam, setSelectedTeam] = useState<string>('all');

  const filteredProducts = products?.filter((p) => {
    if (selectedTeam === 'all') return true;
    return p.teamId === selectedTeam;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-2">
            <span className="bg-pl-green w-1 h-7 rounded-full inline-block"></span>
            Official Jersey Shop
          </h1>
          <p className="text-gray-400 text-sm mt-1">Get the official 2026/27 jerseys from top Premier League Clubs</p>
        </div>

        {/* Filter select */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-gray-400 uppercase">Filter Team:</label>
          <select
            value={selectedTeam}
            onChange={(e) => setSelectedTeam(e.target.value)}
            className="bg-white/5 border border-white/10 text-white text-xs font-bold rounded-lg px-3 py-2 focus:outline-none focus:border-pl-green transition-colors"
          >
            <option value="all" className="bg-[#19141e]">All Teams</option>
            {TEAMS.map((team) => (
              <option key={team.id} value={team.id} className="bg-[#19141e]">
                {team.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="glass-card h-80 animate-pulse bg-white/5 rounded-xl"></div>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-2 md:grid-cols-4 animate-fade-in">
          {filteredProducts?.map((product) => (
            <JerseyCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
