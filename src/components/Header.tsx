'use client';

import Link from 'next/link';
import { ShoppingBag, User, Bot } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from '@/hooks/use-cart';

const navLinks = [
  { href: '/#products', label: 'All Shoes' },
  { href: '/category/running', label: 'Running' },
  { href: '/category/lifestyle', label: 'Lifestyle' },
  { href: '/category/basketball', label: 'Basketball' },
  { href: '/category/sepak-bola', label: 'Sepak Bola' },
];

export function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold">SepatuHub</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" aria-label="My Account">
            <User className="h-5 w-5" />
          </Button>
          <Link href="/cart" aria-label={`Shopping cart with ${totalItems} items`}>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
