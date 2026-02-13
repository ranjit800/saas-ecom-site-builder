'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ShoppingCart, Star, Store, Package, Shield } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { mockProducts } from '@/lib/mockData';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  // Find product by ID from mock data
  const product = mockProducts.find((p) => p._id === params.id);

  if (!product) {
    return (
      <MainLayout>
        <div className="container-custom py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/products')}>
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Button>
        </div>
      </MainLayout>
    );
  }

  const discount = product.discountedPrice
    ? calculateDiscount(product.price, product.discountedPrice)
    : 0;
  const displayPrice = product.discountedPrice || product.price;

  return (
    <MainLayout>
      <div className="container-custom py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Image */}
          <div>
            <Card className="overflow-hidden">
              <div className="aspect-square relative bg-muted">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized
                  className="object-cover"
                />
                {discount > 0 && (
                  <Badge variant="error" className="absolute top-4 right-4">
                    {discount}% OFF
                  </Badge>
                )}
              </div>
            </Card>
          </div>

          {/* Right Column - Details */}
          <div>
            {/* Vendor Badge */}
            <div className="flex items-center gap-2 mb-4">
              <Store className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Sold by</span>
              <Badge variant="default">{product.vendor.shopName}</Badge>
            </div>

            {/* Product Name */}
            <h1 className="text-3xl font-display font-bold mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-warning text-warning'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating} ({product.numRatings} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-bold">
                  {formatPrice(displayPrice, product.currency)}
                </span>
                {product.discountedPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(product.price, product.currency)}
                  </span>
                )}
              </div>
              {discount > 0 && (
                <p className="text-success font-medium">
                  You save {formatPrice(product.price - displayPrice, product.currency)}
                </p>
              )}
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {product.stock > 0 ? (
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-success" />
                  <span className="text-success font-medium">
                    {product.stock > 10
                      ? 'In Stock'
                      : `Only ${product.stock} left in stock`}
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-error" />
                  <span className="text-error font-medium">Out of Stock</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Quantity</label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              variant="gradient"
              size="lg"
              className="w-full mb-4"
              disabled={product.stock === 0}
            >
              <ShoppingCart className="h-5 w-5" />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>

            {/* Features */}
            <Card className="p-4 bg-muted/50 border-none">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="text-sm">Secure Payment</span>
                </div>
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-primary" />
                  <span className="text-sm">Fast Delivery</span>
                </div>
                <div className="flex items-center gap-3">
                  <Store className="h-5 w-5 text-primary" />
                  <span className="text-sm">Verified Vendor</span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Product Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="font-medium">Category:</span>
                <span className="ml-2 text-muted-foreground">{product.category}</span>
              </div>
              <div>
                <span className="font-medium">Stock:</span>
                <span className="ml-2 text-muted-foreground">{product.stock} units</span>
              </div>
              <div>
                <span className="font-medium">Currency:</span>
                <span className="ml-2 text-muted-foreground">{product.currency}</span>
              </div>
              <div>
                <span className="font-medium">Product ID:</span>
                <span className="ml-2 text-muted-foreground">{product._id}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
