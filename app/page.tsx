'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { FeatureSection } from '@/components/FeatureSection';
import { CategoryCard } from '@/components/CategoryCard';
import { ProductCard } from '@/components/ProductCard';
import {
  Car,
  Zap,
  Wrench,
  CircleDot,
  Package,
  Cog,
  Timer,
  Gauge,
} from 'lucide-react';

const categories = [
  { name: 'Body Parts', href: '/categories/body-parts', icon: Car, count: 234 },
  { name: 'Exterior Accessories', href: '/categories/exterior', icon: Package, count: 189 },
  { name: 'Tire & Wheels', href: '/categories/tires', icon: CircleDot, count: 156 },
  { name: 'Interior Accessories', href: '/categories/interior', icon: Gauge, count: 203 },
  { name: 'Suspension & Performance', href: '/categories/suspension', icon: Zap, count: 145 },
  { name: 'Engine & Components', href: '/categories/engine', icon: Cog, count: 312 },
  { name: 'Replacement Parts', href: '/categories/replacement', icon: Wrench, count: 278 },
  { name: 'Car Care Products', href: '/categories/car-care', icon: Timer, count: 92 },
];

const featuredProducts = [
  {
    id: '1',
    name: 'LED Headlight Assembly - Toyota Corolla 2018-2023',
    slug: 'led-headlight-toyota-corolla',
    price: 12500,
    compareAtPrice: 15000,
    image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.5,
    reviewCount: 28,
    condition: 'new' as const,
    isHotDeal: true,
  },
  {
    id: '2',
    name: 'Brake Pad Set - Front Axle Universal',
    slug: 'brake-pad-set-universal',
    price: 3500,
    compareAtPrice: 4200,
    image: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 5,
    reviewCount: 45,
    condition: 'new' as const,
    isBestSeller: true,
  },
  {
    id: '3',
    name: 'Air Filter - Honda Civic All Models',
    slug: 'air-filter-honda-civic',
    price: 1200,
    image: 'https://images.pexels.com/photos/4489764/pexels-photo-4489764.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4,
    reviewCount: 12,
    condition: 'new' as const,
  },
  {
    id: '4',
    name: 'Side Mirror - Left Nissan X-Trail',
    slug: 'side-mirror-nissan-xtrail',
    price: 4500,
    compareAtPrice: 6000,
    image: 'https://images.pexels.com/photos/3752169/pexels-photo-3752169.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.5,
    reviewCount: 19,
    condition: 'used' as const,
  },
  {
    id: '5',
    name: 'Shock Absorber Set - Rear Axle',
    slug: 'shock-absorber-rear',
    price: 8900,
    compareAtPrice: 11000,
    image: 'https://images.pexels.com/photos/13065683/pexels-photo-13065683.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.8,
    reviewCount: 34,
    condition: 'new' as const,
    isHotDeal: true,
  },
  {
    id: '6',
    name: 'Car Battery 12V 70Ah',
    slug: 'car-battery-12v-70ah',
    price: 9500,
    image: 'https://images.pexels.com/photos/7925859/pexels-photo-7925859.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.7,
    reviewCount: 56,
    condition: 'new' as const,
    isBestSeller: true,
  },
  {
    id: '7',
    name: 'Windshield Wiper Blades Set',
    slug: 'windshield-wiper-blades',
    price: 1800,
    compareAtPrice: 2500,
    image: 'https://images.pexels.com/photos/2244746/pexels-photo-2244746.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.3,
    reviewCount: 23,
    condition: 'new' as const,
  },
  {
    id: '8',
    name: 'Engine Oil Filter',
    slug: 'engine-oil-filter',
    price: 650,
    image: 'https://images.pexels.com/photos/13065680/pexels-photo-13065680.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4.6,
    reviewCount: 41,
    condition: 'new' as const,
    isBestSeller: true,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <FeatureSection />

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Shop by Category
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Browse our extensive collection of automotive parts organized by category
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {categories.map((category) => (
                <CategoryCard
                  key={category.name}
                  name={category.name}
                  href={category.href}
                  icon={category.icon}
                  productCount={category.count}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  Trending Deals
                </h2>
                <p className="text-gray-600">
                  Best prices on popular auto parts
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Want to Sell Your Parts?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of sellers on Kenya's fastest-growing automotive marketplace
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/start-selling"
                className="inline-flex items-center justify-center px-8 py-4 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
              >
                Start Selling Now
              </a>
              <a
                href="/how-it-works"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/20 transition-colors"
              >
                Learn How It Works
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                What Our Customers Say
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: 'John Kamau',
                  location: 'Nairobi',
                  rating: 5,
                  comment: 'Fast delivery and genuine parts. Highly recommend PartsPOA for all your car needs!',
                },
                {
                  name: 'Mary Wanjiku',
                  location: 'Mombasa',
                  rating: 5,
                  comment: 'Great prices and excellent customer service. Found exactly what I needed.',
                },
                {
                  name: 'David Ochieng',
                  location: 'Kisumu',
                  rating: 4,
                  comment: 'Wide selection of parts. Saved me a lot compared to local shops.',
                },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-lg p-6 border"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-xl ${
                          i < testimonial.rating
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "{testimonial.comment}"
                  </p>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
