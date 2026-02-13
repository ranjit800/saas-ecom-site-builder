'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, MapPin, CreditCard, Package, ArrowRight, ArrowLeft } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatPrice } from '@/lib/utils';
import { mockCartItems } from '@/lib/mockCartData';
import toast from 'react-hot-toast';

const addressSchema = z.object({
  fullName: z.string().min(3, 'Full name is required'),
  mobile: z.string().min(10, 'Valid mobile number is required'),
  addressLine1: z.string().min(5, 'Address is required'),
  addressLine2: z.string().optional(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().min(4, 'Valid pincode is required'),
  country: z.string().min(2, 'Country is required'),
});

type AddressFormData = z.infer<typeof addressSchema>;

const steps = [
  { id: 1, name: 'Shipping', icon: MapPin },
  { id: 2, name: 'Payment', icon: CreditCard },
  { id: 3, name: 'Review', icon: Package },
];

export default function CheckoutPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState<AddressFormData | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: shippingAddress || undefined,
  });

  // Calculate totals from cart
  const cartTotals = mockCartItems.reduce(
    (acc, item) => {
      const price = item.product.discountedPrice || item.product.price;
      const itemTotal = price * item.quantity;
      
      if (item.product.currency === 'INR') {
        acc.inr += itemTotal;
      } else {
        acc.usd += itemTotal;
      }
      acc.items += item.quantity;
      return acc;
    },
    { inr: 0, usd: 0, items: 0 }
  );

  const handleAddressSubmit = (data: AddressFormData) => {
    setShippingAddress(data);
    setCurrentStep(2);
  };

  const handlePaymentSubmit = () => {
    if (!paymentMethod) {
      toast.error('Please select a payment method');
      return;
    }
    setCurrentStep(3);
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    try {
      // TODO: Replace with real API call to orderService.createOrder()
      // const response = await orderService.createOrder({ 
      //   shippingAddress, 
      //   paymentMethod,
      //   items: mockCartItems
      // });
      
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      toast.success('Order placed successfully! 🎉');
      router.push('/dashboard/orders'); // Redirect to dashboard orders page
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order');
    } finally {
      setIsProcessing(false);
    }
  };

  if (mockCartItems.length === 0) {
    return (
      <MainLayout>
        <div className="container-custom py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">Add some products to continue</p>
          <Button onClick={() => router.push('/products')}>Continue Shopping</Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container-custom py-12">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      currentStep >= step.id
                        ? 'bg-primary text-white'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {currentStep > step.id ? (
                      <Check className="h-6 w-6" />
                    ) : (
                      <step.icon className="h-6 w-6" />
                    )}
                  </div>
                  <span className="mt-2 text-sm font-medium">{step.name}</span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-24 h-1 mx-4 transition-all ${
                      currentStep > step.id ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step 1: Shipping Address */}
            {currentStep === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit(handleAddressSubmit)} className="space-y-4">
                    <Input
                      label="Full Name"
                      placeholder="John Doe"
                      error={errors.fullName?.message}
                      {...register('fullName')}
                    />

                    <Input
                      label="Mobile Number"
                      placeholder="+91 9876543210"
                      error={errors.mobile?.message}
                      {...register('mobile')}
                    />

                    <Input
                      label="Address Line 1"
                      placeholder="House No., Building Name"
                      error={errors.addressLine1?.message}
                      {...register('addressLine1')}
                    />

                    <Input
                      label="Address Line 2 (Optional)"
                      placeholder="Road, Area, Colony"
                      {...register('addressLine2')}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="City"
                        placeholder="Mumbai"
                        error={errors.city?.message}
                        {...register('city')}
                      />

                      <Input
                        label="State"
                        placeholder="Maharashtra"
                        error={errors.state?.message}
                        {...register('state')}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Pincode"
                        placeholder="400001"
                        error={errors.pincode?.message}
                        {...register('pincode')}
                      />

                      <Input
                        label="Country"
                        placeholder="India"
                        error={errors.country?.message}
                        {...register('country')}
                      />
                    </div>

                    <Button type="submit" variant="primary" className="w-full" size="lg">
                      Continue to Payment
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Payment Method */}
            {currentStep === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        paymentMethod === 'razorpay'
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                      onClick={() => setPaymentMethod('razorpay')}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          checked={paymentMethod === 'razorpay'}
                          onChange={() => setPaymentMethod('razorpay')}
                          className="h-4 w-4"
                        />
                        <div>
                          <div className="font-medium">Razorpay</div>
                          <div className="text-sm text-muted-foreground">
                            Credit/Debit Card, UPI, Net Banking, Wallets
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        paymentMethod === 'cod'
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                      onClick={() => setPaymentMethod('cod')}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                          className="h-4 w-4"
                        />
                        <div>
                          <div className="font-medium">Cash on Delivery</div>
                          <div className="text-sm text-muted-foreground">
                            Pay when you receive your order
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        onClick={() => setCurrentStep(1)}
                        className="w-full"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                      </Button>
                      <Button
                        variant="primary"
                        onClick={handlePaymentSubmit}
                        className="w-full"
                        size="lg"
                      >
                        Review Order
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Order Review */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Shipping Address</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {shippingAddress && (
                      <div className="space-y-1">
                        <p className="font-medium">{shippingAddress.fullName}</p>
                        <p className="text-sm">{shippingAddress.mobile}</p>
                        <p className="text-sm">{shippingAddress.addressLine1}</p>
                        {shippingAddress.addressLine2 && (
                          <p className="text-sm">{shippingAddress.addressLine2}</p>
                        )}
                        <p className="text-sm">
                          {shippingAddress.city}, {shippingAddress.state} - {shippingAddress.pincode}
                        </p>
                        <p className="text-sm">{shippingAddress.country}</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setCurrentStep(1)}
                          className="mt-2"
                        >
                          Edit Address
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">
                        {paymentMethod === 'razorpay' ? 'Razorpay' : 'Cash on Delivery'}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => setCurrentStep(2)}>
                        Change
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setCurrentStep(2)} className="w-full">
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </Button>
                  <Button
                    variant="gradient"
                    onClick={handlePlaceOrder}
                    className="w-full"
                    size="lg"
                    loading={isProcessing}
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : 'Place Order'}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    {mockCartItems.map((item) => (
                      <div key={item._id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {item.product.name} x{item.quantity}
                        </span>
                        <span>
                          {formatPrice(
                            (item.product.discountedPrice || item.product.price) * item.quantity,
                            item.product.currency
                          )}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Items ({cartTotals.items})</span>
                    </div>
                    {cartTotals.inr > 0 && (
                      <div className="flex justify-between font-medium">
                        <span>Total (INR)</span>
                        <span>{formatPrice(cartTotals.inr, 'INR')}</span>
                      </div>
                    )}
                    {cartTotals.usd > 0 && (
                      <div className="flex justify-between font-medium">
                        <span>Total (USD)</span>
                        <span>{formatPrice(cartTotals.usd, 'USD')}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
