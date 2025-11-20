import React from 'react';
import Image from 'next/image';

const DualBanner: React.FC = () => {
  return (
    <div className="bg-[#fefcf9] py-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Banner 1 */}
          <div className="bg-white border border-green-600/30 rounded-lg p-6 flex items-center gap-6 hover:shadow-lg transition-shadow">
            <div className="flex-shrink-0 w-1/3 relative aspect-square">
                <Image
                  src="https://picsum.photos/200/200?random=50"
                  alt="Subscription"
                  fill
                  className="rounded-md object-cover"
                />
            </div>
            <div>
                <h3 className="text-xl font-semibold text-primary mb-2">Plant Subscriptions</h3>
                <p className="text-gray-600 text-sm mb-4">Receive a curated box of handpicked plants, packaged with care, every month.</p>
                <button className="bg-secondary text-white px-4 py-2 rounded text-sm font-semibold hover:bg-primary transition-colors">
                    Start Saving
                </button>
            </div>
          </div>

          {/* Banner 2 */}
          <div className="bg-white border border-green-600/30 rounded-lg p-6 flex items-center flex-row-reverse gap-6 hover:shadow-lg transition-shadow">
             <div className="flex-shrink-0 w-1/3 relative aspect-square">
                <Image
                  src="https://picsum.photos/200/200?random=51"
                  alt="Rewards"
                  fill
                  className="rounded-md object-cover"
                />
            </div>
            <div>
                <h3 className="text-xl font-semibold text-primary mb-2">Join Rewards Club</h3>
                <p className="text-gray-600 text-sm mb-4">Earn coins and redeem them for exclusive discounts.</p>
                <button className="border border-secondary text-secondary px-4 py-2 rounded text-sm font-semibold hover:bg-secondary hover:text-white transition-colors">
                    Refer a Friend
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DualBanner;
