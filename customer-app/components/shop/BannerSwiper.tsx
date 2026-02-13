'use client';

// Basic implementation using CSS scroll snap or simple image for now.
// Real production would use Swiper.js or Embla Carousel.

interface BannerSwiperProps {
  section: any;
}

export default function BannerSwiper({ section }: BannerSwiperProps) {
  if (!section.banners || section.banners.length === 0) {
      return (
        <div className="w-full aspect-21/9 flex items-center justify-center text-gray-400 bg-gray-100 border border-gray-300 border-dashed rounded-xl">
            No banners configured
        </div>
      );
  }

  return (
    <div className="w-full aspect-21/9 bg-gray-200 rounded-xl overflow-hidden relative group">
        {/* Simple single image for MVP if swiper logic is complex without library */}
        {/* Or simple CSS scroll snap */}
        <div className="w-full h-full flex overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            {section.banners.map((banner: any, index: number) => (
                <div key={index} className="w-full h-full shrink-0 snap-center relative">
                    <img 
                        src={banner.image || '/placeholder-banner.jpg'} 
                        alt={banner.altText || 'Banner'} 
                        className="w-full h-full object-cover" 
                    />
                    {(banner.title || banner.link) && (
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                            {banner.link && (
                                <a href={banner.link} className="px-6 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-colors">
                                    Shop Now
                                </a>
                            )}
                        </div>
                    )}
                </div>
            ))}
        </div>
    </div>
  );
}
