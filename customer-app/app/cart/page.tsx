'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { VendorGroup } from '@/components/cart/VendorGroup';
import { CartSummary } from '@/components/cart/CartSummary';
import { Button } from '@/components/ui/Button';
import { mockCartItems, type MockCartItem } from '@/lib/mockCartData';

export default function CartPage() {
  const [cartItems, setCartItems] = useState<MockCartItem[]>(mockCartItems);

  // Group items by vendor
  const groupedItems = useMemo(() => {
    const groups = new Map<string, { vendorName: string; items: MockCartItem[] }>();
    
    cartItems.forEach((item) => {
      const vendorId = item.product.vendor._id;
      const vendorName = item.product.vendor.shopName;
      
      if (!groups.has(vendorId)) {
        groups.set(vendorId, { vendorName, items: [] });
      }
      
      groups.get(vendorId)!.items.push(item);
    });
    
    return Array.from(groups.entries());
  }, [cartItems]);

  // Calculate totals
  const { subtotalINR, subtotalUSD, totalItems } = useMemo(() => {
    let inr = 0;
    let usd = 0;
    let count = 0;

    cartItems.forEach((item) => {
      const price = item.product.discountedPrice || item.product.price;
      const itemTotal = price * item.quantity;
      
      if (item.product.currency === 'INR') {
        inr += itemTotal;
      } else {
        usd += itemTotal;
      }
      
      count += item.quantity;
    });

    return { subtotalINR: inr, subtotalUSD: usd, totalItems: count };
  }, [cartItems]);

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemove = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item._id !== itemId));
  };

  if (cartItems.length === 0) {
    return (
      <MainLayout>
        <div className="container-custom py-20">
          <div className="max-w-md mx-auto text-center">
            <div className="mb-6">
              <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
                <ShoppingBag className="h-12 w-12 text-muted-foreground" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">
              Add some products to your cart and they will appear here.
            </p>
            <Link href="/products">
              <Button variant="gradient" size="lg">
                <ShoppingBag className="h-5 w-5" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container-custom py-12">
        {/* Header */}
        <div className="mb-8">
          <Link href="/products">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Button>
          </Link>
          <h1 className="text-4xl font-display font-bold mb-2">Shopping Cart</h1>
          <p className="text-muted-foreground">
            {cartItems.length} product{cartItems.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {groupedItems.map(([vendorId, { vendorName, items }]) => (
              <VendorGroup
                key={vendorId}
                vendorId={vendorId}
                vendorName={vendorName}
                items={items}
                onUpdateQuantity={handleUpdateQuantity}
                onRemove={handleRemove}
              />
            ))}

            {/* Multi-Vendor Notice */}
            {groupedItems.length > 1 && (
              <div className="mt-8 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  💡 <strong>Note:</strong> Your cart contains items from {groupedItems.length} different vendors. 
                  Separate orders will be created for each vendor at checkout.
                </p>
              </div>
            )}
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <CartSummary
              subtotalINR={subtotalINR}
              subtotalUSD={subtotalUSD}
              totalItems={totalItems}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
