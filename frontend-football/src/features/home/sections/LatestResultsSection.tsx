import ResultCard from '@/features/results/components/ResultCard';
import { SectionHeader } from '@/shared/components/molecules/SectionHeader';

export default function LatestResultsSection() {
  return (
    <section className="space-y-6">
      <SectionHeader
        tag="Fixtures"
        title="Latest Match Results"
        description="Verify recent Premier League scorelines and team performances."
      />
      <ResultCard />
    </section>
  );
}
