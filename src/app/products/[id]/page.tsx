import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { AddToCartForm } from '@/components/AddToCartForm';
import { RecommendedProducts } from '@/components/RecommendedProducts';
import { Suspense } from 'react';
import { formatPrice } from '@/lib/utils';

type ProductPageProps = {
  params: {
    id: string;
  };
};

export default async function ProductPage({ params }: ProductPageProps) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="grid grid-cols-1 gap-4">
          {product.images.map((image, index) => (
            <div key={image.id} className="aspect-square relative bg-card rounded-lg overflow-hidden shadow-sm">
              <Image
                src={image.imageUrl}
                alt={`${product.name} - view ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority={index === 0}
                data-ai-hint={image.imageHint}
              />
            </div>
          ))}
        </div>

        <div className="sticky top-24">
          <Badge variant="secondary">{product.brand}</Badge>
          <h1 className="font-headline text-3xl md:text-4xl font-bold my-3">{product.name}</h1>
          <p className="text-3xl font-bold text-primary mb-6">{formatPrice(product.price)}</p>
          
          <div className="prose text-muted-foreground mb-8">
            <p>{product.description}</p>
          </div>

          <AddToCartForm product={product} />
        </div>
      </div>

      <section className="mt-24">
         <h2 className="font-headline text-3xl font-bold text-center mb-10">You Might Also Like</h2>
         <Suspense fallback={<RecommendedProducts.Skeleton />}>
            <RecommendedProducts currentProductId={product.id} category={product.category} />
         </Suspense>
      </section>
    </div>
  );
}
