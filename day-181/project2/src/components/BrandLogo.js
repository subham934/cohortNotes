import Link from 'next/link';
import React from 'react';
import { ShoppingBag } from 'lucide-react';

/**
 * Shared Nexora brand mark and wordmark link.
 */
const BrandLogo = ({ href = '/layout/home' }) => {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.5 transition-opacity hover:opacity-90"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
        <ShoppingBag className="h-4.5 w-4.5" />
      </span>
      <span className="font-heading text-2xl font-semibold tracking-tight text-foreground">
        Nexora
      </span>
    </Link>
  );
};

export default BrandLogo;
