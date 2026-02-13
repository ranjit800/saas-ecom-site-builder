'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Switch } from '@/components/ui/Switch';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { Save, Settings as SettingsIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  // General Settings
  const [platformName, setPlatformName] = useState('Multi-Vendor Marketplace');
  const [platformEmail, setPlatformEmail] = useState('admin@platform.com');
  const [supportEmail, setSupportEmail] = useState('support@platform.com');
  
  // Commission Settings
  const [defaultCommission, setDefaultCommission] = useState('15');
  const [minCommission, setMinCommission] = useState('5');
  const [maxCommission, setMaxCommission] = useState('30');
  
  // Tax Settings
  const [enableTax, setEnableTax] = useState(true);
  const [defaultTaxRate, setDefaultTaxRate] = useState('18');
  const [taxName, setTaxName] = useState('GST');
  
  // Vendor Settings
  const [autoApproveVendors, setAutoApproveVendors] = useState(false);
  const [requireGST, setRequireGST] = useState(true);
  const [requirePAN, setRequirePAN] = useState(true);
  
  // Order Settings
  const [autoConfirmOrders, setAutoConfirmOrders] = useState(false);
  const [orderCancellationWindow, setOrderCancellationWindow] = useState('24');

  const breadcrumbs = [
    { label: 'SUPERADMIN' },
    { label: 'Settings' },
  ];

  const handleSaveGeneral = async () => {
    setSaving(true);
    try {
      // API call would go here
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('General settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCommission = async () => {
    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Commission settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveTax = async () => {
    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Tax settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveVendor = async () => {
    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Vendor settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'commission', label: 'Commission' },
    { id: 'tax', label: 'Tax' },
    { id: 'vendor', label: 'Vendor' },
    { id: 'orders', label: 'Orders' },
  ];

  return (
    <ProtectedRoute allowedRoles={['SUPERADMIN']}>
      <DashboardLayout breadcrumbs={breadcrumbs}>
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <SettingsIcon className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Platform Settings</h1>
              <p className="text-gray-600 mt-1">Manage platform configuration and preferences</p>
            </div>
          </div>

          {/* Settings Navigation */}
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onChange={setActiveTab}
          />

          {/* General Settings */}
          {activeTab === 'general' && (
            <Card>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Platform Name"
                  value={platformName}
                  onChange={(e) => setPlatformName(e.target.value)}
                  placeholder="Enter platform name"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Platform Email"
                    type="email"
                    value={platformEmail}
                    onChange={(e) => setPlatformEmail(e.target.value)}
                    placeholder="admin@platform.com"
                  />
                  <Input
                    label="Support Email"
                    type="email"
                    value={supportEmail}
                    onChange={(e) => setSupportEmail(e.target.value)}
                    placeholder="support@platform.com"
                  />
                </div>
                <div className="flex justify-end pt-4">
                  <Button
                    onClick={handleSaveGeneral}
                    leftIcon={<Save className="w-4 h-4" />}
                    loading={saving}
                  >
                    Save General Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Commission Settings */}
          {activeTab === 'commission' && (
            <Card>
              <CardHeader>
                <CardTitle>Commission Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <p className="text-sm text-purple-900">
                    <strong>Note:</strong> Commission rates can be customized per vendor. These are default values for new vendors.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Default Commission Rate (%)"
                    type="number"
                    value={defaultCommission}
                    onChange={(e) => setDefaultCommission(e.target.value)}
                    placeholder="15"
                    helperText="Applied to new vendors by default"
                  />
                  <Input
                    label="Minimum Commission (%)"
                    type="number"
                    value={minCommission}
                    onChange={(e) => setMinCommission(e.target.value)}
                    placeholder="5"
                    helperText="Lowest allowed commission"
                  />
                  <Input
                    label="Maximum Commission (%)"
                    type="number"
                    value={maxCommission}
                    onChange={(e) => setMaxCommission(e.target.value)}
                    placeholder="30"
                    helperText="Highest allowed commission"
                  />
                </div>
                <div className="flex justify-end pt-4">
                  <Button
                    onClick={handleSaveCommission}
                    leftIcon={<Save className="w-4 h-4" />}
                    loading={saving}
                  >
                    Save Commission Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tax Settings */}
          {activeTab === 'tax' && (
            <Card>
              <CardHeader>
                <CardTitle>Tax Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Switch
                  checked={enableTax}
                  onChange={setEnableTax}
                  label="Enable Tax"
                  description="Charge tax on orders"
                />
                {enableTax && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Tax Name"
                        value={taxName}
                        onChange={(e) => setTaxName(e.target.value)}
                        placeholder="GST, VAT, Sales Tax"
                      />
                      <Input
                        label="Default Tax Rate (%)"
                        type="number"
                        value={defaultTaxRate}
                        onChange={(e) => setDefaultTaxRate(e.target.value)}
                        placeholder="18"
                      />
                    </div>
                  </>
                )}
                <div className="flex justify-end pt-4">
                  <Button
                    onClick={handleSaveTax}
                    leftIcon={<Save className="w-4 h-4" />}
                    loading={saving}
                  >
                    Save Tax Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Vendor Settings */}
          {activeTab === 'vendor' && (
            <Card>
              <CardHeader>
                <CardTitle>Vendor Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Switch
                  checked={autoApproveVendors}
                  onChange={setAutoApproveVendors}
                  label="Auto-Approve Vendors"
                  description="Automatically approve new vendor applications (not recommended)"
                />
                <Switch
                  checked={requireGST}
                  onChange={setRequireGST}
                  label="Require GST Number"
                  description="Vendors must provide GST number during registration"
                />
                <Switch
                  checked={requirePAN}
                  onChange={setRequirePAN}
                  label="Require PAN Number"
                  description="Vendors must provide PAN number during registration"
                />
                <div className="flex justify-end pt-4">
                  <Button
                    onClick={handleSaveVendor}
                    leftIcon={<Save className="w-4 h-4" />}
                    loading={saving}
                  >
                    Save Vendor Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Order Settings */}
          {activeTab === 'orders' && (
            <Card>
              <CardHeader>
                <CardTitle>Order Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Switch
                  checked={autoConfirmOrders}
                  onChange={setAutoConfirmOrders}
                  label="Auto-Confirm Orders"
                  description="Automatically confirm orders when placed (vendors must manually process)"
                />
                <Input
                  label="Order Cancellation Window (hours)"
                  type="number"
                  value={orderCancellationWindow}
                  onChange={(e) => setOrderCancellationWindow(e.target.value)}
                  placeholder="24"
                  helperText="Customers can cancel orders within this time"
                />
                <div className="flex justify-end pt-4">
                  <Button
                    onClick={handleSaveGeneral}
                    leftIcon={<Save className="w-4 h-4" />}
                    loading={saving}
                  >
                    Save Order Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
