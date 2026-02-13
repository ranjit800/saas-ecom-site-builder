'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { XCircle, Ban } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAppSelector } from '@/store/store';
import { vendorService } from '@/services/vendorService';

export default function VendorStatusPage() {
  const { user } = useAppSelector((state) => state.auth);
  const [status, setStatus] = useState<'REJECTED' | 'SUSPENDED' | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await vendorService.getVendorProfile();
        setStatus(response.vendor?.approvalStatus);
      } catch (error) {
        setStatus('REJECTED');
      }
    };
    fetchStatus();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full">
        <CardContent className="p-12 text-center space-y-6">
          <div className={`w-24 h-24 ${status === 'SUSPENDED' ? 'bg-orange-100' : 'bg-red-100'} rounded-full flex items-center justify-center mx-auto`}>
            {status === 'SUSPENDED' ? (
              <Ban className="w-12 h-12 text-orange-600" />
            ) : (
              <XCircle className="w-12 h-12 text-red-600" />
            )}
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900">
            {status === 'SUSPENDED' ? 'Account Suspended' : 'Application Rejected'}
          </h1>
          
          <p className="text-lg text-gray-600">
            {status === 'SUSPENDED'
              ? 'Your vendor account has been suspended by our team.'
              : 'Unfortunately, your vendor application has been rejected.'}
          </p>

          <div className={`${status === 'SUSPENDED' ? 'bg-orange-50 border-orange-200' : 'bg-red-50 border-red-200'} border  rounded-lg p-6`}>
            <p className="text-sm text-gray-700">
              <strong>Need help?</strong>
              <br />
              Please contact our support team for more information about your account status.
            </p>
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
