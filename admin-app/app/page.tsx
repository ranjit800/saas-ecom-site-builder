'use client';

import Link from 'next/link';
import { ArrowRight, ShoppingBag, TrendingUp, Users, Shield, Check, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export default function LandingPage() {
  const features = [
    {
      icon: ShoppingBag,
      title: 'Easy Product Management',
      description: 'List and manage your products with our intuitive dashboard',
    },
    {
      icon: TrendingUp,
      title: 'Grow Your Business',
      description: 'Access millions of customers and increase your sales',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Your data and transactions are always protected',
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: '24/7 support to help you succeed',
    },
  ];

  const benefits = [
    'Zero setup fees',
    'Low commission rates',
    'Fast payouts',
    'Marketing support',
    'Analytics dashboard',
    'Mobile app access',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-gray-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold text-gray-900">VendorHub</span>
            </div>
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium">
                <Star className="w-4 h-4 fill-current" />
                <span>Trusted by 10,000+ Vendors</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Start Selling
                <span className="block text-purple-600">Your Products Today</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Join India's fastest-growing multi-vendor marketplace. Reach millions of customers and grow your business with zero setup fees.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup">
                  <Button size="lg" className="w-full sm:w-auto">
                    Become a Vendor
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Login to Dashboard
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <div className="text-3xl font-bold text-purple-600">10K+</div>
                  <div className="text-sm text-gray-600">Active Vendors</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600">1M+</div>
                  <div className="text-sm text-gray-600">Products</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600">5M+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
              </div>
            </div>

            {/* Right Content - Illustration */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-purple-500 to-blue-600 rounded-3xl p-12 shadow-2xl">
                <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm"></div>
                <div className="relative space-y-6">
                  <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-lg">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Order Confirmed</div>
                      <div className="text-xs text-gray-500">₹12,450 earned</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-lg">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Sales Growing</div>
                      <div className="text-xs text-gray-500">+45% this month</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-lg">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">New Customers</div>
                      <div className="text-xs text-gray-500">+234 today</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600">
              Powerful tools to help you sell more
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} hover className="border-2 border-transparent hover:border-purple-500 transition-all">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto">
                    <feature.icon className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Why Choose VendorHub?
              </h2>
              <p className="text-xl text-purple-100 mb-8">
                Join thousands of successful sellers who trust us with their business
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-300 flex-shrink-0" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Ready to get started?
              </h3>
              <p className="text-gray-600 mb-6">
                Create your vendor account in just 5 minutes. No credit card required.
              </p>
              <Link href="/signup">
                <Button size="lg" className="w-full">
                  Apply as Vendor
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <p className="text-sm text-gray-500 mt-4 text-center">
                Already have an account?{' '}
                <Link href="/login" className="text-purple-600 font-medium hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <ShoppingBag className="w-6 h-6 text-purple-500" />
              <span className="text-xl font-bold text-white">VendorHub</span>
            </div>
            <p className="text-sm">
              © 2026 VendorHub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}