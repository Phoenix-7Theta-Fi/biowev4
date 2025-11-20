"use client";

import React, { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { BLOG_CATEGORIES, RECENT_ARTICLES, EDITORS_PICK } from '../constants';
import Image from 'next/image';
import Link from 'next/link';

const BlogPage: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % EDITORS_PICK.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + EDITORS_PICK.length) % EDITORS_PICK.length);
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="bg-[#fff8ed] py-2 border-b border-[#f5e8d4]">
        <div className="container mx-auto px-4">
          <nav className="flex text-xs text-gray-500">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-primary">Blogs</span>
          </nav>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="w-full relative h-[400px] md:h-[600px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1463320726281-696a41370377?q=80&w=2070&auto=format&fit=crop"
          alt="Blog Banner"
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Categories Grid */}
      <section className="py-16 bg-[#fff8ed]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-serif text-primary mb-6 leading-tight max-w-4xl mx-auto">
              Explore our Blogs for Simpler, Happier, and Greener Home Gardening
            </h2>

            {/* Search Bar */}
            <div className="flex justify-center mt-8">
              <div className="flex w-full max-w-lg">
                <input
                  type="text"
                  placeholder="search our blogs"
                  className="flex-1 px-6 py-3 border-none focus:outline-none focus:ring-0 text-sm"
                />
                <button className="bg-secondary hover:bg-primary text-white px-8 py-3 text-sm font-medium transition-colors">
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {BLOG_CATEGORIES.map((cat, idx) => (
              <div key={idx} className="flex flex-col items-center group">
                <div className="relative rounded-xl overflow-hidden w-full aspect-square md:aspect-[4/3]">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-[#0c4d38]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-6 text-center">
                    <p className="text-white text-sm mb-6 leading-relaxed">
                      {cat.desc}
                    </p>
                    <button className="bg-[#049355] text-white px-6 py-2 rounded text-sm hover:bg-[#037a46] transition-colors">
                      Explore
                    </button>
                  </div>
                </div>
                <h3 className="mt-4 text-2xl font-normal text-primary">{cat.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editor's Pick Slideshow */}
      <section className="bg-accent py-20 relative">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif text-primary text-center mb-10">Editor’s Pick</h2>

          <div className="max-w-5xl mx-auto relative">
            {EDITORS_PICK.map((slide, index) => (
              <div
                key={slide.id}
                className={`${index === activeSlide ? 'block' : 'hidden'} bg-[#fff8ed] rounded-lg p-4 pb-8 transition-opacity duration-500`}
              >
                <div className="h-[300px] md:h-[400px] overflow-hidden rounded-lg mb-6 relative">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="px-4 md:px-8">
                  <p className="text-secondary uppercase tracking-wider font-medium text-sm mb-2">
                    {slide.category}
                  </p>
                  <h3 className="text-2xl md:text-3xl text-primary font-medium">
                    {slide.title}
                  </h3>
                </div>
              </div>
            ))}

            {/* Arrows */}
            <button
              onClick={prevSlide}
              className="absolute top-1/2 -left-4 md:-left-16 -translate-y-1/2 text-white hover:text-primary transition-colors"
            >
              <ChevronLeft size={48} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute top-1/2 -right-4 md:-right-16 -translate-y-1/2 text-white hover:text-primary transition-colors"
            >
              <ChevronRight size={48} />
            </button>
          </div>
        </div>
      </section>

      {/* Recent Articles */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif text-primary text-center mb-12">Recent Articles</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {RECENT_ARTICLES.map((article) => (
              <div key={article.id} className="group cursor-pointer">
                <div className="overflow-hidden rounded-lg mb-4 aspect-[3/2] relative">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-secondary uppercase text-xs font-medium tracking-wide">
                      {article.category}
                    </span>
                    <span className="text-gray-400 text-[10px] uppercase tracking-wider border border-gray-200 rounded-full px-2 py-0.5">
                      {article.date}
                    </span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3 group-hover:text-secondary transition-colors line-clamp-2 h-14">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-4 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <span className="text-sm font-medium text-primary border-b border-primary pb-0.5 hover:text-secondary hover:border-secondary transition-colors">
                    Read more
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Suggested For You - Split Section */}
      <section className="py-16 bg-[#fff8ed] border-t border-gray-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-serif text-primary text-center mb-12 relative inline-block w-full">
             <span className="relative z-10 bg-[#fff8ed] px-6">Suggested for You</span>
             <div className="absolute top-1/2 left-0 w-full h-px bg-gray-300 -z-0"></div>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column - Large */}
            <div className="flex flex-col h-full border-b md:border-b-0 md:border-r border-gray-300 pb-8 md:pb-0 md:pr-8">
              <div className="rounded-lg overflow-hidden mb-0 h-[400px] relative">
                <Image
                  src="https://images.unsplash.com/photo-1566345143541-d12a5d8b647c?auto=format&fit=crop&w=800&q=80"
                  alt="Kitchen Gardening"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="bg-white p-6 rounded-b-xl -mt-4 relative z-10 shadow-sm mx-4">
                <h3 className="text-lg font-medium text-secondary uppercase mb-2">Kitchen Gardening</h3>
                <p className="text-primary font-medium text-base mb-4">Top 8 Summer Vegetables in India</p>
                <button className="text-sm text-primary hover:text-secondary font-medium flex items-center gap-2">
                   Read More <span className="w-8 h-px bg-current"></span>
                </button>
              </div>
            </div>

            {/* Right Column - List */}
            <div className="flex flex-col gap-8 pl-0 md:pl-8">
              <div className="flex flex-row gap-4 items-start group cursor-pointer">
                <div className="w-1/3 h-32 rounded-lg overflow-hidden flex-shrink-0 relative">
                  <Image
                    src="https://images.unsplash.com/photo-1611844531786-6c328c24cc1f?auto=format&fit=crop&w=400&q=80"
                    alt="Gardening Basics"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="bg-white p-4 rounded-b-xl md:rounded-xl flex-1 shadow-sm border border-gray-100">
                   <h3 className="text-sm font-medium text-secondary uppercase mb-1">Gardening Basics</h3>
                   <p className="text-primary font-medium text-sm mb-3 line-clamp-2">10 Ways to Protect Plants in Summer: Beat the Heat for Your Greens!</p>
                   <button className="text-xs text-primary hover:text-secondary font-medium flex items-center gap-2">
                     Read More <span className="w-6 h-px bg-current"></span>
                   </button>
                </div>
              </div>

              <div className="w-full h-px bg-gray-300"></div>

              <div className="flex flex-row gap-4 items-start group cursor-pointer">
                <div className="w-1/3 h-32 rounded-lg overflow-hidden flex-shrink-0 relative">
                  <Image
                    src="https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=400&q=80"
                    alt="Ornamental Gardening"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="bg-white p-4 rounded-b-xl md:rounded-xl flex-1 shadow-sm border border-gray-100">
                   <h3 className="text-sm font-medium text-secondary uppercase mb-1">Ornamental Gardening</h3>
                   <p className="text-primary font-medium text-sm mb-3 line-clamp-2">10 Summer Flowers and Foliage Plants to Grow</p>
                   <button className="text-xs text-primary hover:text-secondary font-medium flex items-center gap-2">
                     Read More <span className="w-6 h-px bg-current"></span>
                   </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
