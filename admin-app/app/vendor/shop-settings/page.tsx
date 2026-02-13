'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { vendorService } from '@/services/vendorService';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ShopSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    shopName: '',
    shopDescription: '',
    businessEmail: '',
    businessPhone: '',
    businessAddress: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'India',
    },
    gstNumber: '',
    panNumber: '',
    bankDetails: {
      accountNumber: '',
      ifscCode: '',
      accountHolderName: '',
      bankName: '',
    },
  });

  const breadcrumbs = [
    { label: 'VENDOR' },
    { label: 'Shop Settings' },
  ];

  const fetchVendorProfile = async () => {
    try {
      setLoading(true);
      const data = await vendorService.getVendorProfile();
      
      if (data.vendor) {
        setFormData({
          shopName: data.vendor.shopName || '',
          shopDescription: data.vendor.shopDescription || '',
          businessEmail: data.vendor.businessEmail || '',
          businessPhone: data.vendor.businessPhone || '',
          businessAddress: {
            street: data.vendor.businessAddress?.street || '',
            city: data.vendor.businessAddress?.city || '',
            state: data.vendor.businessAddress?.state || '',
            zipCode: data.vendor.businessAddress?.zipCode || '',
            country: data.vendor.businessAddress?.country || 'India',
          },
          gstNumber: data.vendor.gstNumber || '',
          panNumber: data.vendor.panNumber || '',
          bankDetails: {
            accountNumber: data.vendor.bankDetails?.accountNumber || '',
            ifscCode: data.vendor.bankDetails?.ifscCode || '',
            accountHolderName: data.vendor.bankDetails?.accountHolderName || '',
            bankName: data.vendor.bankDetails?.bankName || '',
          },
        });
      }
    } catch (error: any) {
      toast.error(error || 'Failed to fetch vendor profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendorProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setSaving(true);
      await vendorService.updateVendorProfile(formData);
      toast.success('Shop settings updated successfully');
    } catch (error: any) {
      toast.error(error || 'Failed to update shop settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={['VENDOR']}>
        <DashboardLayout breadcrumbs={breadcrumbs}>
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500">Loading shop settings...</p>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['VENDOR']}>
      <DashboardLayout breadcrumbs={breadcrumbs}>
        <div className="space-y-6">
          {/* Page Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shop Settings</h1>
            <p className="text-gray-600 mt-1">Manage your shop information and business details</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Shop Information */}
            <Card>
              <CardHeader>
                <CardTitle>Shop Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Shop Name"
                  value={formData.shopName}
                  onChange={(e) => setFormData({ ...formData, shopName: e.target.value })}
                  placeholder="Enter your shop name"
                  required
                />
                <Textarea
                  label="Shop Description"
                  value={formData.shopDescription}
                  onChange={(e) => setFormData({ ...formData, shopDescription: e.target.value })}
                  placeholder="Describe your shop and products"
                />
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Business Email"
                    type="email"
                    value={formData.businessEmail}
                    onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                    placeholder="contact@yourshop.com"
                    required
                  />
                  <Input
                    label="Business Phone"
                    value={formData.businessPhone}
                    onChange={(e) => setFormData({ ...formData, businessPhone: e.target.value })}
                    placeholder="+91 12345 67890"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Business Address */}
            <Card>
              <CardHeader>
                <CardTitle>Business Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Street Address"
                  value={formData.businessAddress.street}
                  onChange={(e) => setFormData({
                    ...formData,
                    businessAddress: { ...formData.businessAddress, street: e.target.value }
                  })}
                  placeholder="123 Main Street"
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="City"
                    value={formData.businessAddress.city}
                    onChange={(e) => setFormData({
                      ...formData,
                      businessAddress: { ...formData.businessAddress, city: e.target.value }
                    })}
                    placeholder="Mumbai"
                  />
                  <Input
                    label="State"
                    value={formData.businessAddress.state}
                    onChange={(e) => setFormData({
                      ...formData,
                      businessAddress: { ...formData.businessAddress, state: e.target.value }
                    })}
                    placeholder="Maharashtra"
                  />
                  <Input
                    label="ZIP Code"
                    value={formData.businessAddress.zipCode}
                    onChange={(e) => setFormData({
                      ...formData,
                      businessAddress: { ...formData.businessAddress, zipCode: e.target.value }
                    })}
                    placeholder="400001"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tax Information */}
            <Card>
              <CardHeader>
                <CardTitle>Tax Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="GST Number"
                    value={formData.gstNumber}
                    onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
                    placeholder="22AAAAA0000A1Z5"
                  />
                  <Input
                    label="PAN Number"
                    value={formData.panNumber}
                    onChange={(e) => setFormData({ ...formData, panNumber: e.target.value })}
                    placeholder="ABCDE1234F"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Bank Details */}
            <Card>
              <CardHeader>
                <CardTitle>Bank Details (For Payouts)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Account Holder Name"
                    value={formData.bankDetails.accountHolderName}
                    onChange={(e) => setFormData({
                      ...formData,
                      bankDetails: { ...formData.bankDetails, accountHolderName: e.target.value }
                    })}
                    placeholder="John Doe"
                  />
                  <Input
                    label="Bank Name"
                    value={formData.bankDetails.bankName}
                    onChange={(e) => setFormData({
                      ...formData,
                      bankDetails: { ...formData.bankDetails, bankName: e.target.value }
                    })}
                    placeholder="HDFC Bank"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Account Number"
                    value={formData.bankDetails.accountNumber}
                    onChange={(e) => setFormData({
                      ...formData,
                      bankDetails: { ...formData.bankDetails, accountNumber: e.target.value }
                    })}
                    placeholder="1234567890"
                  />
                  <Input
                    label="IFSC Code"
                    value={formData.bankDetails.ifscCode}
                    onChange={(e) => setFormData({
                      ...formData,
                      bankDetails: { ...formData.bankDetails, ifscCode: e.target.value }
                    })}
                    placeholder="HDFC0001234"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button
                type="submit"
                size="lg"
                leftIcon={<Save className="w-4 h-4" />}
                loading={saving}
              >
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
