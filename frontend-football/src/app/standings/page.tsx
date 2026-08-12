'use client';

import React from 'react';
import StandingsTable from '@/features/standings/components/StandingsTable';

export default function StandingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white flex items-center gap-2">
          <span className="bg-pl-green w-1 h-7 rounded-full inline-block"></span>
          League Standings
        </h1>
        <p className="text-gray-400 text-sm mt-1">Live standings table tracker for the Premier League campaign</p>
      </div>

      <StandingsTable />
    </div>
  );
}
