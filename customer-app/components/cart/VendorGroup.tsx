'use client';

import { Badge } from '../ui/Badge';
import { CartItemComponent } from './CartItem';
import type { MockCartItem } from '@/lib/mockCartData';

interface VendorGroupProps {
  vendorId: string;
  vendorName: string;
  items: MockCartItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemove: (itemId: string) => void;
}

export function VendorGroup({ vendorId, vendorName, items, onUpdateQuantity, onRemove }: VendorGroupProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="secondary" className="text-base px-4 py-1">
          {vendorName}
        </Badge>
        <span className="text-sm text-muted-foreground">
          {items.length} item{items.length !== 1 ? 's' : ''}
        </span>
      </div>
      
      <div className="space-y-4">
        {items.map((item) => (
          <CartItemComponent
            key={item._id}
            item={item}
            onUpdateQuantity={onUpdateQuantity}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  );
}
