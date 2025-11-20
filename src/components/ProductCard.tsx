import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const discountPercentage = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
            {product.badges?.map((badge, idx) => (
                <span key={idx} className="text-[10px] font-bold px-2 py-1 rounded-sm" style={{ backgroundColor: badge.bg, color: badge.color }}>
                    {badge.text}
                </span>
            ))}
            {discountPercentage > 0 && (
                <span className="text-[10px] font-bold px-2 py-1 rounded-sm bg-accent text-primary">
                    {discountPercentage}% OFF
                </span>
            )}
        </div>

        {/* Add to Cart - Mobile (Icon) / Desktop (Button overlay) */}
        <button className="md:hidden absolute bottom-2 right-2 bg-white p-2 rounded-full shadow-md text-primary hover:bg-primary hover:text-white transition-colors z-10">
            <ShoppingCart size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-base font-medium text-gray-800 truncate mb-1 group-hover:text-secondary transition-colors">
          {product.title}
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-2">
            {product.tags?.slice(0, 2).map((tag, idx) => (
                <span key={idx} className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded">
                    {tag}
                </span>
            ))}
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg font-bold text-primary">₹{product.price}</span>
          {product.comparePrice && (
            <span className="text-sm text-gray-400 line-through">₹{product.comparePrice}</span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 text-xs text-gray-500">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-black">{product.rating}</span>
            <span className="text-gray-300">|</span>
            <span>{product.reviews}</span>
        </div>

        {/* Desktop Add to Cart */}
        <button className="hidden md:flex w-full mt-3 items-center justify-center gap-2 border border-primary text-primary hover:bg-primary hover:text-white font-medium py-2 rounded transition-all duration-300 text-sm">
            <span>Add to cart</span>
            <ShoppingCart size={16} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
