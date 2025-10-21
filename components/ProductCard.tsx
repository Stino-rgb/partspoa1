'use client';

import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  rating?: number;
  reviewCount?: number;
  condition: 'new' | 'used';
  isHotDeal?: boolean;
  isBestSeller?: boolean;
}

export function ProductCard({
  id,
  name,
  slug,
  price,
  compareAtPrice,
  image,
  rating,
  reviewCount = 0,
  condition,
  isHotDeal,
  isBestSeller,
}: ProductCardProps) {
  const discount = compareAtPrice
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : 0;

  return (
    <div className="bg-white rounded-lg border hover:shadow-lg transition-shadow duration-200 overflow-hidden group">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <Link href={`/products/${slug}`}>
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
        </Link>
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {isHotDeal && (
            <Badge className="bg-red-500 hover:bg-red-600">Hot Deal</Badge>
          )}
          {isBestSeller && (
            <Badge className="bg-yellow-500 hover:bg-yellow-600 text-black">
              Best Seller
            </Badge>
          )}
          {discount > 0 && (
            <Badge className="bg-green-500 hover:bg-green-600">-{discount}%</Badge>
          )}
          {condition === 'used' && (
            <Badge variant="secondary">Used</Badge>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-white/80 hover:bg-white"
        >
          <Heart className="w-4 h-4" />
        </Button>
      </div>

      <div className="p-4">
        <Link href={`/products/${slug}`}>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
            {name}
          </h3>
        </Link>

        {rating && (
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'fill-gray-200 text-gray-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">({reviewCount})</span>
          </div>
        )}

        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl font-bold text-blue-600">
            KSh {price.toLocaleString()}
          </span>
          {compareAtPrice && (
            <span className="text-sm text-gray-400 line-through">
              KSh {compareAtPrice.toLocaleString()}
            </span>
          )}
        </div>

        <Button className="w-full" size="sm">
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
