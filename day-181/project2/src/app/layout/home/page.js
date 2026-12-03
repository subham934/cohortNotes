import Link from 'next/link';
import React from 'react';
import {
  ArrowRight,
  Gem,
  Laptop,
  RotateCcw,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const perks = [
  {
    icon: Truck,
    title: 'Fast Free Shipping',
    description: 'Complimentary express delivery on all orders over $50.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Quality',
    description: 'Every item is inspected and backed by buyer protection.',
  },
  {
    icon: RotateCcw,
    title: '30-Day Returns',
    description: 'Simple, no-questions-asked returns and instant refunds.',
  },
];

const categories = [
  {
    name: 'Electronics',
    subtitle: 'Gadgets & tech gear',
    icon: Laptop,
    href: '/layout/products',
  },
  {
    name: 'Jewelry',
    subtitle: 'Timeless fine pieces',
    icon: Gem,
    href: '/layout/products',
  },
  {
    name: "Men's Fashion",
    subtitle: 'Everyday essentials',
    icon: Shirt,
    href: '/layout/products',
  },
  {
    name: "Women's Fashion",
    subtitle: 'Seasonal favorites',
    icon: ShoppingBag,
    href: '/layout/products',
  },
];

const highlights = [
  { value: '4.9/5', label: 'Customer rating' },
  { value: '24h', label: 'Express dispatch' },
  { value: '20+', label: 'Curated products' },
  { value: '100%', label: 'Secure checkout' },
];

const HomePage = () => {
  return (
    <ProtectedRoute>
      <div className="space-y-12 pb-10">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-card px-6 py-12 shadow-xs sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3.5 py-1 text-xs font-semibold tracking-wide text-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span>Curated Collection</span>
              </div>

              <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
                Everything you need, thoughtfully curated.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Explore handpicked electronics, jewelry, and everyday apparel
                designed to elevate your daily routine without the clutter.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button asChild size="lg" className="rounded-full px-6">
                  <Link href="/layout/products">
                    Browse Products
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full px-6"
                >
                  <a href="#categories">Explore Categories</a>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-border/60 bg-muted/40 p-5 transition-colors hover:bg-muted/70"
                >
                  <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Perks */}
        <section className="grid gap-5 md:grid-cols-3">
          {perks.map((perk) => {
            const Icon = perk.icon;
            return (
              <Card
                key={perk.title}
                className="border-border/60 bg-card/60 shadow-none transition-colors hover:bg-card"
              >
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-base font-semibold text-card-foreground">
                      {perk.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {perk.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </section>

        {/* Categories */}
        <section id="categories" className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Shop by Category
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Jump straight into what you are looking for.
              </p>
            </div>
            <Link
              href="/layout/products"
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.name} href={category.href} className="group">
                  <Card className="h-full border-border/60 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-border group-hover:shadow-md">
                    <CardContent className="flex flex-col justify-between gap-6 p-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-card-foreground">
                            {category.name}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {category.subtitle}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </ProtectedRoute>
  );
};

export default HomePage;
