import React from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import Link from 'next/link';

interface ProductSectionProps {
  title: string;
  bgColor?: string;
}

const ProductSection: React.FC<ProductSectionProps> = ({ title, bgColor = 'bg-white' }) => {
  return (
    <section className={`py-12 ${bgColor}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl md:text-4xl font-medium text-gray-900 font-sans tracking-tight">
            {title}
          </h2>
          <Link href="#" className="hidden md:inline-block text-primary font-semibold hover:underline">View all</Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
             <button className="border border-primary text-primary px-6 py-2 rounded font-medium text-sm">View All</button>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
