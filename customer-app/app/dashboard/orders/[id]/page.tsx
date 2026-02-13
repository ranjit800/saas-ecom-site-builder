'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Package, MapPin, CreditCard, Truck, CheckCircle } from 'lucide-react';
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

const statusSteps = [
  { status: 'PENDING', label: 'Order Placed', icon: Package },
  { status: 'CONFIRMED', label: 'Confirmed', icon: CheckCircle },
  { status: 'SHIPPED', label: 'Shipped', icon: Truck },
  { status: 'DELIVERED', label: 'Delivered', icon: CheckCircle },
];

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const order = mockOrders.find((o) => o._id === params.id);

  if (!order) {
    return (
      <DashboardLayout>
        <Card className="p-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Order Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The order you're looking for doesn't exist.
          </p>
          <Button onClick={() => router.push('/dashboard/orders')}>
            <ArrowLeft className="h-4 w-4" />
            Back to Orders
          </Button>
        </Card>
      </DashboardLayout>
    );
  }

  const currentStepIndex = statusSteps.findIndex((step) => step.status === order.status);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <Link href="/dashboard/orders">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4" />
              Back to Orders
            </Button>
          </Link>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Order #{order.orderNumber}</h1>
              <p className="text-muted-foreground">
                Placed on {formatDate(order.createdAt)}
              </p>
            </div>
            <Badge variant={statusColors[order.status]} className="text-base px-4 py-1">
              {order.status}
            </Badge>
          </div>
        </div>

        {/* Order Status Timeline */}
        {order.status !== 'CANCELLED' && (
          <Card>
            <CardHeader>
              <CardTitle>Order Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                {statusSteps.map((step, index) => {
                  const Icon = step.icon;
                  const isCompleted = index <= currentStepIndex;
                  const isActive = index === currentStepIndex;

                  return (
                    <div key={step.status} className="flex items-center flex-1">
                      <div className="flex flex-col items-center flex-1">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                            isCompleted
                              ? 'bg-primary text-white'
                              : 'bg-muted text-muted-foreground'
                          } ${isActive ? 'ring-4 ring-primary/20' : ''}`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="text-xs mt-2 text-center">{step.label}</span>
                      </div>
                      {index < statusSteps.length - 1 && (
                        <div
                          className={`h-1 flex-1 transition-all ${
                            index < currentStepIndex ? 'bg-primary' : 'bg-muted'
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Items */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex gap-4 pb-4 border-b last:border-0">
                      <div className="relative w-24 h-24 flex-shrink-0 bg-muted rounded-lg overflow-hidden">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          sizes="96px"
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <Link
                          href={`/products/${item.product._id}`}
                          className="font-semibold hover:text-primary transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1">Qty: {item.quantity}</p>
                        <p className="font-medium mt-2">
                          {formatPrice(item.price, item.product.currency)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold">
                          {formatPrice(item.price * item.quantity, item.product.currency)}
                        </p>
                      </div>
                    </div>
                  ))}

                  <div className="flex justify-between items-center pt-4 border-t">
                    <span className="text-lg font-semibold">Order Total</span>
                    <span className="text-2xl font-bold">
                      {formatPrice(order.subtotal, order.currency)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Details Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Shipping Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Shipping Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 text-sm">
                  <p className="font-medium">{order.shippingAddress.fullName}</p>
                  <p>{order.shippingAddress.mobile}</p>
                  <p>{order.shippingAddress.addressLine1}</p>
                  <p>
                    {order.shippingAddress.city}, {order.shippingAddress.state}
                  </p>
                  <p>
                    {order.shippingAddress.pincode}, {order.shippingAddress.country}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant="secondary">{order.paymentMethod}</Badge>
              </CardContent>
            </Card>

            {/* Vendor */}
            <Card>
              <CardHeader>
                <CardTitle>Vendor</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{order.vendor.shopName}</p>
                <Link href={`/shop/${order.vendor._id}`} className="text-sm text-primary hover:underline">
                  Visit Shop
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
