'use client';

import { useQuery } from '@tanstack/react-query';
import { MATCHES, Match } from '@/data/mockDb';

export const resultsService = {
  getResults: async (): Promise<Match[]> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    // Provide a default layout where past rounds can be mocked as finished
    return MATCHES.map((m, idx) => ({
      ...m,
      status: idx < 3 ? 'Finished' : 'Upcoming',
      homeScore: idx < 3 ? Math.floor(Math.random() * 4) : undefined,
      awayScore: idx < 3 ? Math.floor(Math.random() * 3) : undefined,
    }));
  },
};

export function useResults() {
  return useQuery({
    queryKey: ['results'],
    queryFn: resultsService.getResults,
  });
}
