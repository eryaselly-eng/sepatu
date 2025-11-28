'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useCart } from '@/hooks/use-cart';
import type { Product } from '@/lib/types';
import { ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface AddToCartFormProps {
  product: Product;
}

export function AddToCartForm({ product }: AddToCartFormProps) {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    if (selectedSize === null) {
      toast({
        title: 'Size not selected',
        description: 'Please select a size before adding to cart.',
        variant: 'destructive',
      });
      return;
    }
    addToCart(product, selectedSize);
    toast({
      title: 'Added to cart!',
      description: `${product.name} (Size: ${selectedSize}) has been added to your cart.`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <Label className="text-base font-medium mb-3 block">Select Size:</Label>
        <RadioGroup
          onValueChange={(value) => setSelectedSize(Number(value))}
          className="flex flex-wrap gap-2"
        >
          {product.sizes.map((size) => (
            <div key={size}>
              <RadioGroupItem value={String(size)} id={`size-${size}`} className="sr-only" />
              <Label
                htmlFor={`size-${size}`}
                className={cn(
                  'flex items-center justify-center rounded-md border-2 w-12 h-12 cursor-pointer transition-colors',
                  'hover:border-primary',
                  selectedSize === size
                    ? 'border-primary bg-primary/10 text-primary font-semibold'
                    : 'border-border'
                )}
              >
                {size}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
      <Button size="lg" className="w-full" onClick={handleAddToCart} style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}>
        <ShoppingCart className="mr-2 h-5 w-5" />
        Add to Cart
      </Button>
    </div>
  );
}
