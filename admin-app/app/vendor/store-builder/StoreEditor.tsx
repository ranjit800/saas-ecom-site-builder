'use client';

import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { 
  Palette, 
  Layout, 
  Settings, 
  Save, 
  Eye, 
  Globe, 
  Plus,
  Monitor,
  Smartphone,
  Loader2,
  Type
} from 'lucide-react';

import { useStoreBuilder } from '@/context/StoreBuilderContext';
import { DraggableSection } from './DraggableSection';
import { StorePreview } from './StorePreview';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';

export function StoreEditor() {
  const { 
    shop, 
    loading, 
    saving, 
    saveShop, 
    updateDesign, 
    addSection, 
    updateSection, 
    removeSection, 
    reorderSections,
    addBanner
  } = useStoreBuilder();

  const [activeTab, setActiveTab] = useState('sections');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  if (loading) {
    return (
        <div className="h-screen flex items-center justify-center bg-gray-50">
            <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
            <span className="ml-2 text-gray-600">Loading Editor...</span>
        </div>
    );
  }

  if (!shop) return <div className="p-8 text-center">Failed to load shop data.</div>;

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      reorderSections(active.id as string, over?.id as string);
    }
  };

  const sectionsContent = (
    <div className="space-y-6 h-full flex flex-col">
        {/* Fixed Sections */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 shrink-0 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-900">Announcement Bar</h3>
                   <div className="flex items-center gap-2">
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                                type="checkbox" 
                                className="sr-only peer"
                                checked={shop.storeDesign.announcementBar?.enabled || false}
                                onChange={(e) => updateDesign('announcementBar', 'enabled', e.target.checked)}
                            />
                            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
                        </label>
                   </div>
              </div>
              
              {shop.storeDesign.announcementBar?.enabled && (
                  <div className="space-y-3 mt-3 pt-3 border-t border-gray-100">
                      <div>
                          <label className="text-xs font-medium text-gray-500 mb-1 block">Message</label>
                          <Input 
                              value={shop.storeDesign.announcementBar?.text || ''}
                              onChange={(e) => updateDesign('announcementBar', 'text', e.target.value)}
                              placeholder="e.g. Free Shipping over $50"
                              className="text-sm"
                          />
                      </div>
                       <div className="grid grid-cols-2 gap-3">
                           <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">Background</label>
                                <div className="flex gap-2">
                                    <input 
                                        type="color" 
                                        value={shop.storeDesign.announcementBar?.backgroundColor || '#000000'}
                                        onChange={(e) => updateDesign('announcementBar', 'backgroundColor', e.target.value)}
                                        className="w-8 h-8 p-0.5 rounded border cursor-pointer"
                                    />
                                    <Input 
                                        value={shop.storeDesign.announcementBar?.backgroundColor || '#000000'}
                                        onChange={(e) => updateDesign('announcementBar', 'backgroundColor', e.target.value)}
                                        className="text-xs"
                                    />
                                </div>
                           </div>
                           <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">Text Color</label>
                                <div className="flex gap-2">
                                    <input 
                                        type="color" 
                                        value={shop.storeDesign.announcementBar?.textColor || '#ffffff'}
                                        onChange={(e) => updateDesign('announcementBar', 'textColor', e.target.value)}
                                        className="w-8 h-8 p-0.5 rounded border cursor-pointer"
                                    />
                                    <Input 
                                        value={shop.storeDesign.announcementBar?.textColor || '#ffffff'}
                                        onChange={(e) => updateDesign('announcementBar', 'textColor', e.target.value)}
                                        className="text-xs"
                                    />
                                </div>
                           </div>
                       </div>
                  </div>
              )}
        </div>

        {/* Add New Section */}
        <div className="grid grid-cols-2 gap-2 mb-4 shrink-0">
            <Button variant="outline" size="sm" onClick={() => addSection('banner-swiper')} className="text-xs justify-start h-9">
                <Plus className="w-3 h-3 mr-1" /> Hero Swiper
            </Button>
            <Button variant="outline" size="sm" onClick={() => addSection('product-grid')} className="text-xs justify-start h-9">
                <Plus className="w-3 h-3 mr-1" /> Product Grid
            </Button>
            <Button variant="outline" size="sm" onClick={() => addSection('product-swiper')} className="text-xs justify-start h-9">
                <Plus className="w-3 h-3 mr-1" /> Product Row
            </Button>
            <Button variant="outline" size="sm" onClick={() => addSection('rich-text')} className="text-xs justify-start h-9">
                <Type className="w-3 h-3 mr-1" /> Rich Text
            </Button>
            <Button variant="outline" size="sm" onClick={() => addSection('newsletter')} className="text-xs justify-start h-9">
                <Plus className="w-3 h-3 mr-1" /> Newsletter
            </Button>
             <Button variant="outline" size="sm" onClick={() => addSection('testimonials')} className="text-xs justify-start h-9">
                <Plus className="w-3 h-3 mr-1" /> Testimonials
            </Button>
        </div>

        {/* Draggable List */}
        <div className="flex-1 overflow-y-auto pr-2 pb-20">
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
            >
                <SortableContext
                    items={shop.advancedSections.map(s => s.id)}
                    strategy={verticalListSortingStrategy}
                >
                    {shop.advancedSections.length === 0 ? (
                        <div className="text-center py-8 text-gray-400 border-2 border-dashed rounded-lg">
                            No sections added.<br/>Add one from above!
                        </div>
                    ) : (
                        shop.advancedSections.map((section) => (
                            <DraggableSection
                                key={section.id}
                                section={section}
                                onRemove={removeSection}
                                onUpdate={updateSection}
                                onAddBanner={addBanner}
                                isExpanded={expandedSection === section.id}
                                onToggleExpand={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                            />
                        ))
                    )}
                </SortableContext>
            </DndContext>
        </div>
    </div>
  );

  const designContent = (
      <div className="space-y-6">
          <div className="space-y-4 pt-4 border-t">
              <h3 className="text-sm font-semibold text-gray-900">Brand Colors</h3>
              {Object.entries(shop.storeDesign.colors).map(([key, value]) => (
                  <div key={key} className="space-y-1.5">
                      <label className="text-xs font-medium text-gray-500 capitalize">{key}</label>
                      <div className="flex gap-2">
                          <input 
                              type="color" 
                              value={value}
                              onChange={(e) => updateDesign('colors', key, e.target.value)}
                              className="w-10 h-9 p-0.5 rounded border cursor-pointer"
                          />
                          <Input 
                              value={value}
                              onChange={(e) => updateDesign('colors', key, e.target.value)}
                              className="font-mono text-sm uppercase"
                          />
                      </div>
                  </div>
              ))}
          </div>

          <div className="space-y-4 pt-4 border-t">
              <h3 className="text-sm font-semibold text-gray-900">Typography</h3>
               <div className="space-y-3">
                   <div>
                       <label className="text-xs font-medium text-gray-500 mb-1 block">Heading Font</label>
                        <select 
                            className="w-full text-sm border rounded-md p-2 bg-white"
                            value={shop.storeDesign.fonts.heading}
                            onChange={(e) => updateDesign('fonts', 'heading', e.target.value)}
                        >
                            <option value="Inter">Inter</option>
                            <option value="Playfair Display">Playfair Display</option>
                            <option value="Montserrat">Montserrat</option>
                            <option value="Lato">Lato</option>
                        </select>
                   </div>
                   <div>
                       <label className="text-xs font-medium text-gray-500 mb-1 block">Body Font</label>
                        <select 
                            className="w-full text-sm border rounded-md p-2 bg-white"
                            value={shop.storeDesign.fonts.body}
                             onChange={(e) => updateDesign('fonts', 'body', e.target.value)}
                        >
                            <option value="Inter">Inter</option>
                            <option value="Roboto">Roboto</option>
                            <option value="Open Sans">Open Sans</option>
                        </select>
                   </div>
               </div>
          </div>
      </div>
  );

  const tabs = [
      { value: 'sections', label: 'Sections', icon: <Layout className="w-4 h-4" />, content: sectionsContent },
      { value: 'design', label: 'Design', icon: <Palette className="w-4 h-4" />, content: designContent },
      { value: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" />, content: <div className="text-gray-500 text-sm">More settings coming soon...</div> },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col shadow-sm z-20">
        <div className="h-16 flex items-center px-4 border-b border-gray-200">
            <h1 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                <Palette className="w-5 h-5 text-purple-600" />
                Store Editor
            </h1>
        </div>

        {/* Custom Tab Header */}
        <div className="flex border-b border-gray-200">
            {tabs.map(tab => (
                <button
                    key={tab.value}
                    onClick={() => setActiveTab(tab.value)}
                    className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${
                        activeTab === tab.value 
                            ? 'border-purple-600 text-purple-600 bg-purple-50/50' 
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                >
                    {tab.icon}
                    {tab.label}
                </button>
            ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-hidden p-4">
            {tabs.find(t => t.value === activeTab)?.content}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-200 bg-gray-50 space-y-2">
            <Button 
                onClick={saveShop} 
                disabled={saving || loading} 
                className="w-full"
            >
                {saving ? (
                    <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...
                    </>
                ) : (
                    <>
                        <Save className="w-4 h-4 mr-2" /> Save Changes
                    </>
                )}
            </Button>
            <Button variant="outline" className="w-full">
                <Globe className="w-4 h-4 mr-2" /> View Live Store
            </Button>
        </div>
      </div>

      {/* Main Preview */}
      <div className="flex-1 flex flex-col min-w-0 bg-gray-100">
          {/* Toolbar */}
          <div className="h-14 bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm z-10 shrink-0">
               <div className="flex items-center gap-4">
                   <div className="bg-gray-100 p-1 rounded-lg flex items-center gap-1">
                       <button 
                            onClick={() => setPreviewMode('desktop')}
                            className={`p-1.5 rounded ${previewMode === 'desktop' ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                       >
                           <Monitor className="w-4 h-4" />
                       </button>
                       <button 
                            onClick={() => setPreviewMode('mobile')}
                            className={`p-1.5 rounded ${previewMode === 'mobile' ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                       >
                           <Smartphone className="w-4 h-4" />
                       </button>
                   </div>
                   <span className="text-sm text-gray-500 border-l pl-4 hidden md:inline">
                        Last saved: {shop.updatedAt ? new Date(shop.updatedAt).toLocaleTimeString() : 'Never'}
                   </span>
               </div>
               
               <div className="flex items-center gap-2">
                   <Badge variant={shop.isPublished ? 'success' : 'warning'}>
                       {shop.isPublished ? 'Live' : 'Draft'}
                   </Badge>
               </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 overflow-hidden relative flex flex-col">
               <div className="absolute inset-0 overflow-y-auto p-8 flex justify-center">
                    <StorePreview shop={shop} mode={previewMode} />
               </div>
          </div>
      </div>
    </div>
  );
}
