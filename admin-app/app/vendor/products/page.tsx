'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Switch } from '@/components/ui/Switch';
import { Modal, ModalFooter } from '@/components/ui/Modal';
import { productService } from '@/services/productService';
import { categoryService } from '@/services/categoryService';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

import { useRouter } from 'next/navigation';

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    discountPrice: '',
    currency: 'INR',
    category: '',
    stock: '',
    isActive: true,
  });

  const breadcrumbs = [
    { label: 'VENDOR' },
    { label: 'Products' },
  ];

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getProducts();
      setProducts(data.products || []);
    } catch (error: any) {
      toast.error(error || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await categoryService.getCategories();
      setCategories(data.categories || []);
    } catch (error: any) {
      console.error('Failed to fetch categories:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const handleCreate = () => {
    setSelectedProduct(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      discountPrice: '',
      currency: 'INR',
      category: '',
      stock: '',
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const handleEdit = (product: any) => {
    setSelectedProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      discountPrice: product.discountPrice?.toString() || '',
      currency: product.currency,
      category: product.category?._id || '',
      stock: product.stock.toString(),
      isActive: product.isActive,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (product: any) => {
    setSelectedProduct(product);
    setIsDeleteModalOpen(true);
  };

  const handleSubmit = async () => {
    // Validate required fields
    if (!formData.name || formData.name.trim() === '') {
      toast.error('Product name is required');
      return;
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      toast.error('Valid price is required');
      return;
    }
    if (!formData.category) {
      toast.error('Please select a category');
      return;
    }
    if (!formData.stock || parseInt(formData.stock) < 0) {
      toast.error('Valid stock quantity is required');
      return;
    }

    try {
      const productData: any = {
        name: formData.name,
        description: formData.description,
        price: parseInt(formData.price),
        category: formData.category,
        stock: parseInt(formData.stock),
      };

      if (formData.discountPrice) {
        productData.comparePrice = parseInt(formData.discountPrice);
      }

      if (selectedProduct) {
        await productService.updateProduct(selectedProduct._id, productData);
        toast.success('Product updated successfully');
      } else {
        await productService.createProduct(productData);
        toast.success('Product created successfully');
      }
      setIsModalOpen(false);
      fetchProducts();
    } catch (error: any) {
      toast.error(error || 'Failed to save product');
    }
  };

  const confirmDelete = async () => {
    if (!selectedProduct) return;

    try {
      await productService.deleteProduct(selectedProduct._id);
      toast.success('Product deleted successfully');
      setIsDeleteModalOpen(false);
      fetchProducts();
    } catch (error: any) {
      toast.error(error || 'Failed to delete product');
    }
  };

  const toggleProductStatus = async (id: string, currentStatus: boolean) => {
    try {
      await productService.toggleProductStatus(id, !currentStatus);
      toast.success(`Product ${!currentStatus ? 'activated' : 'deactivated'}`);
      fetchProducts();
    } catch (error: any) {
      toast.error(error || 'Failed to update product status');
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Product',
      render: (product: any) => (
        <div>
          <p className="font-semibold text-gray-900">{product.name}</p>
          <p className="text-sm text-gray-500">{product.category?.name}</p>
        </div>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (product: any) => (
        <div>
          <p className="font-semibold text-gray-900">
            {product.currency === 'INR' ? '₹' : '$'}{product.price}
          </p>
          {product.discountPrice && (
            <p className="text-sm text-gray-500 line-through">
              {product.currency === 'INR' ? '₹' : '$'}{product.discountPrice}
            </p>
          )}
        </div>
      ),
    },
    {
      key: 'stock',
      header: 'Stock',
      render: (product: any) => (
        <Badge variant={product.stock > 10 ? 'success' : product.stock > 0 ? 'warning' : 'error'}>
          {product.stock} units
        </Badge>
      ),
    },
    {
      key: 'isActive',
      header: 'Status',
      render: (product: any) => (
        <div className="flex items-center gap-2">
          {product.isActive ? (
            <Eye className="w-4 h-4 text-green-600" />
          ) : (
            <EyeOff className="w-4 h-4 text-gray-400" />
          )}
          <span className={product.isActive ? 'text-green-600' : 'text-gray-500'}>
            {product.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (product: any) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={product.isActive ? 'warning' : 'success'}
            onClick={() => toggleProductStatus(product._id, product.isActive)}
          >
            {product.isActive ? 'Deactivate' : 'Activate'}
          </Button>
          <Button
            size="sm"
            variant="outline"
            leftIcon={<Edit className="w-4 h-4" />}
            onClick={() => handleEdit(product)}
          >  
            Edit
          </Button>
          <Button
            size="sm"
            variant="error"
            leftIcon={<Trash2 className="w-4 h-4" />}
            onClick={() => handleDelete(product)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  const categoryOptions = categories.map((cat: any) => ({
    value: cat._id,
    label: cat.name,
  }));

  const currencyOptions = [
    { value: 'INR', label: 'INR (₹)' },
    { value: 'USD', label: 'USD ($)' },
  ];

  return (
    <ProtectedRoute allowedRoles={['VENDOR']}>
      <DashboardLayout breadcrumbs={breadcrumbs}>
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Product Management</h1>
              <p className="text-gray-600 mt-1">Manage your store products</p>
            </div>
            <Button
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => router.push('/vendor/products/add')}
            >
              Add Product
            </Button>
          </div>

          {/* Products Table */}
          <Card>
            <CardHeader>
              <CardTitle>Products ({products.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {loading ? (
                <div className="p-12 text-center text-gray-500">Loading products...</div>
              ) : (
                <Table
                  data={products}
                  columns={columns}
                  emptyMessage="No products found. Create your first product!"
                />
              )}
            </CardContent>
          </Card>

          {/* Create/Edit Modal */}
          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title={selectedProduct ? 'Edit Product' : 'Create Product'}
            size="lg"
          >
            <div className="space-y-4">
              <Input
                label="Product Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter product name"
              />
              
              <Textarea
                label="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter product description"
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="Enter price"
                />
                <Input
                  label="Discount Price (Optional)"
                  type="number"
                  value={formData.discountPrice}
                  onChange={(e) => setFormData({ ...formData, discountPrice: e.target.value })}
                  placeholder="Enter discount price"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Select
                  label="Currency"
                  options={currencyOptions}
                  value={formData.currency}
                  onChange={(value) => setFormData({ ...formData, currency: value })}
                />
                <Select
                  label="Category"
                  options={categoryOptions}
                  value={formData.category}
                  onChange={(value) => setFormData({ ...formData, category: value })}
                  placeholder="Select category"
                />
              </div>

              <Input
                label="Stock"
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                placeholder="Enter stock quantity"
              />

              <Switch
                checked={formData.isActive}
                onChange={(checked) => setFormData({ ...formData, isActive: checked })}
                label="Active"
                description="Product will be visible to customers"
              />
            </div>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                {selectedProduct ? 'Update' : 'Create'}
              </Button>
            </ModalFooter>
          </Modal>

          {/* Delete Confirmation Modal */}
          <Modal
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            title="Delete Product"
          >
            <p className="text-gray-700">
              Are you sure you want to delete <strong>{selectedProduct?.name}</strong>?
              This action cannot be undone.
            </p>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsDeleteModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="error" onClick={confirmDelete}>
                Delete
              </Button>
            </ModalFooter>
          </Modal>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
