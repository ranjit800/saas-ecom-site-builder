
import BannerSwiper from './BannerSwiper';
import ProductSection from './ProductSection';

interface SectionRendererProps {
  section: any;
  shop: any;
}

export default function SectionRenderer({ section, shop }: SectionRendererProps) {
  if (!section.enabled) return null;

  switch (section.type) {
    case 'banner-swiper':
    case 'hero-banner':
      return <BannerSwiper section={section} />;

    case 'product-swiper':
    case 'product-grid':
    case 'featured-products':
    case 'main-products':
      return <ProductSection section={section} shop={shop} />;

    default:
      console.warn(`Unknown section type: ${section.type}`);
      return null;
  }
}
