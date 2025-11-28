'use client';

import { useParams } from 'next/navigation';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/ProductCard';
import { Product } from '@/lib/types';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

function capitalize(str: string) {
  if (!str) return '';
  return str.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const categoryName = capitalize(slug);

  const categoryProducts = products.filter(
    (product) => product.category.toLowerCase().replace(/\s+/g, '-') === slug
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center mb-10">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="font-headline text-3xl md:text-4xl font-bold ml-4">
          {categoryName} Shoes
        </h1>
      </div>

      {categoryProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold mb-4">No Products Found</h2>
          <p className="text-muted-foreground">
            There are currently no products available in the {categoryName} category.
          </p>
          <Button asChild className="mt-6">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
