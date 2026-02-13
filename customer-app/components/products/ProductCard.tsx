'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Star } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import type { MockProduct } from '@/lib/mockData';

interface ProductCardProps {
  product: MockProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const discount = product.discountedPrice
    ? calculateDiscount(product.price, product.discountedPrice)
    : 0;

  const displayPrice = product.discountedPrice || product.price;

  return (
    <Card hover className="overflow-hidden group">
      {/* Product Image */}
      <Link href={`/products/${product._id}`} className="block relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {discount > 0 && (
          <Badge variant="error" className="absolute top-2 right-2">
            {discount}% OFF
          </Badge>
        )}
        {product.stock < 10 && product.stock > 0 && (
          <Badge variant="warning" className="absolute top-2 left-2">
            Only {product.stock} left
          </Badge>
        )}
        {product.stock === 0 && (
          <Badge variant="error" className="absolute top-2 left-2">
            Out of Stock
          </Badge>
        )}
      </Link>

      {/* Product Info */}
      <div className="p-4">
        {/* Vendor Badge */}
        <Badge variant="default" className="mb-2">
          {product.vendor.shopName}
        </Badge>

        {/* Product Name */}
        <Link href={`/products/${product._id}`}>
          <h3 className="font-semibold text-base mb-2 line-clamp-2 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(product.rating)
                    ? 'fill-warning text-warning'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            ({product.numRatings})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-xl font-bold">
            {formatPrice(displayPrice, product.currency)}
          </span>
          {product.discountedPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.price, product.currency)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          variant="primary"
          className="w-full"
          size="sm"
          disabled={product.stock === 0}
        >
          <ShoppingCart className="h-4 w-4" />
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </div>
    </Card>
  );
}
