'use client';

import { useState, useMemo } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductFilters } from '@/components/products/ProductFilters';
import { ProductSort } from '@/components/products/ProductSort';
import { mockProducts, type MockProduct } from '@/lib/mockData';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedVendor, setSelectedVendor] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);
  const [sortBy, setSortBy] = useState('newest');

  // Extract unique categories and vendors
  const categories = useMemo(() => {
    return Array.from(new Set(mockProducts.map((p) => p.category)));
  }, []);

  const vendors = useMemo(() => {
    const uniqueVendors = new Map();
    mockProducts.forEach((p) => {
      if (!uniqueVendors.has(p.vendor._id)) {
        uniqueVendors.set(p.vendor._id, p.vendor);
      }
    });
    return Array.from(uniqueVendors.values());
  }, []);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...mockProducts];

    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Apply vendor filter
    if (selectedVendor) {
      filtered = filtered.filter((p) => p.vendor._id === selectedVendor);
    }

    // Apply price range filter (convert USD to INR for comparison: $1 ≈ ₹83)
    filtered = filtered.filter((p) => {
      const priceInUSD = p.currency === 'USD' ? p.price : p.price / 83;
      const priceInINR = p.currency === 'INR' ? p.price : p.price * 83;
      
      // Check both USD and INR ranges
      return (
        (priceInUSD >= priceRange[0] && priceInUSD <= priceRange[1]) ||
        (priceInINR >= priceRange[0] * 83 && priceInINR <= priceRange[1] * 83)
      );
    });

    // Apply sorting
    filtered.sort((a, b) => {
      const priceA = a.discountedPrice || a.price;
      const priceB = b.discountedPrice || b.price;

      switch (sortBy) {
        case 'price-low':
          return priceA - priceB;
        case 'price-high':
          return priceB - priceA;
        case 'rating':
          return b.rating - a.rating;
        case 'popular':
          return b.numRatings - a.numRatings;
        case 'newest':
        default:
          return 0; // Keep original order for newest
      }
    });

    return filtered;
  }, [selectedCategory, selectedVendor, priceRange, sortBy]);

  const handleClearFilters = () => {
    setSelectedCategory('');
    setSelectedVendor('');
    setPriceRange([0, 1000000]);
  };

  return (
    <MainLayout>
      <div className="container-custom py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold mb-2">All Products</h1>
          <p className="text-muted-foreground">
            Discover amazing products from top vendors
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <ProductFilters
              categories={categories}
              vendors={vendors}
              selectedCategory={selectedCategory}
              selectedVendor={selectedVendor}
              priceRange={priceRange}
              onCategoryChange={setSelectedCategory}
              onVendorChange={setSelectedVendor}
              onPriceRangeChange={setPriceRange}
              onClearFilters={handleClearFilters}
            />
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Sort and Count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                Showing {filteredAndSortedProducts.length} product
                {filteredAndSortedProducts.length !== 1 ? 's' : ''}
              </p>
              <ProductSort sortBy={sortBy} onSortChange={setSortBy} />
            </div>

            {/* Products Grid */}
            {filteredAndSortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg mb-4">
                  No products found matching your filters
                </p>
                <button
                  onClick={handleClearFilters}
                  className="text-primary hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
