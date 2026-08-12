'use client';

import React from 'react';
import ResultCard from '@/features/results/components/ResultCard';

export default function ResultsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white flex items-center gap-2">
          <span className="bg-pl-green w-1 h-7 rounded-full inline-block"></span>
          Match Results
        </h1>
        <p className="text-gray-400 text-sm mt-1">Full review and scorelines of played Premier League games</p>
      </div>

      <ResultCard />
    </div>
  );
}
