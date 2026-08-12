'use client';

import React from 'react';
import { useResults } from '../services/results.service';
import { TEAMS } from '@/data/mockDb';

export default function ResultCard() {
  const { data: matches, isLoading } = useResults();

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-card h-24 animate-pulse"></div>
        ))}
      </div>
    );
  }

  const finishedMatches = matches?.filter((m) => m.status === 'Finished') || [];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {finishedMatches.map((match) => {
        const homeTeam = TEAMS.find((t) => t.id === match.homeTeamId);
        const awayTeam = TEAMS.find((t) => t.id === match.awayTeamId);

        return (
          <div
            key={match.id}
            className="glass-card glass-card-hover p-4 flex flex-col justify-between"
          >
            <div className="flex justify-between items-center text-xs text-gray-400 mb-2 border-b border-white/5 pb-1">
              <span>Matchweek {match.round}</span>
              <span>{match.date}</span>
            </div>
            <div className="flex items-center justify-between">
              {/* Home Team */}
              <div className="flex items-center gap-2 w-1/3">
                <span className="text-xl">{homeTeam?.logo}</span>
                <span className="font-semibold text-white truncate">{homeTeam?.shortName}</span>
              </div>

              {/* Score */}
              <div className="flex items-center gap-3 px-3 py-1 bg-white/5 border border-white/10 rounded font-black text-lg text-pl-green">
                <span>{match.homeScore}</span>
                <span className="text-gray-500 font-normal text-sm">:</span>
                <span>{match.awayScore}</span>
              </div>

              {/* Away Team */}
              <div className="flex items-center gap-2 w-1/3 justify-end text-right">
                <span className="font-semibold text-white truncate">{awayTeam?.shortName}</span>
                <span className="text-xl">{awayTeam?.logo}</span>
              </div>
            </div>
            <div className="text-center text-[10px] text-gray-500 mt-2">
              Played at {match.stadium}
            </div>
          </div>
        );
      })}
    </div>
  );
}
