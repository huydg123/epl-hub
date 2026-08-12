import React from 'react';
import { Calendar } from 'lucide-react';

interface Ticket {
  id: string;
  fixture: string;
  date: string;
  seat: string;
  stadium: string;
}

export default function BookedTicketsList({ tickets }: { tickets: Ticket[] }) {
  return (
    <div className="space-y-3">
      <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-1.5">
        <Calendar className="w-4 h-4 text-pl-green" /> Booked Match Tickets
      </h3>
      {tickets.map((t) => (
        <div
          key={t.id}
          className="glass-card p-4 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div>
            <h4 className="font-bold text-white text-sm">{t.fixture}</h4>
            <p className="text-xs text-gray-400">{t.stadium} &bull; {t.date}</p>
            <p className="text-[10px] text-pl-green font-bold mt-1">Seat: {t.seat}</p>
          </div>
          <div className="text-right">
            <span className="text-xs bg-pl-green/10 border border-pl-green/20 text-pl-green font-black px-2.5 py-1 rounded">
              Active Ticket
            </span>
            <span className="block text-[9px] text-gray-500 font-mono mt-1">{t.id}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
