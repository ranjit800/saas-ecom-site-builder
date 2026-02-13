'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, ShieldCheck, Users, Package, TrendingUp, BarChart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { login } from '@/store/slices/authSlice';
import toast from 'react-hot-toast';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

const carouselSlides = [
  {
    icon: Package,
    title: 'Manage your\ne-commerce platform',
    subtitle: 'Control vendors, products, and orders\nall in one place',
  },
  {
    icon: Users,
    title: 'Vendor\nManagement System',
    subtitle: 'Approve vendors, set commissions,\nand track performance',
  },
  {
    icon: TrendingUp,
    title: 'Real-time\nAnalytics',
    subtitle: 'Monitor sales, revenue,\nand growth metrics',
  },
  {
    icon: BarChart,
    title: 'Order\nTracking',
    subtitle: 'Manage all orders across vendors\nin one dashboard',
  },
];

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const onSubmit = async (data: LoginFormData) => {
    try {
      const result = await dispatch(login(data)).unwrap();
      
      if (result.role === 'SUPERADMIN') {
        toast.success('Welcome SUPERADMIN! 🎉');
        router.push('/superadmin/dashboard');
      } else if (result.role === 'VENDOR') {
        toast.success('Welcome Vendor! 🛍️');
        router.push('/vendor/dashboard');
      } else {
        toast.error('Unauthorized role');
      }
    } catch (err: any) {
      toast.error(err || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Hero Section with Carousel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-linear-to-br from-purple-900 via-purple-800 to-gray-900 overflow-hidden">
        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }} />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-7 h-7 text-purple-600" />
            </div>
            <span className="text-2xl font-bold">Admin Panel</span>
          </div>

          {/* Carousel Content */}
          <div className="space-y-6 transition-all duration-500">
            {carouselSlides.map((slide, index) => {
              const Icon = slide.icon;
              return (
                <div
                  key={index}
                  className={`transition-all duration-700 ${
                    index === activeSlide
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 absolute translate-x-10 pointer-events-none'
                  }`}
                >
                  <div className="mb-6">
                    <Icon className="w-16 h-16 text-white opacity-80" />
                  </div>
                  <h1 className="text-5xl font-bold leading-tight whitespace-pre-line">
                    {slide.title}
                  </h1>
                  <p className="text-xl text-purple-200 leading-relaxed mt-4 whitespace-pre-line">
                    {slide.subtitle}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Carousel Indicators */}
          <div className="flex gap-2">
            {carouselSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index === activeSlide ? 'w-12 bg-white' : 'w-12 bg-white/30'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Form Content */}
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-2">
              <h2 className="text-4xl font-bold text-gray-900">
                Welcome Back!
              </h2>
              <p className="text-gray-600">
                Sign in to your account
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Your Email
                </label>
                <input
                  type="email"
                  placeholder="admin@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all text-gray-900"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all pr-12 text-gray-900"
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-600">{errors.password.message}</p>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">Remember Me</span>
                </label>
                <a href="#" className="text-sm text-purple-600 hover:text-purple-700 font-medium transition-colors">
                  Forgot Password?
                </a>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isLoading ? 'Signing in...' : 'Login'}
              </button>
            </form>

            {/* Sign Up Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <a href="/signup" className="text-purple-600 hover:text-purple-700 font-semibold transition-colors">
                  Sign up as Vendor
                </a>
              </p>
            </div>

            {/* Access Levels Info */}
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm font-bold text-gray-900 mb-2">Access Levels:</p>
              <ul className="text-sm text-gray-800 space-y-1">
                <li>• <strong>SUPERADMIN</strong> - Full platform control</li>
                <li>• <strong>VENDOR</strong> - Manage products & orders</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
