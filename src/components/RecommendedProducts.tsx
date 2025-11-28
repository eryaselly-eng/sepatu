import { getProductRecommendations } from '@/ai/flows/ai-product-recommendations';
import { getProductById, products } from '@/lib/data';
import { ProductCard } from './ProductCard';
import { Product } from '@/lib/types';

type RecommendedProductsProps = {
  currentProductId: string;
  category: Product['category'];
};

async function RecommendedProducts({ currentProductId, category }: RecommendedProductsProps) {
  const similarProductsInCategory = products
    .filter((p) => p.category === category && p.id !== currentProductId)
    .slice(0, 2)
    .map((p) => p.id);

  const viewingHistory = Array.from(new Set([currentProductId, ...similarProductsInCategory]));

  let recommendedIds: string[] = [];

  try {
    const result = await getProductRecommendations({ viewingHistory });
    recommendedIds = result.recommendedProductIds.filter(id => id !== currentProductId);
  } catch (error) {
    console.error("AI recommendation failed:", error);
    // Fallback to category-based recommendations on error
    recommendedIds = similarProductsInCategory.slice(0, 4);
  }
  
  // If AI returns too few, supplement with category based
  if (recommendedIds.length < 4) {
    const additionalByCategory = products
      .filter(p => p.category === category && p.id !== currentProductId && !recommendedIds.includes(p.id))
      .map(p => p.id);
    recommendedIds.push(...additionalByCategory);
  }
  
  const finalRecommendedIds = Array.from(new Set(recommendedIds)).slice(0, 4);
  const recommendedProducts = finalRecommendedIds.map(id => getProductById(id)).filter(Boolean);
  
  if (recommendedProducts.length === 0) {
    return <p className="text-center text-muted-foreground">No recommendations available at the moment.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {recommendedProducts.map((product) => product && <ProductCard key={product.id} product={product} />)}
    </div>
  );
}

function Skeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-card rounded-lg shadow-sm p-4 space-y-4">
                    <div className="aspect-square bg-muted rounded-md animate-pulse"></div>
                    <div className="space-y-2">
                        <div className="h-4 bg-muted rounded w-1/4 animate-pulse"></div>
                        <div className="h-6 bg-muted rounded w-3/4 animate-pulse"></div>
                        <div className="h-6 bg-muted rounded w-1/2 animate-pulse pt-2"></div>
                    </div>
                </div>
            ))}
        </div>
    );
}

RecommendedProducts.Skeleton = Skeleton;

export { RecommendedProducts };
