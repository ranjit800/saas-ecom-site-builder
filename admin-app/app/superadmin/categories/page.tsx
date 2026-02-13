'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Modal, ModalFooter } from '@/components/ui/Modal';
import { categoryService } from '@/services/categoryService';
import { Plus, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [formData, setFormData] = useState({ name: '', description: '' });

  const breadcrumbs = [
    { label: 'SUPERADMIN' },
    { label: 'Categories' },
  ];

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await categoryService.getCategories();
      setCategories(data.categories || []);
    } catch (error: any) {
      toast.error(error || 'Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = () => {
    setSelectedCategory(null);
    setFormData({ name: '', description: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (category: any) => {
    setSelectedCategory(category);
    setFormData({ name: category.name, description: category.description || '' });
    setIsModalOpen(true);
  };

  const handleDelete = (category: any) => {
    setSelectedCategory(category);
    setIsDeleteModalOpen(true);
  };

  const handleSubmit = async () => {
    // Validate name field
    if (!formData.name || formData.name.trim() === '') {
      toast.error('Category name is required');
      return;
    }

    try {
      if (selectedCategory) {
        await categoryService.updateCategory(selectedCategory._id, formData);
        toast.success('Category updated successfully');
      } else {
        await categoryService.createCategory(formData);
        toast.success('Category created successfully');
      }
      setIsModalOpen(false);
      fetchCategories();
    } catch (error: any) {
      toast.error(error || 'Failed to save category');
    }
  };

  const confirmDelete = async () => {
    if (!selectedCategory) return;

    try {
      await categoryService.deleteCategory(selectedCategory._id);
      toast.success('Category deleted successfully');
      setIsDeleteModalOpen(false);
      fetchCategories();
    } catch (error: any) {
      toast.error(error || 'Failed to delete category');
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Category Name',
      render: (category: any) => (
        <p className="font-semibold text-gray-900">{category.name}</p>
      ),
    },
    {
      key: 'description',
      header: 'Description',
      render: (category: any) => (
        <p className="text-gray-600">{category.description || 'No description'}</p>
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (category: any) => (
        <p className="text-gray-600">
          {new Date(category.createdAt).toLocaleDateString()}
        </p>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (category: any) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            leftIcon={<Edit className="w-4 h-4" />}
            onClick={() => handleEdit(category)}
          >
            Edit
          </Button>
          <Button
            size="sm"
            variant="error"
            leftIcon={<Trash2 className="w-4 h-4" />}
            onClick={() => handleDelete(category)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <ProtectedRoute allowedRoles={['SUPERADMIN']}>
      <DashboardLayout breadcrumbs={breadcrumbs}>
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Category Management</h1>
              <p className="text-gray-600 mt-1">Manage product categories</p>
            </div>
            <Button
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={handleCreate}
            >
              Add Category
            </Button>
          </div>

          {/* Categories Table */}
          <Card>
            <CardHeader>
              <CardTitle>Categories ({categories.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {loading ? (
                <div className="p-12 text-center text-gray-500">Loading categories...</div>
              ) : (
                <Table
                  data={categories}
                  columns={columns}
                  emptyMessage="No categories found. Create your first category!"
                />
              )}
            </CardContent>
          </Card>

          {/* Create/Edit Modal */}
          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title={selectedCategory ? 'Edit Category' : 'Create Category'}
          >
            <div className="space-y-4">
              <Input
                label="Category Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Electronics, Clothing, Books"
              />
              <Textarea
                label="Description (Optional)"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter category description"
              />
            </div>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                {selectedCategory ? 'Update' : 'Create'}
              </Button>
            </ModalFooter>
          </Modal>

          {/* Delete Confirmation Modal */}
          <Modal
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            title="Delete Category"
          >
            <p className="text-gray-700">
              Are you sure you want to delete <strong>{selectedCategory?.name}</strong>?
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
