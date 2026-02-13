import { MainLayout } from '@/components/layout/MainLayout';
import { HeroSection } from '@/components/home/HeroSection';

export default function Home() {
  return (
    <MainLayout>
      <HeroSection />
      
      {/* More sections coming soon */}
      <div className="container-custom py-20">
        <div className="text-center">
          <h2 className="text-4xl font-display font-bold gradient-text mb-4">
            More Amazing Features Coming Soon
          </h2>
          <p className="text-muted-foreground">
            Featured products, vendor showcase, and much more!
          </p>
        </div>
      </div>
    </MainLayout>
  );
}