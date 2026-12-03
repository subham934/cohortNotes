'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import BrandLogo from './BrandLogo';
import { ModeToggle } from './toggleTheme';
import { useAuth } from '@/context/authContext';

const navLinks = [
  { href: '/layout/home', label: 'Home' },
  { href: '/layout/products', label: 'Products' },
];

const Navbar = () => {
  const pathname = usePathname();
  const { user } = useAuth();

  const userInitial = (user?.name || user?.email || 'U').charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/65">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Brand */}
        <BrandLogo href="/layout/home" />

        {/* Navigation Links */}
        <nav
          aria-label="Primary"
          className="flex items-center gap-1 rounded-full border border-border/60 bg-muted/50 p-1"
        >
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-1.5 text-[13px] font-medium tracking-wide transition-all ${
                  isActive
                    ? 'bg-background text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {user && (
            <div className="hidden items-center gap-2 rounded-full border border-border/60 bg-muted/40 py-1 pr-3 pl-1.5 sm:flex">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                {userInitial}
              </span>
              <span className="max-w-[120px] truncate text-xs font-medium text-foreground">
                {user.name || user.email}
              </span>
            </div>
          )}
          <ModeToggle />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
