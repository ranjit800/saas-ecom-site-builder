'use client';

import Link from 'next/link';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function VendorPendingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full">
        <CardContent className="p-12 text-center space-y-6">
          <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
            <Clock className="w-12 h-12 text-yellow-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900">Application Under Review</h1>
          
          <p className="text-lg text-gray-600">
            Thank you for submitting your vendor application! Our team is currently reviewing your details.
          </p>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 space-y-4">
            <p className="text-sm text-gray-700">
              <strong>What happens next?</strong>
            </p>
            <div className="space-y-3 text-left">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700">Our team reviews your application (24-48 hours)</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700">You'll receive an email notification about the decision</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700">Once approved, you can access your vendor dashboard</p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Link href="/">
              <Button size="lg">Back to Home</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
