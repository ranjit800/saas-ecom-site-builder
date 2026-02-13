import { Search, ShoppingCart, Menu } from 'lucide-react';

interface ShopHeaderProps {
  shop: any;
}

export default function ShopHeader({ shop }: ShopHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            {/* Logo / Name */}
            <div className="flex items-center gap-2">
                {shop.storeDesign?.logo ? (
                     <img src={shop.storeDesign.logo} alt={shop.displayName} className="h-8 w-auto" />
                ) : (
                    <div className="w-8 h-8 rounded bg-(--primary) flex items-center justify-center text-white font-bold">
                        {(shop.displayName || 'Shop')[0]}
                    </div>
                )}
                <h1 className="font-bold text-xl">{shop.displayName || 'Shop'}</h1>
            </div>

            {/* Configurable Header Elements */}
            <div className="flex items-center gap-4">
                {shop.components?.header?.showSearch && (
                   <button className="p-2 hover:bg-gray-100 rounded-full">
                       <Search className="w-5 h-5" />
                   </button>
                )}
                {shop.components?.header?.showCart && (
                   <button className="p-2 hover:bg-gray-100 rounded-full relative">
                       <ShoppingCart className="w-5 h-5" />
                       <span className="absolute top-0 right-0 w-4 h-4 bg-(--primary) text-white text-[10px] flex items-center justify-center rounded-full">0</span>
                   </button>
                )}
                <button className="md:hidden p-2 hover:bg-gray-100 rounded-full">
                    <Menu className="w-5 h-5" />
                </button>
            </div>
        </div>
      </header>
  );
}
