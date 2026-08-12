'use client';

import { useQuery } from '@tanstack/react-query';
import { MATCHES, Match } from '@/data/mockDb';

export const ticketService = {
  getMatches: async (): Promise<Match[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MATCHES.filter((m) => m.status === 'Upcoming');
  },
  getSeats: async (matchId: string): Promise<string[]> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    // Simulate some booked seats
    return ['A1', 'A2', 'B5', 'C12', 'D4'];
  },
};

export function useMatches() {
  return useQuery({
    queryKey: ['upcomingMatches'],
    queryFn: ticketService.getMatches,
  });
}

export function useMatchSeats(matchId: string) {
  return useQuery({
    queryKey: ['matchSeats', matchId],
    queryFn: () => ticketService.getSeats(matchId),
    enabled: !!matchId,
  });
}
