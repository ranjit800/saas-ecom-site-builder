'use client';

import Link from 'next/link';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { formatPrice } from '@/lib/utils';

interface CartSummaryProps {
  subtotalINR: number;
  subtotalUSD: number;
  totalItems: number;
}

export function CartSummary({ subtotalINR, subtotalUSD, totalItems }: CartSummaryProps) {
  return (
    <Card className="p-6 sticky top-20">
      <h3 className="font-semibold text-lg mb-4">Order Summary</h3>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Items ({totalItems})</span>
        </div>
        
        {subtotalINR > 0 && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal (INR)</span>
            <span className="font-medium">{formatPrice(subtotalINR, 'INR')}</span>
          </div>
        )}
        
        {subtotalUSD > 0 && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal (USD)</span>
            <span className="font-medium">{formatPrice(subtotalUSD, 'USD')}</span>
          </div>
        )}
      </div>

      <div className="border-t pt-4 mb-6">
        {subtotalINR > 0 && (
          <div className="flex justify-between mb-2">
            <span className="font-semibold text-lg">Total (INR)</span>
            <span className="font-bold text-lg">{formatPrice(subtotalINR, 'INR')}</span>
          </div>
        )}
        {subtotalUSD > 0 && (
          <div className="flex justify-between">
            <span className="font-semibold text-lg">Total (USD)</span>
            <span className="font-bold text-lg">{formatPrice(subtotalUSD, 'USD')}</span>
          </div>
        )}
      </div>

      <Link href="/checkout">
        <Button variant="gradient" size="lg" className="w-full">
          Proceed to Checkout
        </Button>
      </Link>

      <p className="text-xs text-muted-foreground text-center mt-4">
        Shipping and taxes calculated at checkout
      </p>
    </Card>
  );
}
