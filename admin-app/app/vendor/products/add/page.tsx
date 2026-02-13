'use client';

import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash, Save, ImageIcon, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Card } from '@/components/ui/Card';
import { productService } from '@/services/productService';
import { categoryService } from '@/services/categoryService';

// Schema Validation
const productSchema = z.object({
  name: z.string().min(3, 'Product name must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(1, 'Category is required'),
  subcategory: z.string().optional(),
  price: z.coerce.number().min(0, 'Price must be positive'),
  comparePrice: z.coerce.number().min(0).optional(),
  costPrice: z.coerce.number().min(0).optional(),
  stock: z.coerce.number().min(0, 'Stock cannot be negative'),
  sku: z.string().optional(),
  images: z.array(z.object({
    url: z.string().url('Invalid image URL'),
    alt: z.string().optional(),
    isPrimary: z.boolean().default(false)
  })).min(1, 'At least one image is required'),
  variants: z.array(z.object({
    name: z.string().min(1, 'Variant name required'),
    value: z.string().min(1, 'Variant value required'),
    price: z.coerce.number().min(0).default(0),
    stock: z.coerce.number().min(0).default(0)
  })).optional(),
  metaTitle: z.string().max(60).optional(),
  metaDescription: z.string().max(160).optional(),
  freeShipping: z.boolean().default(false),
  status: z.enum(['DRAFT', 'ACTIVE']).default('ACTIVE'),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function AddProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<{ value: string; label: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      status: 'ACTIVE',
      freeShipping: false,
      images: [{ url: '', isPrimary: true }],
      variants: [],
      price: 0,
      stock: 0
    }
  });

  const { fields: imageFields, append: appendImage, remove: removeImage } = useFieldArray({
    control,
    name: 'images'
  });

  const { fields: variantFields, append: appendVariant, remove: removeVariant } = useFieldArray({
    control,
    name: 'variants'
  });

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryService.getCategories();
        const formatted = data.categories.map((c: any) => ({
          value: c._id,
          label: c.name
        }));
        setCategories(formatted);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        toast.error('Could not load categories');
      }
    };
    fetchCategories();
  }, []);

  const onSubmit = async (data: ProductFormValues) => {
    setIsLoading(true);
    try {
      await productService.createProduct(data);
      toast.success('Product created successfully!');
      router.push('/vendor/products');
    } catch (error: any) {
      console.error('Create product error:', error);
      toast.error(error.response?.data?.message || 'Failed to create product');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">Add New Product</h1>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
          <Button onClick={handleSubmit(onSubmit)} disabled={isLoading}>
            {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Save Product
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
            
            <Input
              label="Product Name"
              placeholder="e.g. Wireless Noise Cancelling Headphones"
              error={errors.name?.message}
              {...register('name')}
            />

            <Textarea
              label="Description"
              placeholder="Describe your product..."
              rows={5}
              error={errors.description?.message}
              {...register('description')}
            />
          </Card>

          {/* Images */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Product Images</h2>
              <Button type="button" variant="outline" size="sm" onClick={() => appendImage({ url: '', isPrimary: false })}>
                <Plus className="w-4 h-4 mr-2" /> Add Image URL
              </Button>
            </div>
            
            <div className="space-y-3">
              {imageFields.map((field, index) => (
                <div key={field.id} className="flex gap-3 items-start">
                  <div className="flex-1">
                    <Input
                      placeholder="https://example.com/image.jpg"
                      error={errors.images?.[index]?.url?.message}
                      {...register(`images.${index}.url`)}
                    />
                  </div>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm" 
                    className="text-red-500"
                    onClick={() => removeImage(index)}
                    disabled={imageFields.length === 1}
                  >
                    <Trash className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <ImageIcon className="w-3 h-3" />
                Valid image URLs required. Cloudinary upload integration coming soon.
              </p>
            </div>
          </Card>

          {/* Pricing */}
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold mb-4">Pricing</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Price"
                type="number"
                placeholder="0.00"
                error={errors.price?.message}
                {...register('price')}
              />
              <Input
                label="Compare at Price (Original)"
                type="number"
                placeholder="0.00"
                error={errors.comparePrice?.message}
                {...register('comparePrice')}
              />
              <Input
                label="Cost Price (For your reference)"
                type="number"
                placeholder="0.00"
                error={errors.costPrice?.message}
                {...register('costPrice')}
              />
            </div>
          </Card>

          {/* Inventory */}
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold mb-4">Inventory</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Stock Quantity"
                type="number"
                placeholder="0"
                error={errors.stock?.message}
                {...register('stock')}
              />
              <Input
                label="SKU (Stock Keeping Unit)"
                placeholder="e.g. HEAD-001"
                error={errors.sku?.message}
                {...register('sku')}
              />
            </div>
          </Card>

          {/* Variants */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Variants</h2>
              <Button type="button" variant="outline" size="sm" onClick={() => appendVariant({ name: '', value: '', price: 0, stock: 0 })}>
                <Plus className="w-4 h-4 mr-2" /> Add Variant
              </Button>
            </div>

            {variantFields.length === 0 ? (
              <div className="text-center p-6 border-2 border-dashed rounded-lg bg-gray-50">
                <p className="text-sm text-gray-500">This product has no variants (Size, Color, etc.)</p>
              </div>
            ) : (
              <div className="space-y-4">
                {variantFields.map((field, index) => (
                  <div key={field.id} className="p-4 border rounded-lg bg-gray-50 relative">
                     <button
                        type="button"
                        onClick={() => removeVariant(index)}
                        className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <Input
                        label="Option Name"
                        placeholder="e.g. Size"
                        error={errors.variants?.[index]?.name?.message}
                        {...register(`variants.${index}.name`)}
                      />
                      <Input
                        label="Option Value"
                        placeholder="e.g. Large"
                        error={errors.variants?.[index]?.value?.message}
                        {...register(`variants.${index}.value`)}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Extra Price"
                        type="number"
                        placeholder="0.00"
                        error={errors.variants?.[index]?.price?.message}
                        {...register(`variants.${index}.price`)}
                      />
                      <Input
                        label="Variant Stock"
                        type="number"
                        placeholder="0"
                        error={errors.variants?.[index]?.stock?.message}
                        {...register(`variants.${index}.stock`)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Right Column - Organization */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold mb-4">Organization</h2>
            
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select
                  label="Status"
                  options={[
                    { value: 'ACTIVE', label: 'Active' },
                    { value: 'DRAFT', label: 'Draft' }
                  ]}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />

            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <Select
                  label="Category"
                  placeholder="Select Category"
                  options={categories}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.category?.message}
                />
              )}
            />
          </Card>

           <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold mb-4">SEO (Optional)</h2>
             <Input
                label="Meta Title"
                placeholder="SEO Title"
                {...register('metaTitle')}
              />
              <Textarea
                label="Meta Description"
                placeholder="SEO Description"
                rows={3}
                {...register('metaDescription')}
              />
           </Card>
        </div>
      </div>
    </div>
  );
}
