'use client';

import React from 'react';
import { useStandings } from '../services/standings.service';
import { TEAMS } from '@/data/mockDb';

export default function StandingsTable() {
  const { data: standings, isLoading, error } = useStandings();

  if (isLoading) {
    return (
      <div className="glass-card p-6 animate-pulse space-y-4">
        <div className="h-6 bg-white/10 rounded w-1/4"></div>
        <div className="space-y-2">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-10 bg-white/5 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card p-6 text-center text-red-400">
        Error loading standings table.
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-5 border-b border-white/10 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="bg-pl-green w-1 h-5 rounded-full inline-block"></span>
          League Standings
        </h2>
        <span className="text-xs text-gray-400">Season 2026/27</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/5 text-gray-400 font-semibold">
              <th className="py-3 px-4 text-center w-12">Pos</th>
              <th className="py-3 px-4">Club</th>
              <th className="py-3 px-4 text-center">Pl</th>
              <th className="py-3 px-4 text-center">W</th>
              <th className="py-3 px-4 text-center">D</th>
              <th className="py-3 px-4 text-center">L</th>
              <th className="py-3 px-4 text-center">GD</th>
              <th className="py-3 px-4 text-center font-bold text-white">Pts</th>
            </tr>
          </thead>
          <tbody>
            {standings?.map((entry) => {
              const team = TEAMS.find((t) => t.id === entry.teamId);
              return (
                <tr
                  key={entry.teamId}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="py-3 px-4 text-center font-bold text-gray-300">
                    {entry.position}
                  </td>
                  <td className="py-3 px-4 flex items-center gap-3">
                    <span className="text-lg">{team?.logo}</span>
                    <span className="font-semibold text-white">{team?.name}</span>
                  </td>
                  <td className="py-3 px-4 text-center text-gray-300">{entry.played}</td>
                  <td className="py-3 px-4 text-center text-gray-300">{entry.won}</td>
                  <td className="py-3 px-4 text-center text-gray-300">{entry.drawn}</td>
                  <td className="py-3 px-4 text-center text-gray-300">{entry.lost}</td>
                  <td className="py-3 px-4 text-center text-gray-300">
                    {entry.goalDifference > 0 ? `+${entry.goalDifference}` : entry.goalDifference}
                  </td>
                  <td className="py-3 px-4 text-center font-black text-pl-green">{entry.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
