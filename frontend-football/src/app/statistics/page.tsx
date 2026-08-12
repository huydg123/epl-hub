'use client';

import React from 'react';
import StatisticsCharts from '@/features/statistics/components/StatisticsCharts';

export default function StatisticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white flex items-center gap-2">
          <span className="bg-pl-green w-1 h-7 rounded-full inline-block"></span>
          Player & Team Statistics
        </h1>
        <p className="text-gray-400 text-sm mt-1">Interactive league statistics dashboard for goalscorers and playmakers</p>
      </div>

      <StatisticsCharts />
    </div>
  );
}
