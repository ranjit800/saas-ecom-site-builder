'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Package } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatPrice, formatDate } from '@/lib/utils';
import { mockOrders } from '@/lib/mockOrderData';

const statusColors = {
  PENDING: 'warning',
  CONFIRMED: 'default',
  SHIPPED: 'secondary',
  DELIVERED: 'success',
  CANCELLED: 'error',
} as const;

export default function OrdersPage() {
  if (mockOrders.length === 0) {
    return (
      <DashboardLayout>
        <Card className="p-12 text-center">
          <div className="mb-6">
            <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
              <Package className="h-12 w-12 text-muted-foreground" />
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>
          <p className="text-muted-foreground mb-6">
            You haven't placed any orders yet. Start shopping!
          </p>
          <Link href="/products">
            <Button variant="gradient">Browse Products</Button>
          </Link>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">My Orders</h2>
          <p className="text-muted-foreground">{mockOrders.length} orders</p>
        </div>

        {mockOrders.map((order) => (
          <Card key={order._id} hover>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg mb-2">
                    Order #{order.orderNumber}
                  </CardTitle>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Placed on {formatDate(order.createdAt)}</span>
                    <span>•</span>
                    <span>{order.vendor.shopName}</span>
                  </div>
                </div>
                <Badge variant={statusColors[order.status]}>{order.status}</Badge>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                {/* Order Items */}
                <div className="space-y-3">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="relative w-16 h-16 flex-shrink-0 bg-muted rounded-lg overflow-hidden">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          sizes="64px"
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium line-clamp-1">{item.product.name}</h4>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">
                          {formatPrice(item.price * item.quantity, item.product.currency)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Total */}
                <div className="border-t pt-4 flex items-center justify-between">
                  <span className="font-semibold">Order Total:</span>
                  <span className="text-xl font-bold">
                    {formatPrice(order.subtotal, order.currency)}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Link href={`/dashboard/orders/${order._id}`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      View Details
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  {order.status === 'DELIVERED' && (
                    <Button variant="primary" className="flex-1">
                      Reorder
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
