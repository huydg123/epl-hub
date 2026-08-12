import StandingsTable from '@/features/standings/components/StandingsTable';
import { SectionHeader } from '@/shared/components/molecules/SectionHeader';

export default function LeagueStandingsSection() {
  return (
    <section className="space-y-6">
      <SectionHeader
        tag="Table"
        title="League Standings"
        description="Live tracker of the Premier League table standing metrics."
      />
      <StandingsTable />
    </section>
  );
}
