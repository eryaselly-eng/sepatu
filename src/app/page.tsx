import { ProductCard } from '@/components/ProductCard';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <section className="text-center py-16 md:py-24">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          Find Your Perfect Pair
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
          Step up your style with the latest collection from world-class brands. Quality, comfort, and fashion in every step.
        </p>
        <Button size="lg" asChild>
          <Link href="#products">
            Explore Collection <ArrowRight className="ml-2" />
          </Link>
        </Button>
      </section>

      <section id="products" className="py-12">
        <h2 className="font-headline text-3xl font-bold text-center mb-10">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
