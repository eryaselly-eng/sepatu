'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { useEffect } from 'react';

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-md mx-auto bg-card p-8 rounded-lg shadow-lg text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-green-500" />
        <h1 className="mt-4 font-headline text-3xl font-bold">Thank You For Your Order!</h1>
        <p className="mt-2 text-muted-foreground">
          Your order has been placed successfully. We've sent a confirmation email with your order details.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Continue Shopping</Link>
        </Button>
      </div>
    </div>
  );
}
