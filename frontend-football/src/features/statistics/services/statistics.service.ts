'use client';

import { useQuery } from '@tanstack/react-query';
import { TOP_SCORERS, TOP_ASSISTS, PlayerStats, TEAMS } from '@/data/mockDb';

export const statisticsService = {
  getTopScorers: async (): Promise<PlayerStats[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return TOP_SCORERS;
  },
  getTopAssists: async (): Promise<PlayerStats[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return TOP_ASSISTS;
  },
};

export function useTopScorers() {
  return useQuery({
    queryKey: ['topScorers'],
    queryFn: statisticsService.getTopScorers,
  });
}

export function useTopAssists() {
  return useQuery({
    queryKey: ['topAssists'],
    queryFn: statisticsService.getTopAssists,
  });
}
