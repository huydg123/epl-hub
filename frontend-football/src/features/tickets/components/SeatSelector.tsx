'use client';

import React from 'react';
import { useTicketStore } from '@/store/ticketStore';

interface SeatSelectorProps {
  bookedSeats: string[];
}

export default function SeatSelector({ bookedSeats }: SeatSelectorProps) {
  const { toggleSeat, selectedSeats } = useTicketStore();

  const rows = ['A', 'B', 'C', 'D', 'E'];
  const cols = Array.from({ length: 8 }, (_, i) => i + 1);

  return (
    <div className="flex flex-col items-center p-4 bg-black/40 border border-white/5 rounded-xl">
      {/* Stadium Screen Symbol */}
      <div className="w-4/5 h-2 bg-gradient-to-r from-pl-green/10 via-pl-green to-pl-green/10 rounded-full mb-8 relative shadow-[0_0_10px_rgba(0,255,135,0.4)]">
        <div className="absolute top-3 left-1/2 -translate-x-1/2 text-[9px] text-gray-500 uppercase tracking-widest font-black">
          Pitch Side / Screen
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-2">
        {rows.map((row) => (
          <div key={row} className="flex gap-2 items-center">
            <span className="w-5 text-xs font-bold text-gray-500 text-center">{row}</span>
            <div className="flex gap-2">
              {cols.map((col) => {
                const seatId = `${row}${col}`;
                const isBooked = bookedSeats.includes(seatId);
                const isSelected = selectedSeats.includes(seatId);

                return (
                  <button
                    key={seatId}
                    disabled={isBooked}
                    onClick={() => toggleSeat(seatId)}
                    className={`w-8 h-8 rounded text-[10px] font-bold transition-all flex items-center justify-between justify-content-center ${
                      isBooked
                        ? 'bg-white/5 border border-white/10 text-gray-600 cursor-not-allowed'
                        : isSelected
                        ? 'bg-pl-green text-pl-purple border border-pl-green scale-105 shadow-[0_0_8px_rgba(0,255,135,0.3)]'
                        : 'bg-white/10 border border-white/20 text-gray-300 hover:border-pl-green hover:bg-white/20'
                    }`}
                    title={isBooked ? `Seat ${seatId} Booked` : `Seat ${seatId}`}
                  >
                    {seatId}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mt-8 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-white/10 border border-white/20"></div>
          <span className="text-gray-400">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-pl-green"></div>
          <span className="text-gray-400">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-white/5 border border-white/10 text-gray-600"></div>
          <span className="text-gray-400">Booked</span>
        </div>
      </div>
    </div>
  );
}
