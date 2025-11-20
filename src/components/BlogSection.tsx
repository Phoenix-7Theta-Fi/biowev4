import React from 'react';
import { BLOG_POSTS } from '../constants';
import Image from 'next/image';

const BlogSection: React.FC = () => {
  return (
    <section className="py-16 bg-[#faf9f7]">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
           <h2 className="text-4xl font-serif text-gray-900">Blogs</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="group cursor-pointer">
              <div className="overflow-hidden rounded-lg mb-4 aspect-[4/3] relative">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <span className="text-secondary uppercase tracking-wider text-xs font-bold">
                {post.category}
              </span>
              <h3 className="text-xl font-medium text-gray-900 mt-2 mb-3 group-hover:text-secondary transition-colors">
                {post.title}
              </h3>
              <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                {post.excerpt}
              </p>
              <span className="text-sm font-medium underline decoration-gray-300 underline-offset-4 group-hover:text-secondary group-hover:decoration-secondary">
                Read more
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
