import Link from 'next/link';
import { Bot } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Bot className="h-6 w-6 text-primary" />
              <span className="font-headline text-xl font-bold">SepatuHub</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Your ultimate destination for the best shoes online.
            </p>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/category/running" className="text-muted-foreground hover:text-foreground">Running</Link></li>
              <li><Link href="/category/lifestyle" className="text-muted-foreground hover:text-foreground">Lifestyle</Link></li>
              <li><Link href="/category/basketball" className="text-muted-foreground hover:text-foreground">Basketball</Link></li>
              <li><Link href="/category/sepak-bola" className="text-muted-foreground hover:text-foreground">Sepak Bola</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact Us</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-foreground">FAQ</Link></li>
              <li><Link href="/shipping-returns" className="text-muted-foreground hover:text-foreground">Shipping & Returns</Link></li>
              <li><Link href="/size-guide" className="text-muted-foreground hover:text-foreground">Size Guide</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Company</h3>
             <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} SepatuHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
