import { create } from 'zustand';
import { Match } from '@/data/mockDb';

interface TicketSelection {
  match: Match | null;
  selectedSeats: string[];
  selectMatch: (match: Match) => void;
  toggleSeat: (seatId: string) => void;
  clearSelection: () => void;
}

export const useTicketStore = create<TicketSelection>((set) => ({
  match: null,
  selectedSeats: [],
  selectMatch: (match) => set({ match, selectedSeats: [] }),
  toggleSeat: (seatId) =>
    set((state) => {
      const seats = state.selectedSeats.includes(seatId)
        ? state.selectedSeats.filter((s) => s !== seatId)
        : [...state.selectedSeats, seatId];
      return { selectedSeats: seats };
    }),
  clearSelection: () => set({ match: null, selectedSeats: [] }),
}));
