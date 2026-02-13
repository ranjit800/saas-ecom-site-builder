'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { checkAuth } from '@/store/slices/authSlice';
import { PageLoader } from '@/components/ui/Loader';
import { vendorService } from '@/services/vendorService';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: ('SUPERADMIN' | 'VENDOR')[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [isChecking, setIsChecking] = useState(true);
  const [vendorStatus, setVendorStatus] = useState<string | null>(null);

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        await dispatch(checkAuth()).unwrap();
      } catch (error) {
        router.push('/login');
      } finally {
        setIsChecking(false);
      }
    };

    verifyAuth();
  }, [dispatch, router]);

  // Check vendor status if user is a vendor
  useEffect(() => {
    const checkVendorStatus = async () => {
      if (!isChecking && isAuthenticated && user?.role === 'VENDOR') {
        try {
          const response = await vendorService.getVendorProfile();
          setVendorStatus(response.vendor?.approvalStatus || 'NO_APPLICATION');
        } catch (error: any) {
          // If error 404 or vendor not found, they haven't applied yet
          setVendorStatus('NO_APPLICATION');
        }
      }
    };

    checkVendorStatus();
  }, [isChecking, isAuthenticated, user]);

  useEffect(() => {
    if (!isChecking && isAuthenticated && user) {
      // Check if user role is allowed
      if (allowedRoles && !allowedRoles.includes(user.role as any)) {
        // Redirect to appropriate dashboard
        if (user.role === 'SUPERADMIN') {
          router.push('/superadmin/dashboard');
        } else if (user.role === 'VENDOR') {
          // Check vendor status
          if (vendorStatus === 'NO_APPLICATION') {
            router.push('/apply-vendor');
          } else if (vendorStatus === 'PENDING') {
            router.push('/vendor/pending');
          } else if (vendorStatus === 'APPROVED') {
            router.push('/vendor/dashboard');
          } else if (vendorStatus === 'REJECTED' || vendorStatus === 'SUSPENDED') {
            router.push('/vendor/status');
          }
        } else {
          router.push('/login');
        }
      } else if (user.role === 'VENDOR' && allowedRoles?.includes('VENDOR')) {
        // If accessing vendor routes, check if they're approved
        const currentPath = window.location.pathname;
        
        if (vendorStatus === 'NO_APPLICATION' && currentPath !== '/apply-vendor') {
          router.push('/apply-vendor');
        } else if (vendorStatus === 'PENDING' && currentPath !== '/vendor/pending' && currentPath !== '/apply-vendor') {
          router.push('/vendor/pending');
        } else if ((vendorStatus === 'REJECTED' || vendorStatus === 'SUSPENDED') && currentPath !== '/vendor/status') {
          router.push('/vendor/status');
        }
      }
    }
  }, [isChecking, isAuthenticated, user, vendorStatus, allowedRoles, router]);

  if (isChecking || (user?.role === 'VENDOR' && vendorStatus === null)) {
    return <PageLoader message="Verifying authentication..." />;
  }

  if (!isAuthenticated) {
    return <PageLoader message="Redirecting to login..." />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role as any)) {
    return <PageLoader message="Redirecting..." />;
  }

  return <>{children}</>;
}
