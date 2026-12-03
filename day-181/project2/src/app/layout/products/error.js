'use client';

import Link from 'next/link';
import React, { useEffect } from 'react';
import { AlertCircle, ArrowLeft, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const ProductsError = ({ error, reset }) => {
  useEffect(() => {
    console.error('Products fetch error:', error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md border-border/60 shadow-sm">
        <CardContent className="flex flex-col items-center space-y-6 p-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <AlertCircle className="h-7 w-7" />
          </div>

          <div className="space-y-2">
            <h1 className="font-heading text-2xl font-semibold tracking-tight text-card-foreground">
              Unable to load products
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Something went wrong while fetching the product catalog. Please
              check your connection and try again.
            </p>
          </div>

          {error?.message && (
            <div className="w-full rounded-lg border border-border/60 bg-muted/50 px-3.5 py-2.5 text-left font-mono text-xs text-muted-foreground">
              {error.message}
            </div>
          )}

          <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Button onClick={() => reset()} className="gap-2">
              <RotateCw className="h-4 w-4" />
              Try Again
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link href="/layout/home">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductsError;