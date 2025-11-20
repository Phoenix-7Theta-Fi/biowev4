import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Linkedin } from 'lucide-react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-200 bg-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">

          {/* Column 1: About */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">About us</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#" className="hover:text-primary">Our Story</Link></li>
              <li><Link href="#" className="hover:text-primary">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary">Locate Stores</Link></li>
              <li><Link href="#" className="hover:text-primary">Garden Services</Link></li>
            </ul>
          </div>

          {/* Column 2: Customer Care */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Customer Care</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#" className="hover:text-primary">Take The Plant Quiz</Link></li>
              <li><Link href="#" className="hover:text-primary">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-primary">Terms and Conditions</Link></li>
              <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary">Track Order</Link></li>
              <li><Link href="#" className="hover:text-primary">FAQs</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Get in touch</h4>
            <div className="text-sm text-gray-600 space-y-2">
              <p>Call: +91-9129912991</p>
              <p>Email: support@biowe.com</p>
              <p className="mt-4 text-xs text-gray-500">
                Support available 10AM - 7PM
              </p>
            </div>
          </div>

          {/* Column 4: Newsletter & Social */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Sign up for our newsletter</h4>
            <p className="text-xs text-gray-500 mb-4">
              For plant care tips, our featured plant of the week, exclusive offers and discounts
            </p>
            <div className="flex gap-2 mb-6">
              <input
                type="email"
                placeholder="Enter email address"
                className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
              />
              <button className="bg-primary text-white px-4 py-2 rounded text-sm font-medium hover:bg-green-900">
                Subscribe
              </button>
            </div>

            <h4 className="font-semibold text-gray-900 mb-4">Follow us</h4>
            <div className="flex space-x-4 text-gray-600">
              <Link href="#" className="hover:text-primary"><Facebook size={20} /></Link>
              <Link href="#" className="hover:text-primary"><Twitter size={20} /></Link>
              <Link href="#" className="hover:text-primary"><Instagram size={20} /></Link>
              <Link href="#" className="hover:text-primary"><Linkedin size={20} /></Link>
              <Link href="#" className="hover:text-primary"><Youtube size={20} /></Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © 2025, BioWe. All rights reserved.
          </p>
          <div className="flex gap-2 grayscale opacity-70">
             {/* Mock payment icons */}
             <div className="w-8 h-5 bg-gray-200 rounded"></div>
             <div className="w-8 h-5 bg-gray-200 rounded"></div>
             <div className="w-8 h-5 bg-gray-200 rounded"></div>
             <div className="w-8 h-5 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Strip */}
      <div className="bg-primary text-white py-3 mt-8">
         <div className="container mx-auto flex justify-center gap-8 overflow-hidden whitespace-nowrap">
            <span className="flex items-center gap-2 text-sm font-medium"><span className="text-xl">🌿</span> Plants Grow People</span>
            <span className="flex items-center gap-2 text-sm font-medium hidden md:flex"><span className="text-xl">🌿</span> Plants Grow People</span>
            <span className="flex items-center gap-2 text-sm font-medium hidden md:flex"><span className="text-xl">🌿</span> Plants Grow People</span>
         </div>
      </div>
    </footer>
  );
};

export default Footer;
