'use client';

import React from 'react';
import HeroSection from '@/features/home/sections/HeroSection';
import FeaturedJerseysSection from '@/features/home/sections/FeaturedJerseysSection';
import UpcomingMatchesSection from '@/features/home/sections/UpcomingMatchesSection';
import LatestResultsSection from '@/features/home/sections/LatestResultsSection';
import LeagueStandingsSection from '@/features/home/sections/LeagueStandingsSection';

export default function HomePage() {
  return (
    <div className="space-y-16">
      <HeroSection />
      <FeaturedJerseysSection />
      <UpcomingMatchesSection />
      <LatestResultsSection />
      <LeagueStandingsSection />
    </div>
  );
}
