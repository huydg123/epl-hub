'use client';

import React from 'react';
import { Match, TEAMS } from '@/data/mockDb';
import { useTicketStore } from '@/store/ticketStore';
import { Calendar, MapPin, DollarSign, ArrowRight } from 'lucide-react';

interface TicketCardProps {
  match: Match;
  onBookClick: () => void;
}

export default function TicketCard({ match, onBookClick }: TicketCardProps) {
  const selectMatch = useTicketStore((state) => state.selectMatch);
  const homeTeam = TEAMS.find((t) => t.id === match.homeTeamId);
  const awayTeam = TEAMS.find((t) => t.id === match.awayTeamId);

  const handleBook = () => {
    selectMatch(match);
    onBookClick();
  };

  return (
    <div className="glass-card glass-card-hover p-5 flex flex-col justify-between h-full border border-white/5">
      <div>
        <div className="flex justify-between items-center text-xs text-gray-400 mb-3 font-mono">
          <span>Matchweek {match.round}</span>
          <span className="bg-pl-green/10 border border-pl-green/20 text-pl-green px-2 py-0.5 rounded font-black">
            Tickets Open
          </span>
        </div>

        {/* Fixture Logo Row */}
        <div className="flex items-center justify-between py-4">
          <div className="flex flex-col items-center gap-1.5 w-2/5 text-center">
            <span className="text-4xl">{homeTeam?.logo}</span>
            <span className="font-bold text-white text-sm line-clamp-1">{homeTeam?.shortName}</span>
          </div>
          <div className="text-gray-500 font-black text-xs px-2.5 py-1 bg-white/5 rounded border border-white/10">VS</div>
          <div className="flex flex-col items-center gap-1.5 w-2/5 text-center">
            <span className="text-4xl">{awayTeam?.logo}</span>
            <span className="font-bold text-white text-sm line-clamp-1">{awayTeam?.shortName}</span>
          </div>
        </div>

        <div className="space-y-2 mt-4 pt-4 border-t border-white/5 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-pl-green" />
            <span>{match.date} &bull; {match.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-pl-green" />
            <span className="truncate">{match.stadium}</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-3.5 h-3.5 text-pl-green" />
            <span className="font-bold text-white">From ${match.ticketPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <button
        onClick={handleBook}
        className="w-full mt-6 bg-pl-green text-pl-purple font-black py-2.5 rounded-lg flex items-center justify-between justify-content-center gap-1 hover:bg-white hover:scale-[1.02] active:scale-[0.98] transition-all text-sm"
      >
        <span>Book Seat Tickets</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
