export default function ShopFooter({ shop }: { shop: any }) {
  return (
    <footer className="mt-20 border-t border-gray-200 py-12 bg-white">
          <div className="container mx-auto px-4 text-center">
              <h3 className="font-bold text-lg mb-4">{shop.displayName}</h3>
              {shop.storeDesign?.tagline && <p className="text-gray-500 mb-6">{shop.storeDesign.tagline}</p>}
              <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} {shop.displayName}. Powered by Multi-Vendor Platform.</p>
          </div>
      </footer>
  );
}
