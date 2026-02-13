'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { formatPrice } from '@/lib/utils';
import type { MockCartItem } from '@/lib/mockCartData';

interface CartItemComponentProps {
  item: MockCartItem;
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemove: (itemId: string) => void;
}

export function CartItemComponent({ item, onUpdateQuantity, onRemove }: CartItemComponentProps) {
  const product = item.product;
  const displayPrice = product.discountedPrice || product.price;
  const itemTotal = displayPrice * item.quantity;

  return (
    <Card className="p-4">
      <div className="flex gap-4">
        {/* Product Image */}
        <Link href={`/products/${product._id}`} className="relative w-24 h-24 flex-shrink-0 bg-muted rounded-lg overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="96px"
            unoptimized
            className="object-cover"
          />
        </Link>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <Link href={`/products/${product._id}`}>
                <h3 className="font-semibold text-base line-clamp-2 hover:text-primary transition-colors">
                  {product.name}
                </h3>
              </Link>
              <Badge variant="default" className="mt-2">
                {product.vendor.shopName}
              </Badge>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRemove(item._id)}
              className="text-error hover:text-error hover:bg-error/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>

          {/* Price and Quantity */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onUpdateQuantity(item._id, Math.max(1, item.quantity - 1))}
                disabled={item.quantity <= 1}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-8 text-center font-medium">{item.quantity}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onUpdateQuantity(item._id, Math.min(product.stock, item.quantity + 1))}
                disabled={item.quantity >= product.stock}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>

            <div className="text-right">
              <div className="font-bold text-lg">
                {formatPrice(itemTotal, product.currency)}
              </div>
              {product.discountedPrice && (
                <div className="text-xs text-muted-foreground line-through">
                  {formatPrice(product.price * item.quantity, product.currency)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
