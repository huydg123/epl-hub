import { useProducts } from '@/features/shop/services/shop.service';
import JerseyCard from '@/features/shop/components/JerseyCard';
import { SectionHeader } from '@/shared/components/molecules/SectionHeader';

export default function FeaturedJerseysSection() {
  const { data: products, isLoading } = useProducts();
  const featured = products?.slice(0, 4) || [];

  return (
    <section className="space-y-6">
      <SectionHeader
        tag="Shop Kits"
        title="Featured Club Jerseys"
        description="Grab the latest home, away, and third kit arrivals with premium build materials."
      />

      {isLoading ? (
        <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-80 bg-white/5 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
          {featured.map((product) => (
            <JerseyCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
