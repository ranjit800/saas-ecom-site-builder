'use client';

import React from 'react';
import { Shop } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Home, Grid, Search, Heart, User, ShoppingBag, Menu, MessageCircle } from 'lucide-react';

interface StorePreviewProps {
  shop: Shop | null;
  mode: 'desktop' | 'mobile';
}

export function StorePreview({ shop, mode }: StorePreviewProps) {
  if (!shop) {
    return (
        <div className="flex h-full items-center justify-center text-gray-400">
            Store data loading...
        </div>
    );
  }

  const { storeDesign } = shop;
  const maxWidth = mode === 'mobile' ? 'max-w-[375px]' : 'max-w-full';

  // Use optional chaining for safety
  const announcement = storeDesign.announcementBar;

  return (
    <div className={`w-full h-full bg-white shadow-xl overflow-hidden flex flex-col transition-all duration-300 mx-auto relative ${maxWidth} ${mode === 'mobile' ? 'border-x-8 border-y-40 border-gray-800 rounded-[30px]' : ''}`}>
      
      {/* Announcement Bar */}
      {announcement?.enabled && (
          <div 
            className="w-full py-2 px-4 text-center text-xs md:text-sm font-medium shrink-0 relative z-30"
            style={{ 
                backgroundColor: announcement.backgroundColor, 
                color: announcement.textColor 
            }}
          >
              {announcement.text}
          </div>
      )}

      {/* Header */}
      <header 
        style={{ backgroundColor: storeDesign.colors.primary }} 
        className="h-16 px-4 md:px-6 flex items-center justify-between shadow-sm shrink-0 relative z-20"
      >
        <div className="flex items-center gap-3">
            {mode === 'mobile' && (
                <Menu className="w-6 h-6 text-white" />
            )}
            
            <div className="flex items-center gap-2">
                {storeDesign.logo ? (
                    <img 
                        src={storeDesign.logo} 
                        alt={shop.displayName} 
                        className="h-8 w-8 rounded object-cover border border-white/20"
                    />
                ) : (
                    <div className="h-8 w-8 rounded bg-white/20 flex items-center justify-center text-white font-bold">
                        {(shop.displayName || shop.slug).charAt(0).toUpperCase()}
                    </div>
                )}
                <span className="font-bold text-lg md:text-xl text-white truncate max-w-[150px] md:max-w-none">
                    {shop.displayName || shop.slug}
                </span>
            </div>
        </div>

        {/* Desktop Nav */}
        {mode === 'desktop' ? (
            <div className="flex gap-4 text-white/80 text-sm items-center">
                <span className="cursor-pointer hover:text-white">Home</span>
                <span className="cursor-pointer hover:text-white">Shop</span>
                <span className="flex items-center gap-1 cursor-pointer hover:text-white">
                    <ShoppingBag className="w-4 h-4" />
                    Cart (0)
                </span>
            </div>
        ) : (
             <div className="flex gap-3 text-white">
                <Search className="w-5 h-5" />
                <ShoppingBag className="w-5 h-5" />
            </div>
        )}
      </header>

      {/* Main Content Area */}
      <div 
        className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
        style={{ 
            backgroundColor: storeDesign.colors.background,
            color: storeDesign.colors.text,
            fontFamily: storeDesign.fonts.body
        }}
      >
        {/* Sections */}
        {shop.advancedSections
            .filter(section => section.enabled)
            .sort((a, b) => a.position - b.position)
            .map((section) => (
            <div key={section.id} className="mb-8">
                {/* Hero Banner Swiper */}
                {section.type === 'banner-swiper' && (
                    <HeroBanner section={section} />
                )}

                {/* Rich Text Section */}
                {section.type === 'rich-text' && (
                    <div className="container mx-auto px-6 py-12 text-center max-w-2xl">
                        {section.content?.heading && (
                            <h2 
                                className="text-3xl font-bold mb-4"
                                style={{ fontFamily: storeDesign.fonts.heading }}
                            >
                                {section.content.heading}
                            </h2>
                        )}
                        {section.content?.text && (
                            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                                {section.content.text}
                            </p>
                        )}
                    </div>
                )}

                {/* Newsletter Section */}
                {section.type === 'newsletter' && (
                    <div className="py-16 px-6 bg-gray-50">
                        <div className="container mx-auto max-w-xl text-center">
                            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: storeDesign.fonts.heading }}>
                                {section.title || 'Join Our Newsletter'}
                            </h2>
                            <p className="text-gray-600 mb-6">{section.content?.text || 'Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.'}</p>
                            <div className={`flex gap-2 max-w-md mx-auto ${mode === 'mobile' ? 'flex-col' : ''}`}>
                                <input 
                                    type="email" 
                                    placeholder="Enter your email" 
                                    className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-900 w-full" 
                                />
                                <button 
                                    className={`px-6 py-2 text-white font-medium rounded transition-colors ${mode === 'mobile' ? 'w-full' : ''}`}
                                    style={{ backgroundColor: storeDesign.colors.primary }}
                                >
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Testimonials Section */}
                {section.type === 'testimonials' && (
                    <div className="py-12 px-6 bg-white">
                        <div className="container mx-auto">
                             <h2 className="text-2xl font-bold mb-8 text-center" style={{ fontFamily: storeDesign.fonts.heading }}>
                                {section.title || 'What Our Customers Say'}
                            </h2>
                            <div className={
                                mode === 'mobile'
                                    ? "flex overflow-x-auto snap-x gap-4 pb-4 -mx-6 px-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
                                    : "grid grid-cols-1 md:grid-cols-3 gap-6"
                            }>
                                {[1, 2, 3].map((i) => (
                                    <div 
                                        key={i} 
                                        className={`bg-gray-50 p-6 rounded-lg text-center ${mode === 'mobile' ? 'min-w-[280px] snap-center' : ''}`}
                                    >
                                        <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-4" />
                                        <p className="text-gray-600 text-sm mb-4">"Great products and amazing service. Highly recommended!"</p>
                                        <p className="font-bold text-sm">Customer Name</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Product Grids / Swipers */}
                {(section.type === 'product-grid' || section.type === 'product-swiper') && (
                    <ProductSection section={section} storeDesign={storeDesign} mode={mode} />
                )}
            </div>
        ))}
        
        {/* Footer Mock (Desktop Only) */}
        {mode === 'desktop' && (
            <footer className="bg-gray-900 text-white py-12 px-6 mt-12 shrink-0">
                <div className="container mx-auto flex flex-col md:flex-row justify-center items-start gap-12 text-center pt-8">
                    {/* Quick Links 1 */}
                    <div>
                        <h4 className="font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Shop</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">All Products</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Featured</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">On Sale</a></li>
                        </ul>
                    </div>

                    {/* Quick Links 2 */}
                    <div>
                        <h4 className="font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Support</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Tracking</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Newsletter</h4>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                        <div className="flex flex-col gap-2 max-w-sm mx-auto">
                            <input className="bg-gray-800 rounded px-4 py-3 text-sm w-full focus:outline-none focus:ring-1 focus:ring-purple-500" placeholder="Enter your email address" />
                            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors w-full">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
                
                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>&copy; {new Date().getFullYear()} {shop.displayName}. Powered by EcomBuilder.</p>
                    <div className="flex gap-4">
                         <span className="cursor-pointer hover:text-white">Privacy Policy</span>
                         <span className="cursor-pointer hover:text-white">Terms of Service</span>
                    </div>
                </div>
            </footer>
        )}

      </div>

      {/* Mobile Bottom Navigation */}
      {mode === 'mobile' && (
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 h-16 flex items-center justify-around z-50">
              <div className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-gray-900 cursor-pointer">
                  <Home className="w-5 h-5" />
                  <span className="text-[10px] font-medium">Home</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-gray-900 cursor-pointer">
                  <Grid className="w-5 h-5" />
                  <span className="text-[10px] font-medium">Category</span>
              </div>
               <div className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-gray-900 cursor-pointer">
                  <Search className="w-5 h-5" />
                  <span className="text-[10px] font-medium">Search</span>
              </div>
               <div className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-gray-900 cursor-pointer">
                  <Heart className="w-5 h-5" />
                  <span className="text-[10px] font-medium">Wishlist</span>
              </div>
          </div>
      )}
      
      {/* Floating WhatsApp/Support Button */}
      <div className={`absolute bottom-20 right-4 z-40 ${mode === 'mobile' ? 'bottom-20' : 'bottom-8 right-8'}`}>
        <button className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center">
             <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}

function ProductSection({ section, storeDesign, mode }: { section: any, storeDesign: any, mode: 'desktop' | 'mobile' }) {
    const isSwiper = section.productLayout?.type === 'swiper';
    const scrollRef = React.useRef<HTMLDivElement>(null);
    
    // Calculate layout
    const rows = section.productLayout?.rows || 1;
    const columns = section.productLayout?.columns || 4;
    const itemCount = isSwiper ? (section.productLayout?.showCount || 6) : (rows * columns);

    // Determine grid columns based on preview mode
    // Mobile: Default to 2, or 1 if user wants. For now hardcode 2 for mobile grid, or we could add a setting.
    // But since user complained "two col not customizable", maybe they want 1? 
    // Let's stick to a safe responsive defaults: Mobile = 2, Desktop = configured columns.
    // If desktop columns is 1, mobile should also be 1.
    const effectiveColumns = mode === 'mobile' ? Math.min(2, columns) : columns;

    React.useEffect(() => {
        if (!isSwiper || !scrollRef.current) return;
        
        const interval = setInterval(() => {
            if (scrollRef.current) {
                const { scrollTop, scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
                if (scrollLeft + clientWidth >= scrollWidth) {
                    scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
                }
            }
        }, 3000);

        return () => clearInterval(interval);
    }, [isSwiper]);

    return (
        <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between mb-6">
                <h2 
                    className="text-2xl font-bold"
                    style={{ fontFamily: storeDesign.fonts.heading }}
                >
                    {section.title}
                </h2>
                {section.showSeeAll && (
                    <a href="#" className="text-sm font-medium hover:underline" style={{ color: storeDesign.colors.primary }}>
                        {section.seeAllText} →
                    </a>
                )}
            </div>

            <div 
                ref={scrollRef}
                className={isSwiper 
                    ? "flex gap-6 overflow-x-auto pb-4 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']" 
                    : "grid gap-6"
                }
                style={!isSwiper ? {
                    gridTemplateColumns: `repeat(${effectiveColumns}, minmax(0, 1fr))`
                } : undefined}
            >
                {Array.from({ length: itemCount }).map((_, i) => (
                    <div 
                        key={i} 
                        className={`group ${isSwiper ? 'min-w-[250px] snap-start' : ''}`}
                    >
                        <div className="aspect-[3/4] bg-gray-100 rounded-lg mb-3 relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center text-gray-300 bg-gray-50">
                                Product Img
                            </div>
                            {section.type === 'product-swiper' && i === itemCount - 1 && (
                                <div className="absolute inset-0 bg-white/60 flex items-center justify-center backdrop-blur-sm">
                                    <span className="font-semibold text-gray-900">See All</span>
                                </div>
                            )}
                        </div>
                        <h3 className="font-medium text-sm mb-1">Product Name {i + 1}</h3>
                        <p className="font-bold text-sm">$99.00</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

function HeroBanner({ section }: { section: any }) {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const banners = section.banners || [];

    React.useEffect(() => {
        if (banners.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % banners.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [banners.length]);

    if (!banners.length || !banners[0].image) {
        return (
            <div className="h-64 sm:h-96 w-full flex items-center justify-center text-gray-400 bg-gray-100">
                Hero Banner Area
            </div>
        );
    }

    return (
        <div className="h-64 sm:h-96 w-full bg-gray-200 relative group overflow-hidden">
            {banners.map((banner: any, index: number) => (
                <div 
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                        index === currentIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                    {banner.image ? (
                        <img 
                            src={banner.image} 
                            alt="Banner" 
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                            <span className="text-sm">Slide {index + 1} (No Image)</span>
                        </div>
                    )}
                </div>
            ))}
            
            {/* Dots */}
            {banners.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                    {banners.map((_: any, index: number) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-2 h-2 rounded-full shadow transition-all ${
                                index === currentIndex ? 'bg-white w-4' : 'bg-white/50'
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
