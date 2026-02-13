'use client';

import { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { X } from 'lucide-react';

interface ProductFiltersProps {
  categories: string[];
  vendors: { _id: string; shopName: string }[];
  selectedCategory: string;
  selectedVendor: string;
  priceRange: [number, number];
  onCategoryChange: (category: string) => void;
  onVendorChange: (vendor: string) => void;
  onPriceRangeChange: (range: [number, number]) => void;
  onClearFilters: () => void;
}

export function ProductFilters({
  categories,
  vendors,
  selectedCategory,
  selectedVendor,
  priceRange,
  onCategoryChange,
  onVendorChange,
  onPriceRangeChange,
  onClearFilters,
}: ProductFiltersProps) {
  const hasActiveFilters = selectedCategory || selectedVendor || priceRange[0] > 0 || priceRange[1] < 1000000;

  return (
    <Card className="p-6 sticky top-20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg">Filters</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            <X className="h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <h4 className="font-medium mb-3">Category</h4>
        <div className="space-y-2">
          <button
            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
              !selectedCategory ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-muted'
            }`}
            onClick={() => onCategoryChange('')}
          >
            All Categories
          </button>
          {categories.map((category) => (
            <button
              key={category}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                selectedCategory === category
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'hover:bg-muted'
              }`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <h4 className="font-medium mb-3">Price Range</h4>
        <div className="space-y-2">
          <button
            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
              priceRange[0] === 0 && priceRange[1] === 1000000
                ? 'bg-primary/10 text-primary font-medium'
                : 'hover:bg-muted'
            }`}
            onClick={() => onPriceRangeChange([0, 1000000])}
          >
            All Prices
          </button>
          <button
            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
              priceRange[0] === 0 && priceRange[1] === 50
                ? 'bg-primary/10 text-primary font-medium'
                : 'hover:bg-muted'
            }`}
            onClick={() => onPriceRangeChange([0, 50])}
          >
            Under $50 / ₹5,000
          </button>
          <button
            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
              priceRange[0] === 50 && priceRange[1] === 200
                ? 'bg-primary/10 text-primary font-medium'
                : 'hover:bg-muted'
            }`}
            onClick={() => onPriceRangeChange([50, 200])}
          >
            $50 - $200 / ₹5K - ₹20K
          </button>
          <button
            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
              priceRange[0] === 200 && priceRange[1] === 1000000
                ? 'bg-primary/10 text-primary font-medium'
                : 'hover:bg-muted'
            }`}
            onClick={() => onPriceRangeChange([200, 1000000])}
          >
            Over $200 / ₹20K
          </button>
        </div>
      </div>

      {/* Vendor Filter */}
      <div>
        <h4 className="font-medium mb-3">Vendor</h4>
        <div className="space-y-2">
          <button
            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
              !selectedVendor ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-muted'
            }`}
            onClick={() => onVendorChange('')}
          >
            All Vendors
          </button>
          {vendors.map((vendor) => (
            <button
              key={vendor._id}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                selectedVendor === vendor._id
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'hover:bg-muted'
              }`}
              onClick={() => onVendorChange(vendor._id)}
            >
              {vendor.shopName}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}
