'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { statsService } from '@/services/statsService';
import { DollarSign, TrendingUp, Users, ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';

export default function RevenuePage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const breadcrumbs = [
    { label: 'SUPERADMIN' },
    { label: 'Revenue & Stats' },
  ];

  const fetchStats = async () => {
    try {
      setLoading(true);
      const data = await statsService.getPlatformStats();
      setStats(data.stats);
    } catch (error: any) {
      toast.error(error || 'Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={['SUPERADMIN']}>
        <DashboardLayout breadcrumbs={breadcrumbs}>
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500">Loading statistics...</p>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['SUPERADMIN']}>
      <DashboardLayout breadcrumbs={breadcrumbs}>
        <div className="space-y-8">
          {/* Page Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Revenue & Statistics</h1>
            <p className="text-gray-600 mt-1">Platform-wide analytics and revenue breakdown</p>
          </div>

          {/* Revenue Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card hover>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Sales</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-2">
                      ₹{stats?.sales?.totalPlatformSales?.toLocaleString() || 0}
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card hover>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Platform Commission</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-2">
                      ₹{stats?.sales?.totalPlatformCommission?.toLocaleString() || 0}
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card hover>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Vendors</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-2">
                      {stats?.vendors?.total || 0}
                    </h3>
                    <p className="text-sm text-green-600 mt-1">
                      {stats?.vendors?.approved || 0} Active
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card hover>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Customers</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-2">
                      {stats?.users?.customers || 0}
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Vendor Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Vendor Status Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Approved</span>
                    <span className="font-semibold text-green-600">
                      {stats?.vendors?.approved || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Pending</span>
                    <span className="font-semibold text-yellow-600">
                      {stats?.vendors?.pending || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Suspended</span>
                    <span className="font-semibold text-gray-600">
                      {stats?.vendors?.suspended || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Rejected</span>
                    <span className="font-semibold text-red-600">
                      {stats?.vendors?.rejected || 0}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>User Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Total Users</span>
                    <span className="font-semibold text-gray-900">
                      {stats?.users?.total || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Customers</span>
                    <span className="font-semibold text-blue-600">
                      {stats?.users?.customers || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Vendors</span>
                    <span className="font-semibold text-purple-600">
                      {stats?.users?.vendors || 0}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Commission Info */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-600">Gross Revenue</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    ₹{stats?.sales?.totalPlatformSales?.toLocaleString() || 0}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Platform Commission</p>
                  <p className="text-2xl font-bold text-purple-600 mt-1">
                    ₹{stats?.sales?.totalPlatformCommission?.toLocaleString() || 0}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Vendor Earnings</p>
                  <p className="text-2xl font-bold text-green-600 mt-1">
                    ₹{((stats?.sales?.totalPlatformSales || 0) - (stats?.sales?.totalPlatformCommission || 0)).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
