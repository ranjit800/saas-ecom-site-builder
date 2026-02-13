'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Package, User, MapPin, Heart, LogOut } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { href: '/dashboard/orders', label: 'My Orders', icon: Package },
  { href: '/dashboard/profile', label: 'Profile', icon: User },
  { href: '/dashboard/addresses', label: 'Addresses', icon: MapPin },
  { href: '/dashboard/wishlist', label: 'Wishlist', icon: Heart },
];

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();

  return (
    <MainLayout>
      <div className="container-custom py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold mb-2">My Account</h1>
          <p className="text-muted-foreground">Manage your orders and account settings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-4">
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
                        isActive
                          ? 'bg-primary text-white'
                          : 'hover:bg-muted text-foreground'
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  );
                })}
                
                <button
                  className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-error/10 text-error w-full mt-4"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </nav>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">{children}</div>
        </div>
      </div>
    </MainLayout>
  );
}
