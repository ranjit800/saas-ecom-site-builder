
import Link from 'next/link';

// Helper to fetch products based on filter section config
async function getProducts(filter: any) {
  try {
    // Construct query string based on filter
    const query = new URLSearchParams();
    if (filter.category) query.append('category', filter.category);
    if (filter.onSale) query.append('onSale', 'true');
    if (filter.featured) query.append('featured', 'true');
    if (filter.newArrivals) query.append('sort', '-createdAt');
    
    // Default limit if not specified
    const limit = filter.limit || 8;
    query.append('limit', limit.toString());

    // Call API (using absolute URL for server-side fetch)
    const res = await fetch(`http://localhost:5000/api/products?${query.toString()}`, {
      next: { revalidate: 60 }
    });
    
    if (!res.ok) return [];
    
    const data = await res.json();
    return data.products || [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

interface ProductSectionProps {
  section: any;
  shop: any; // pass shop for theming access if needed
}

export default async function ProductSection({ section, shop }: ProductSectionProps) {
  const products = await getProducts({ 
      ...section.productFilter, 
      limit: section.productLayout?.showCount 
  });

  if (!products || products.length === 0) return null;

  const isGrid = section.productLayout?.type === 'grid';
  const columns = section.productLayout?.columns || 4;

  // Inline styles for grid columns
  const gridStyle = isGrid ? {
      gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`
  } : {};

  return (
    <section className="space-y-4 py-4">
        <div className="flex items-center justify-between container mx-auto px-4">
            <h2 className="text-2xl font-bold" style={{color: 'var(--text-color)'}}>{section.title}</h2>
            {section.showSeeAll && (
                <Link href={section.seeAllLink || '#'} className="text-(--primary) text-sm font-medium hover:underline">
                    {section.seeAllText}
                </Link>
            )}
        </div>
        
        <div className="container mx-auto px-4">
            {isGrid ? (
                <div className="grid gap-4" style={gridStyle}>
                    {products.map((product: any) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                    {products.map((product: any) => (
                        <div key={product._id} className="min-w-[200px] snap-start">
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    </section>
  );
}

function ProductCard({ product }: { product: any }) {
    return (
        <Link href={`/product/${product.slug}`} className="block h-full bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
            <div className="aspect-3/4 bg-gray-100 relative overflow-hidden">
                {product.images?.[0] ? (
                    <img 
                        src={product.images[0].url} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                )}
                {product.onSale && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                        SALE
                    </span>
                )}
            </div>
            <div className="p-3 space-y-1">
                <h3 className="font-medium text-sm line-clamp-2 text-gray-800 group-hover:text-(--primary) transition-colors">
                    {product.name}
                </h3>
                <div className="flex items-center gap-2">
                    <span className="font-bold text-(--primary)">${product.price}</span>
                    {product.comparePrice && (
                        <span className="text-gray-400 text-xs line-through">${product.comparePrice}</span>
                    )}
                </div>
            </div>
        </Link>
    );
}
