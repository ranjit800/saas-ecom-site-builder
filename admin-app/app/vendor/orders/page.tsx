'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Modal, ModalFooter } from '@/components/ui/Modal';
import { orderService } from '@/services/orderService';
import { Eye, Package } from 'lucide-react';
import toast from 'react-hot-toast';

export default function VendorOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('');
  const [statusForm, setStatusForm] = useState({
    status: '',
    trackingNumber: '',
    vendorNotes: '',
  });

  const breadcrumbs = [
    { label: 'VENDOR' },
    { label: 'Orders' },
  ];

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getVendorOrders({ status: statusFilter as any });
      setOrders(data.orders || []);
    } catch (error: any) {
      // Silently handle - vendor might not have profile or orders yet
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const handleViewOrder = async (orderId: string) => {
    try {
      const data = await orderService.getOrderById(orderId);
      setSelectedOrder(data.order);
      setIsModalOpen(true);
    } catch (error: any) {
      toast.error(error || 'Failed to fetch order details');
    }
  };

  const handleUpdateStatus = (order: any) => {
    setSelectedOrder(order);
    setStatusForm({ status: '', trackingNumber: '', vendorNotes: '' });
    setIsStatusModalOpen(true);
  };

  const confirmStatusUpdate = async () => {
    if (!selectedOrder || !statusForm.status) {
      toast.error('Please select a status');
      return;
    }

    try {
      await orderService.updateOrderStatus(
        selectedOrder._id, 
        statusForm.status as 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED',
        {
          trackingNumber: statusForm.trackingNumber,
          vendorNotes: statusForm.vendorNotes,
        }
      );
      toast.success('Order status updated successfully');
      setIsStatusModalOpen(false);
      fetchOrders();
    } catch (error: any) {
      toast.error(error || 'Failed to update order status');
    }
  };

  const columns = [
    {
      key: 'orderNumber',
      header: 'Order #',
      render: (order: any) => (
        <p className="font-semibold text-gray-900">#{order.orderNumber}</p>
      ),
    },
    {
      key: 'customer',
      header: 'Customer',
      render: (order: any) => (
        <div>
          <p className="font-medium text-gray-900">
            {order.customer?.firstName} {order.customer?.lastName}
          </p>
          <p className="text-sm text-gray-500">{order.customer?.mobile}</p>
        </div>
      ),
    },
    {
      key: 'total',
      header: 'Total',
      render: (order: any) => (
        <p className="font-semibold text-gray-900">
          {order.currency === 'INR' ? '₹' : '$'}{order.total}
        </p>
      ),
    },
    {
      key: 'orderStatus',
      header: 'Status',
      render: (order: any) => (
        <Badge
          variant={
            order.orderStatus === 'DELIVERED' ? 'success' :
            order.orderStatus === 'SHIPPED' ? 'info' :
            order.orderStatus === 'PROCESSING' ? 'purple' :
            order.orderStatus === 'CONFIRMED' ? 'success' :
            order.orderStatus === 'CANCELLED' ? 'error' :
            'warning'
          }
        >
          {order.orderStatus}
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      header: 'Date',
      render: (order: any) => (
        <p className="text-gray-600">
          {new Date(order.createdAt).toLocaleDateString()}
        </p>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (order: any) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            leftIcon={<Eye className="w-4 h-4" />}
            onClick={() => handleViewOrder(order._id)}
          >
            View
          </Button>
          {!['DELIVERED', 'CANCELLED'].includes(order.orderStatus) && (
            <Button
              size="sm"
              variant="primary"
              leftIcon={<Package className="w-4 h-4" />}
              onClick={() => handleUpdateStatus(order)}
            >
              Update
            </Button>
          )}
        </div>
      ),
    },
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'PENDING', label: 'Pending' },
    { value: 'CONFIRMED', label: 'Confirmed' },
    { value: 'PROCESSING', label: 'Processing' },
    { value: 'SHIPPED', label: 'Shipped' },
    { value: 'DELIVERED', label: 'Delivered' },
    { value: 'CANCELLED', label: 'Cancelled' },
  ];

  const updateStatusOptions = [
    { value: 'CONFIRMED', label: 'Confirmed' },
    { value: 'PROCESSING', label: 'Processing' },
    { value: 'SHIPPED', label: 'Shipped' },
    { value: 'DELIVERED', label: 'Delivered' },
  ];

  return (
    <ProtectedRoute allowedRoles={['VENDOR']}>
      <DashboardLayout breadcrumbs={breadcrumbs}>
        <div className="space-y-6">
          {/* Page Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
            <p className="text-gray-600 mt-1">Manage your shop orders</p>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Select
                  options={statusOptions}
                  value={statusFilter}
                  onChange={setStatusFilter}
                  placeholder="Filter by status"
                />
                <Button variant="outline" onClick={fetchOrders}>
                  Refresh
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Orders Table */}
          <Card>
            <CardHeader>
              <CardTitle>Orders ({orders.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {loading ? (
                <div className="p-12 text-center text-gray-500">Loading orders...</div>
              ) : (
                <Table
                  data={orders}
                  columns={columns}
                  emptyMessage="No orders found"
                />
              )}
            </CardContent>
          </Card>

          {/* Order Details Modal */}
          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="Order Details"
            size="lg"
          >
            {selectedOrder && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Order Number</p>
                    <p className="font-semibold">#{selectedOrder.orderNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <Badge variant={selectedOrder.orderStatus === 'DELIVERED' ? 'success' : 'warning'}>
                      {selectedOrder.orderStatus}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Customer</p>
                    <p className="font-medium">
                      {selectedOrder.customer?.firstName} {selectedOrder.customer?.lastName}
                    </p>
                    <p className="text-sm text-gray-500">{selectedOrder.customer?.mobile}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Payment Method</p>
                    <p className="font-medium">{selectedOrder.paymentMethod}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Shipping Address</h4>
                  <p className="text-gray-700">{selectedOrder.shippingAddress?.fullName}</p>
                  <p className="text-gray-700">{selectedOrder.shippingAddress?.addressLine1}</p>
                  <p className="text-gray-700">
                    {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} {selectedOrder.shippingAddress?.zipCode}
                  </p>
                  <p className="text-gray-700">{selectedOrder.shippingAddress?.phone}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Items</h4>
                  {selectedOrder.items?.map((item: any, idx: number) => (
                    <div key={idx} className="flex justify-between py-2 border-b">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">
                        {selectedOrder.currency === 'INR' ? '₹' : '$'}{item.price * item.quantity}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>
                      {selectedOrder.currency === 'INR' ? '₹' : '$'}{selectedOrder.total}
                    </span>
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

          {/* Update Status Modal */}
          <Modal
            isOpen={isStatusModalOpen}
            onClose={() => setIsStatusModalOpen(false)}
            title="Update Order Status"
          >
            <div className="space-y-4">
              <Select
                label="New Status"
                options={updateStatusOptions}
                value={statusForm.status}
                onChange={(value) => setStatusForm({ ...statusForm, status: value })}
                placeholder="Select status"
              />
              <Input
                label="Tracking Number (Optional)"
                value={statusForm.trackingNumber}
                onChange={(e) => setStatusForm({ ...statusForm, trackingNumber: e.target.value })}
                placeholder="Enter tracking number"
              />
              <Textarea
                label="Notes (Optional)"
                value={statusForm.vendorNotes}
                onChange={(e) => setStatusForm({ ...statusForm, vendorNotes: e.target.value })}
                placeholder="Add any notes..."
              />
            </div>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsStatusModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={confirmStatusUpdate}>
                Update Status
              </Button>
            </ModalFooter>
          </Modal>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
