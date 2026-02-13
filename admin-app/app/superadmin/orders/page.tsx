'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Modal, ModalFooter } from '@/components/ui/Modal';
import { orderService } from '@/services/orderService';
import { Eye } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SuperAdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('');

  const breadcrumbs = [
    { label: 'SUPERADMIN' },
    { label: 'Orders' },
  ];

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getOrders({ status: statusFilter as any });
      setOrders(data.orders || []);
    } catch (error: any) {
      toast.error(error || 'Failed to fetch orders');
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
          <p className="text-sm text-gray-500">{order.customer?.email}</p>
        </div>
      ),
    },
    {
      key: 'vendor',
      header: 'Vendor',
      render: (order: any) => (
        <p className="text-gray-900">{order.vendor?.shopName}</p>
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
        <Button
          size="sm"
          variant="outline"
          leftIcon={<Eye className="w-4 h-4" />}
          onClick={() => handleViewOrder(order._id)}
        >
          View
        </Button>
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

  return (
    <ProtectedRoute allowedRoles={['SUPERADMIN']}>
      <DashboardLayout breadcrumbs={breadcrumbs}>
        <div className="space-y-6">
          {/* Page Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Orders</h1>
            <p className="text-gray-600 mt-1">View and manage all platform orders</p>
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
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Vendor</p>
                    <p className="font-medium">{selectedOrder.vendor?.shopName}</p>
                  </div>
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
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
