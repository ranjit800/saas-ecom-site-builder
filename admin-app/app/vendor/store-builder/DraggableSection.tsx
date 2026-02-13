'use client';

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, X, Plus } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { ShopSection } from '@/types';

interface DraggableSectionProps {
  section: ShopSection;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<ShopSection>) => void;
  onAddBanner?: (sectionId: string) => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export function DraggableSection({ section, onRemove, onUpdate, onAddBanner, isExpanded, onToggleExpand }: DraggableSectionProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`mb-3 transition-colors ${isExpanded ? 'ring-2 ring-purple-100' : ''}`}
    >
    <Card
      className={`border border-gray-200 ${isExpanded ? '' : 'hover:border-purple-200'}`}
    >
      <div className="p-3 flex items-center gap-3">
        {/* Drag Handle */}
        <div {...attributes} {...listeners} className="cursor-grab text-gray-400 hover:text-gray-600">
          <GripVertical className="w-5 h-5" />
        </div>

        {/* Content */}
        <div className="flex-1 cursor-pointer" onClick={onToggleExpand}>
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 capitalize">
                    {section.type.replace('-', ' ')}
                </span>
                <div className="flex items-center gap-2">
                    {section.type === 'banner-swiper' && (
                        <span className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                            {section.banners?.length || 0}/5
                        </span>
                    )}
                    <span className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                        {section.enabled ? 'Visible' : 'Hidden'}
                    </span>
                </div>
            </div>
            {section.title && (
                <p className="text-xs text-gray-500 mt-0.5 truncate">{section.title}</p>
            )}
        </div>

        {/* Actions */}
        <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onRemove(section.id)}
            className="text-gray-400 hover:text-red-500 hover:bg-red-50"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Expanded Editor */}
      {isExpanded && (
        <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-4">
            <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Section Title</label>
                <Input 
                    value={section.title || ''}
                    onChange={(e) => onUpdate(section.id, { title: e.target.value })}
                    placeholder="E.g. Featured Products"
                    className="bg-white"
                />
            </div>

            {/* Banner Swiper Fields */}
            {section.type === 'banner-swiper' && (
                <div className="space-y-4">
                    {section.banners?.map((banner, index) => (
                        <div key={index} className="bg-white p-3 rounded border border-gray-200">
                             <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-medium text-gray-500">Slide {index + 1}</span>
                                <button 
                                    onClick={() => {
                                        const newBanners = [...(section.banners || [])];
                                        newBanners.splice(index, 1);
                                        onUpdate(section.id, { banners: newBanners });
                                    }}
                                    className="text-gray-400 hover:text-red-500"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                             </div>
                             <div className="space-y-2">
                                <Input 
                                    placeholder="Image URL"
                                    value={banner.image}
                                    onChange={(e) => {
                                        const newBanners = [...(section.banners || [])];
                                        newBanners[index] = { ...newBanners[index], image: e.target.value };
                                        onUpdate(section.id, { banners: newBanners });
                                    }}
                                    className="text-xs"
                                />
                                <Input 
                                    placeholder="Link URL (Optional)"
                                    value={banner.link}
                                    onChange={(e) => {
                                        const newBanners = [...(section.banners || [])];
                                        newBanners[index] = { ...newBanners[index], link: e.target.value };
                                        onUpdate(section.id, { banners: newBanners });
                                    }}
                                    className="text-xs"
                                />
                             </div>
                        </div>
                    ))}
                    
                    {(section.banners?.length || 0) < 5 ? (
                        <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => onAddBanner?.(section.id)}
                            className="w-full text-xs"
                        >
                            <Plus className="w-3 h-3 mr-1" /> Add Slide
                        </Button>
                    ) : (
                         <div className="text-center p-2 text-xs text-amber-600 bg-amber-50 rounded border border-amber-200">
                            Maximum 5 banners reached
                        </div>
                    )}
                </div>
            )}
            
            {/* Rich Text Fields */}
            {section.type === 'rich-text' && (
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-medium text-gray-600 mb-1 block">Heading</label>
                        <Input 
                            value={section.content?.heading || ''}
                            onChange={(e) => onUpdate(section.id, { content: { ...section.content, heading: e.target.value } })}
                            placeholder="Our Story"
                            className="bg-white"
                        />
                    </div>
                    <div>
                         <label className="text-xs font-medium text-gray-600 mb-1 block">Text Content</label>
                         <textarea
                            value={section.content?.text || ''}
                            onChange={(e) => onUpdate(section.id, { content: { ...section.content, text: e.target.value } })}
                            placeholder="Write something about your brand..."
                            className="w-full min-h-[100px] p-2 text-sm border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                         />
                    </div>
                </div>
            )}

            {/* Newsletter Fields */}
            {section.type === 'newsletter' && (
                <div>
                     <label className="text-xs font-medium text-gray-600 mb-1 block">Placeholder Text</label>
                     <Input 
                        value={section.content?.text || ''}
                        onChange={(e) => onUpdate(section.id, { content: { ...section.content, text: e.target.value } })}
                        placeholder="Subscribe to our newsletter"
                        className="bg-white"
                     />
                </div>
            )}

            {/* Testimonials Fields */}
            {section.type === 'testimonials' && (
                 <div className="text-xs text-gray-500 italic">
                     Testimonials are currently managed automatically from product reviews.
                     (Manual addition coming soon)
                 </div>
            )}

            {/* Product Grid Fields */}
            {section.type === 'product-grid' && (
                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="text-xs font-medium text-gray-600 mb-1 block">Rows</label>
                         <Input 
                            type="number"
                            value={section.productLayout?.rows || 1}
                            onChange={(e) => onUpdate(section.id, { productLayout: { ...section.productLayout, rows:  parseInt(e.target.value) } as any })}
                            className="bg-white"
                        />
                    </div>
                     <div className="flex-1">
                        <label className="text-xs font-medium text-gray-600 mb-1 block">Columns</label>
                         <Input 
                            type="number"
                            value={section.productLayout?.columns || 4}
                            onChange={(e) => onUpdate(section.id, { productLayout: { ...section.productLayout, columns:  parseInt(e.target.value) } as any })}
                            className="bg-white"
                        />
                    </div>
                </div>
            )}

            {/* Product Swiper Fields */}
             {section.type === 'product-swiper' && (
                <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Items to Show</label>
                     <Input 
                        type="number"
                        value={section.productLayout?.showCount || 6}
                        onChange={(e) => onUpdate(section.id, { productLayout: { ...section.productLayout, showCount:  parseInt(e.target.value) } as any })}
                        className="bg-white"
                    />
                </div>
            )}
            
             <div className="flex items-center gap-2">
                <Checkbox 
                    checked={section.enabled}
                    onChange={(e) => onUpdate(section.id, { enabled: e.target.checked })}
                    id={`enabled-${section.id}`}
                    label="Enable this section"
                />
            </div>
        </div>
      )}
    </Card>
    </div>
  );
}
