'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Modal, ModalFooter } from '@/components/ui/Modal';
import { vendorService } from '@/services/vendorService';
import { Check, X, Ban, Search } from 'lucide-react';
import toast from 'react-hot-toast';

export default function VendorsPage() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVendor, setSelectedVendor] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const breadcrumbs = [
    { label: 'SUPERADMIN' },
    { label: 'Vendors' },
  ];

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const data = await vendorService.getAllVendors({
        status: statusFilter as any,
        search: searchTerm,
      });
      setVendors(data.vendors || []);
    } catch (error: any) {
      toast.error(error || 'Failed to fetch vendors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, [statusFilter, searchTerm]);

  const handleApprove = async (id: string) => {
    try {
      await vendorService.approveVendor(id);
      toast.success('Vendor approved successfully');
      fetchVendors();
    } catch (error: any) {
      toast.error(error || 'Failed to approve vendor');
    }
  };

  const handleReject = async (id: string) => {
    try {
      await vendorService.rejectVendor(id);
      toast.success('Vendor rejected');
      fetchVendors();
    } catch (error: any) {
      toast.error(error || 'Failed to reject vendor');
    }
  };

  const handleSuspend = async (id: string) => {
    try {
      await vendorService.suspendVendor(id);
      toast.success('Vendor suspended');
      fetchVendors();
    } catch (error: any) {
      toast.error(error || 'Failed to suspend vendor');
    }
  };

  const columns = [
    {
      key: 'shopName',
      header: 'Shop Name',
      render: (vendor: any) => (
        <div>
          <p className="font-semibold text-gray-900">{vendor.shopName}</p>
          <p className="text-sm text-gray-500">{vendor.user?.email}</p>
        </div>
      ),
    },
    {
      key: 'businessPhone',
      header: 'Contact',
    },
    {
      key: 'approvalStatus',
      header: 'Status',
      render: (vendor: any) => (
        <Badge
          variant={
            vendor.approvalStatus === 'APPROVED' ? 'success' :
            vendor.approvalStatus === 'PENDING' ? 'warning' :
            vendor.approvalStatus === 'SUSPENDED' ? 'gray' :
            'error'
          }
        >
          {vendor.approvalStatus}
        </Badge>
      ),
    },
    {
      key: 'commissionRate',
      header: 'Commission',
      render: (vendor: any) => `${vendor.commissionRate || 0}%`,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (vendor: any) => (
        <div className="flex gap-2">
          {vendor.approvalStatus === 'PENDING' && (
            <>
              <Button
                size="sm"
                variant="success"
                leftIcon={<Check className="w-4 h-4" />}
                onClick={() => handleApprove(vendor._id)}
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="error"
                leftIcon={<X className="w-4 h-4" />}
                onClick={() => handleReject(vendor._id)}
              >
                Reject
              </Button>
            </>
          )}
          {vendor.approvalStatus === 'APPROVED' && (
            <Button
              size="sm"
              variant="warning"
              leftIcon={<Ban className="w-4 h-4" />}
              onClick={() => handleSuspend(vendor._id)}
            >
              Suspend
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setSelectedVendor(vendor);
              setIsModalOpen(true);
            }}
          >
            View
          </Button>
        </div>
      ),
    },
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'PENDING', label: 'Pending' },
    { value: 'APPROVED', label: 'Approved' },
    { value: 'REJECTED', label: 'Rejected' },
    { value: 'SUSPENDED', label: 'Suspended' },
  ];

  return (
    <ProtectedRoute allowedRoles={['SUPERADMIN']}>
      <DashboardLayout breadcrumbs={breadcrumbs}>
        <div className="space-y-6">
          {/* Page Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Vendor Management</h1>
            <p className="text-gray-600 mt-1">Manage and approve vendor registrations</p>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  placeholder="Search by shop name or email..."
                  icon={<Search className="w-4 h-4" />}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Select
                  options={statusOptions}
                  value={statusFilter}
                  onChange={setStatusFilter}
                  placeholder="Filter by status"
                />
                <Button variant="outline" onClick={fetchVendors}>
                  Refresh
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Vendors Table */}
          <Card>
            <CardHeader>
              <CardTitle>Vendors ({vendors.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {loading ? (
                <div className="p-12 text-center text-gray-500">Loading vendors...</div>
              ) : (
                <Table
                  data={vendors}
                  columns={columns}
                  emptyMessage="No vendors found"
                />
              )}
            </CardContent>
          </Card>

          {/* Vendor Details Modal */}
          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="Vendor Details"
            size="lg"
          >
            {selectedVendor && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Shop Information</h3>
                  <div className="mt-2 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Shop Name</p>
                      <p className="font-medium">{selectedVendor.shopName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <Badge
                        variant={
                          selectedVendor.approvalStatus === 'APPROVED' ? 'success' :
                          selectedVendor.approvalStatus === 'PENDING' ? 'warning' :
                          'error'
                        }
                      >
                        {selectedVendor.approvalStatus}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Business Phone</p>
                      <p className="font-medium">{selectedVendor.businessPhone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Business Email</p>
                      <p className="font-medium">{selectedVendor.businessEmail}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-sm text-gray-600">Address</p>
                      <p className="font-medium">{selectedVendor.businessAddress}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">Business Details</h3>
                  <div className="mt-2 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">GST Number</p>
                      <p className="font-medium">{selectedVendor.gstNumber || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">PAN Number</p>
                      <p className="font-medium">{selectedVendor.panNumber || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                Close
              </Button>
            </ModalFooter>
          </Modal>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
