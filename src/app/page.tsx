import Hero from '@/components/Hero';
import FeaturedCollections from '@/components/FeaturedCollections';
import PopularProducts from '@/components/PopularProducts';
import Craftsmanship from '@/components/Craftsmanship';
import DesignPhilosophy from '@/components/DesignPhilosophy';
import Testimonials from '@/components/Testimonials';
import BrandStory from '@/components/BrandStory';

export default function Home() {
  return (
    <main className="bg-white text-black">
      <Hero />
      <FeaturedCollections />
      <PopularProducts />
      <Craftsmanship />
      <DesignPhilosophy />
      <Testimonials />
      <BrandStory />
    </main>
  );
}
