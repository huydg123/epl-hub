'use client';

import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useTopScorers, useTopAssists } from '../services/statistics.service';
import { TEAMS } from '@/data/mockDb';

export default function StatisticsCharts() {
  const { data: scorers, isLoading: loadingScorers } = useTopScorers();
  const { data: assists, isLoading: loadingAssists } = useTopAssists();

  if (loadingScorers || loadingAssists) {
    return <div className="glass-card h-80 animate-pulse bg-white/5 rounded-xl"></div>;
  }

  // Map data to short names
  const scorersChartData = scorers?.map((player) => {
    const team = TEAMS.find((t) => t.id === player.teamId);
    return {
      name: player.name.split(' ').pop(), // last name
      Goals: player.goals,
      Team: team?.shortName || '',
    };
  }) || [];

  const assistsChartData = assists?.map((player) => {
    const team = TEAMS.find((t) => t.id === player.teamId);
    return {
      name: player.name.split(' ').pop(), // last name
      Assists: player.assists,
      Team: team?.shortName || '',
    };
  }) || [];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Top Scorers Chart */}
      <div className="glass-card p-5">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <span className="bg-pl-green w-1 h-4 rounded-full inline-block"></span>
          Top Scorers (Goals)
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={scorersChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="#888888" fontSize={11} tickLine={false} />
              <YAxis stroke="#888888" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#251c33', borderColor: 'rgba(255,255,255,0.1)' }}
                labelStyle={{ color: '#00ff87', fontWeight: 'bold' }}
              />
              <Bar dataKey="Goals" fill="#00ff87" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Assists Chart */}
      <div className="glass-card p-5">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <span className="bg-pl-green w-1 h-4 rounded-full inline-block"></span>
          Playmakers (Assists)
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={assistsChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="#888888" fontSize={11} tickLine={false} />
              <YAxis stroke="#888888" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#251c33', borderColor: 'rgba(255,255,255,0.1)' }}
                labelStyle={{ color: '#00ff87', fontWeight: 'bold' }}
              />
              <Bar dataKey="Assists" fill="#37003c" stroke="#00ff87" strokeWidth={1} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
