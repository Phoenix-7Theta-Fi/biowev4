import CategoryRail from "@/components/CategoryRail";
import Hero from "@/components/Hero";
import ProductSection from "@/components/ProductSection";
import DualBanner from "@/components/DualBanner";
import Testimonials from "@/components/Testimonials";
import BlogSection from "@/components/BlogSection";

export default function Home() {
  return (
    <>
      <CategoryRail />
      <Hero />
      <ProductSection title="A Plant For Every Space" bgColor="bg-[#fefcf9]" />
      <DualBanner />
      <ProductSection title="Everything Your Plants Need" />
      <Testimonials />
      <BlogSection />

      {/* Rich Text About Section */}
      <section className="bg-[#f5f0e6] py-12 text-center">
          <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-3xl font-serif mb-6 text-gray-900">About BioWe</h2>
              <p className="text-gray-700 leading-relaxed">
                  BioWe is India's No.1 online plant store and gardening products destination, trusted by millions of plant lovers.
                  Shop a wide range of indoor plants, flowering plants, succulents, and air-purifying greens delivered right to your doorstep.
                  We also offer a complete range of gardening products, including premium seeds, organic fertilizers, stylish planters,
                  and essential gardening tools to help your garden thrive. Whether you're a beginner or a seasoned gardener,
                  BioWe has everything you need to grow. Start your plant journey with BioWe – where every leaf begins a new story.
              </p>
          </div>
      </section>
    </>
  );
}
