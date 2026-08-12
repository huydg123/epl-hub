'use client';

import { useQuery } from '@tanstack/react-query';
import { STANDINGS, StandingEntry, TEAMS } from '@/data/mockDb';

export const standingsService = {
  getStandings: async (): Promise<StandingEntry[]> => {
    // Simulated remote API delay
    await new Promise((resolve) => setTimeout(resolve, 400));
    return STANDINGS;
  },
};

export function useStandings() {
  return useQuery({
    queryKey: ['standings'],
    queryFn: standingsService.getStandings,
  });
}
