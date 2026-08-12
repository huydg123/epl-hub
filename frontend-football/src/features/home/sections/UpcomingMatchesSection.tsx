import { useMatches } from '@/features/tickets/services/ticket.service';
import TicketCard from '@/features/tickets/components/TicketCard';
import { SectionHeader } from '@/shared/components/molecules/SectionHeader';

export default function UpcomingMatchesSection() {
  const { data: matches, isLoading } = useMatches();
  const upcoming = matches?.slice(0, 3) || [];

  return (
    <section className="space-y-6">
      <SectionHeader
        tag="Ticketing"
        title="Upcoming Matches"
        description="Book verified direct-club ticket seats for upcoming games."
      />

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-64 bg-white/5 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {upcoming.map((match) => (
            <TicketCard
              key={match.id}
              match={match}
              onBookClick={() => {
                // In features page booking logic, we redirect or open the selector
                window.location.href = '/tickets';
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
