"use client";

import React, { useState, useEffect } from 'react';
import { ArrowRight, ShoppingBag, ChevronRight } from 'lucide-react';
import Image from 'next/image';

type SlideType = 'banner' | 'product';

interface HeroSlideData {
  id: number;
  type: SlideType;
  image?: string;
  mobileImage?: string;
  title: string;
  subtitle?: string;
  cta: string;
  bgColor?: string;
  textColor?: string;
  // Specific to product
  price?: string;
  description?: string;
}

const SLIDES: HeroSlideData[] = [
  {
    id: 1,
    type: 'banner',
    image: 'https://images.unsplash.com/photo-1470058869958-2a77ade41c02?q=80&w=2070&auto=format&fit=crop',
    mobileImage: 'https://images.unsplash.com/photo-1470058869958-2a77ade41c02?q=80&w=800&auto=format&fit=crop',
    title: 'Bring Nature Inside',
    subtitle: 'Transform your home into a green sanctuary with our curated indoor plants.',
    cta: 'Shop Indoor Plants',
    textColor: 'text-white'
  },
  {
    id: 2,
    type: 'product',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1000&auto=format&fit=crop',
    title: 'Monstera Deliciosa',
    subtitle: 'The Swiss Cheese Plant',
    price: '₹1,499',
    description: 'A favorite for many plant lovers due to its unique leaf holes and easy care routine. Perfect for adding a tropical vibe to your living room.',
    cta: 'Add to Cart',
    bgColor: 'bg-[#f5f9f6]',
    textColor: 'text-primary'
  },
  {
    id: 3,
    type: 'banner',
    image: 'https://images.unsplash.com/photo-1592150621744-aca64f270045?q=80&w=2070&auto=format&fit=crop',
    mobileImage: 'https://images.unsplash.com/photo-1592150621744-aca64f270045?q=80&w=800&auto=format&fit=crop',
    title: 'Grow Your Own Food',
    subtitle: 'Start your kitchen garden today with our premium organic seeds.',
    cta: 'Explore Seeds',
    textColor: 'text-white'
  }
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      className="relative w-full h-[600px] md:h-[650px] overflow-hidden bg-gray-100"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          } ${slide.bgColor || 'bg-gray-900'}`}
        >
          {slide.type === 'banner' ? (
            <div className="relative w-full h-full">
              <div className="absolute inset-0">
                {/* Desktop Image */}
                <div className="hidden md:block w-full h-full relative">
                    <Image
                    src={slide.image!}
                    alt={slide.title}
                    fill
                    className="object-cover opacity-90"
                    priority={index === 0}
                    />
                </div>
                {/* Mobile Image */}
                <div className="block md:hidden w-full h-full relative">
                    <Image
                    src={slide.mobileImage || slide.image!}
                    alt={slide.title}
                    fill
                    className="object-cover opacity-90"
                    priority={index === 0}
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
              </div>

              <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-24 max-w-4xl">
                <h2 className={`text-4xl md:text-7xl font-bold mb-6 leading-tight ${slide.textColor} drop-shadow-md`}>
                  {slide.title}
                </h2>
                <p className={`text-lg md:text-2xl mb-8 max-w-lg ${slide.textColor} drop-shadow-sm font-light`}>
                  {slide.subtitle}
                </p>
                <button className="bg-secondary hover:bg-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg hover:shadow-green-500/30">
                  {slide.cta} <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row h-full">
              <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-24 order-2 md:order-1 relative z-10 bg-white/30 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none">
                 <span className="text-secondary font-bold tracking-[0.2em] uppercase mb-3 text-sm animate-pulse">Featured Product</span>
                 <h2 className="text-4xl md:text-6xl font-bold text-primary mb-3 font-serif">{slide.title}</h2>
                 <p className="text-xl md:text-2xl text-gray-600 italic mb-4 font-light">{slide.subtitle}</p>
                 <div className="text-3xl md:text-4xl font-bold text-secondary mb-6">{slide.price}</div>
                 <p className="text-gray-700 mb-8 leading-relaxed max-w-md text-base md:text-lg hidden sm:block">
                   {slide.description}
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4">
                    <button className="bg-primary hover:bg-green-900 text-white px-8 py-3 rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-all shadow-lg">
                      <ShoppingBag size={20} /> {slide.cta}
                    </button>
                    <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-semibold text-lg transition-all flex items-center justify-center">
                       View Details <ChevronRight size={20} />
                    </button>
                 </div>
              </div>

              <div className="w-full md:w-1/2 h-1/2 md:h-full relative order-1 md:order-2">
                 <Image
                  src={slide.image!}
                  alt={slide.title}
                  fill
                  className="object-cover md:object-contain p-0 md:p-12 mix-blend-multiply"
                 />
                 <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/20 md:hidden" />
              </div>
            </div>
          )}
        </div>
      ))}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`transition-all duration-300 h-1.5 rounded-full ${
              idx === current ? 'bg-secondary w-8' : 'bg-gray-400/60 w-2 hover:bg-secondary/60'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
