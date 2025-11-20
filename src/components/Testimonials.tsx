import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-cream">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl text-primary text-center font-medium mb-12">What Other Bhidus are Saying</h2>

        <div className="flex overflow-x-auto pb-8 space-x-6 no-scrollbar snap-x snap-mandatory md:grid md:grid-cols-3 md:space-x-0 md:gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="snap-center flex-shrink-0 w-[85vw] md:w-auto bg-transparent border border-primary rounded-xl p-6 relative flex flex-col">
              <Quote className="text-primary opacity-20 mb-4" size={40} />
              <p className="text-primary text-sm md:text-base leading-relaxed mb-8 italic">
                "{t.text}"
              </p>
              <div className="mt-auto">
                <h4 className="font-bold text-gray-900">{t.author}</h4>
                <div className="flex text-yellow-400 text-sm mt-1">
                    {'★'.repeat(t.rating)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
