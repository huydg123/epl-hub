'use client';

import React, { useState } from 'react';
import { useMatches } from '@/features/tickets/services/ticket.service';
import TicketCard from '@/features/tickets/components/TicketCard';
import SeatSelector from '@/features/tickets/components/SeatSelector';
import { useTicketStore } from '@/store/ticketStore';

export default function TicketsPage() {
  const { data: matches, isLoading } = useMatches();
  const { match: selectedMatch, selectedSeats, clearSelection } = useTicketStore();
  const [modalOpen, setModalOpen] = useState(false);

  const handleCheckoutTickets = () => {
    if (selectedSeats.length === 0) return;
    alert(`Checkout tickets for seats: ${selectedSeats.join(', ')} totaling $${(selectedSeats.length * (selectedMatch?.ticketPrice || 0)).toFixed(2)}`);
    clearSelection();
    setModalOpen(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white flex items-center gap-2">
          <span className="bg-pl-green w-1 h-7 rounded-full inline-block"></span>
          Match Ticket Booking
        </h1>
        <p className="text-gray-400 text-sm mt-1">Book premium seats for upcoming 2026/27 Premier League matches</p>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="glass-card h-64 animate-pulse bg-white/5 rounded-xl"></div>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {matches?.map((match) => (
            <TicketCard
              key={match.id}
              match={match}
              onBookClick={() => setModalOpen(true)}
            />
          ))}
        </div>
      )}

      {/* Booking Seat Dialog overlay modal */}
      {modalOpen && selectedMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-between justify-content-center bg-black/80 backdrop-blur-sm p-4">
          <div className="glass-card w-full max-w-xl p-6 border border-white/10 relative">
            <h2 className="text-xl font-bold text-white mb-1">Select Your Seat Tickets</h2>
            <p className="text-xs text-gray-400 mb-6">Stadium Seat Layout booking for {selectedMatch.stadium}</p>

            <SeatSelector bookedSeats={['A2', 'A3', 'C4', 'E8']} />

            <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
              <div className="text-xs">
                <span className="text-gray-400 block">Selected: {selectedSeats.length} Seats</span>
                <span className="text-white font-black text-lg">
                  Total: ${(selectedSeats.length * selectedMatch.ticketPrice).toFixed(2)}
                </span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    clearSelection();
                    setModalOpen(false);
                  }}
                  className="bg-white/5 border border-white/10 text-white font-bold text-xs px-4 py-2 rounded-lg hover:bg-white/10 transition-all"
                >
                  Cancel
                </button>
                <button
                  disabled={selectedSeats.length === 0}
                  onClick={handleCheckoutTickets}
                  className="bg-pl-green text-pl-purple font-black text-xs px-5 py-2 rounded-lg hover:bg-white transition-all disabled:opacity-50"
                >
                  Confirm Tickets
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
