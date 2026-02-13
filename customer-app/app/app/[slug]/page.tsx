
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import ShopHeader from '@/components/shop/ShopHeader';
import SectionRenderer from '@/components/shop/SectionRenderer';
import ShopFooter from '@/components/shop/ShopFooter';

// Define Shop Interface (should be shared later)
interface Shop {
  _id: string;
  vendor: string;
  displayName: string;
  slug: string;
  storeDesign: {
    colors: {
      primary: string;
      secondary: string;
      background: string;
      text: string;
    };
    tagline: string;
  };
  components: any;
  advancedSections: any[];
  logo?: string;
  banner?: string;
}

// Fetch shop data
async function getShop(slug: string): Promise<Shop | null> {
  try {
    const res = await fetch(`http://localhost:5000/api/shop/${slug}`, {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    });
    
    if (!res.ok) return null;
    
    const data = await res.json();
    return data.shop;
  } catch (error) {
    console.error('Error fetching shop:', error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const shop = await getShop(slug);
  
  if (!shop) return { title: 'Shop Not Found' };
  
  return {
    title: `${shop.displayName} | Store`,
    description: shop.storeDesign?.tagline || `Shop at ${shop.displayName}`,
  };
}

export default async function ShopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const shop = await getShop(slug);
  
  if (!shop) return notFound();

  const { colors } = shop.storeDesign;

  // Inline styles for dynamic theming
  const themeStyles = {
    '--primary': colors.primary,
    '--secondary': colors.secondary,
    '--bg-color': colors.background,
    '--text-color': colors.text,
  } as React.CSSProperties;

  return (
    <div style={themeStyles} className="min-h-screen bg-(--bg-color) text-(--text-color) font-sans flex flex-col">
      
      <ShopHeader shop={shop} />

      <main className="container mx-auto px-4 py-8 space-y-12 flex-1">
           {/* Render Dynamic Sections */}
           {shop.advancedSections
               ?.filter((s:any) => s.enabled)
               .sort((a:any,b:any) => a.position - b.position)
               .map((section: any) => (
                   <SectionRenderer key={section.id} section={section} shop={shop} />
               ))
           }
      </main>
      
      <ShopFooter shop={shop} />

    </div>
  );
}
