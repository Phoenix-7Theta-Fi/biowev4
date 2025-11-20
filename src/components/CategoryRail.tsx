import React from 'react';
import { CATEGORIES } from '../constants';
import Image from 'next/image';
import Link from 'next/link';

const CategoryRail: React.FC = () => {
  return (
    <div className="bg-[#fefcf9] py-8">
      <div className="container mx-auto px-4">
        <div className="flex overflow-x-auto no-scrollbar space-x-6 md:space-x-12 md:justify-center pb-4">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} href={cat.link} className="flex flex-col items-center flex-shrink-0 group cursor-pointer">
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-transparent group-hover:border-secondary transition-all mb-3 relative">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="text-sm font-medium text-gray-800 group-hover:text-secondary text-center max-w-[100px] leading-tight">
                {cat.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryRail;
