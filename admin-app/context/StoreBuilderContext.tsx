'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Shop, ShopSection } from '@/types';
import axios from '@/lib/axios';
import toast from 'react-hot-toast';
import { arrayMove } from '@dnd-kit/sortable';

interface StoreBuilderContextType {
  shop: Shop | null;
  loading: boolean;
  saving: boolean;
  fetchShopData: () => Promise<void>;
  saveShop: () => Promise<void>;
  updateDesign: (section: 'colors' | 'fonts' | 'logo' | 'announcementBar', key: string, value: string | boolean) => void;
  // Section Management
  addSection: (type: ShopSection['type']) => void;
  updateSection: (id: string, updates: Partial<ShopSection>) => void;
  removeSection: (id: string) => void;
  reorderSections: (activeId: string, overId: string) => void;
  // Banner Helpers
  addBanner: (sectionId: string) => void;
  updateBanner: (sectionId: string, index: number, key: string, value: string) => void;
  removeBanner: (sectionId: string, index: number) => void;
}

const StoreBuilderContext = createContext<StoreBuilderContextType | undefined>(undefined);

export function StoreBuilderProvider({ children }: { children: React.ReactNode }) {
  const [shop, setShop] = useState<Shop | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchShopData = async () => {
    try {
        setLoading(true);
        const response = await axios.get('/vendor/profile');
        if (response.data.shop) {
            setShop(response.data.shop);
        }
    } catch (error) {
        console.error('Error fetching shop:', error);
        toast.error('Failed to load shop data');
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchShopData();
  }, []);

  const saveShop = async () => {
    if (!shop) return;
    setSaving(true);
    try {
        await axios.put('/vendor/shop', {
            storeDesign: shop.storeDesign,
            components: shop.components,
            advancedSections: shop.advancedSections,
        });
        toast.success('Store saved successfully!');
    } catch (error) {
        console.error('Error saving store:', error);
        toast.error('Failed to save changes');
    } finally {
        setSaving(false);
    }
  };

  const updateDesign = (section: 'colors' | 'fonts' | 'logo' | 'announcementBar', key: string, value: string | boolean) => {
    if (!shop) return;
    setShop(prev => {
        if (!prev) return null;
        if (section === 'logo') {
             return { ...prev, storeDesign: { ...prev.storeDesign, logo: value as string } };
        }
        // Handle nested objects (announcementBar, colors, fonts)
        if (section === 'announcementBar') {
             const currentSection = prev.storeDesign.announcementBar || { enabled: false, text: '', backgroundColor: '#000000', textColor: '#ffffff' };
             return {
                 ...prev,
                 storeDesign: {
                     ...prev.storeDesign,
                     announcementBar: {
                         ...currentSection,
                         [key]: value
                     }
                 }
             };
        }

        // Handle existing required nested objects (colors, fonts)
        if (typeof prev.storeDesign[section] === 'object' && prev.storeDesign[section] !== null) {
            return {
                ...prev,
                storeDesign: {
                    ...prev.storeDesign,
                    [section]: {
                        ...prev.storeDesign[section] as any,
                        [key]: value
                    }
                }
            };
        }
        return prev;
    });
  };

  const addSection = (type: ShopSection['type']) => {
    if (!shop) return;
    const newSection: ShopSection = {
        id: crypto.randomUUID(),
        type,
        title: type === 'product-swiper' ? 'New Arrivals' : type === 'product-grid' ? 'Hot Deals' : 'Section Title',
        position: (shop.advancedSections?.length || 0) + 1,
        enabled: true,
        showSeeAll: true,
        seeAllText: 'View All',
        productLayout: type.includes('grid') 
            ? { type: 'grid', columns: 4, rows: 1, showCount: 4 }
            : { type: 'swiper', columns: 1, rows: 1, showCount: 6 },
        banners: type === 'banner-swiper' ? [{ image: '', link: '' }] : undefined
    };

    setShop(prev => {
        if (!prev) return null;
        return {
            ...prev,
            advancedSections: [...(prev.advancedSections || []), newSection]
        };
    });
    toast.success('Section added');
  };

  const updateSection = (id: string, updates: Partial<ShopSection>) => {
      setShop(prev => {
          if (!prev) return null;
          return {
              ...prev,
              advancedSections: prev.advancedSections.map(s => 
                  s.id === id ? { ...s, ...updates } : s
              )
          };
      });
  };

  const removeSection = (id: string) => {
      setShop(prev => {
          if (!prev) return null;
          return {
              ...prev,
              advancedSections: prev.advancedSections.filter(s => s.id !== id)
          };
      });
  };

  const reorderSections = (activeId: string, overId: string) => {
      setShop((prev) => {
          if (!prev) return null;
          const oldIndex = prev.advancedSections.findIndex((s) => s.id === activeId);
          const newIndex = prev.advancedSections.findIndex((s) => s.id === overId);
          
          const newSections = arrayMove(prev.advancedSections, oldIndex, newIndex).map((section, index) => ({
              ...section,
              position: index + 1
          }));

          return {
              ...prev,
              advancedSections: newSections,
          };
      });
  };

  const addBanner = (sectionId: string) => {
      setShop(prev => {
          if (!prev) return null;
          return {
              ...prev,
              advancedSections: prev.advancedSections.map(s => {
                  if (s.id === sectionId) {
                      if ((s.banners?.length || 0) >= 5) {
                          toast.error('Maximum 5 banners allowed');
                          return s;
                      }
                      return { ...s, banners: [...(s.banners || []), { image: '', link: '' }] };
                  }
                  return s;
              })
          };
      });
  };

  const updateBanner = (sectionId: string, index: number, key: string, value: string) => {
    setShop(prev => {
        if (!prev) return null;
        return {
            ...prev,
            advancedSections: prev.advancedSections.map(s => {
                if (s.id === sectionId) {
                    const newBanners = [...(s.banners || [])];
                    if (newBanners[index]) {
                        newBanners[index] = { ...newBanners[index], [key]: value };
                    }
                    return { ...s, banners: newBanners };
                }
                return s;
            })
        };
    });
  };

  const removeBanner = (sectionId: string, index: number) => {
    setShop(prev => {
        if (!prev) return null;
        return {
            ...prev,
            advancedSections: prev.advancedSections.map(s => {
                if (s.id === sectionId) {
                    const newBanners = [...(s.banners || [])];
                    newBanners.splice(index, 1);
                    return { ...s, banners: newBanners };
                }
                return s;
            })
        };
    });
  };

  return (
    <StoreBuilderContext.Provider value={{
        shop,
        loading,
        saving,
        fetchShopData,
        saveShop,
        updateDesign,
        addSection,
        updateSection,
        removeSection,
        reorderSections,
        addBanner,
        updateBanner,
        removeBanner
    }}>
      {children}
    </StoreBuilderContext.Provider>
  );
}

export const useStoreBuilder = () => {
    const context = useContext(StoreBuilderContext);
    if (!context) {
        throw new Error('useStoreBuilder must be used within a StoreBuilderProvider');
    }
    return context;
};
