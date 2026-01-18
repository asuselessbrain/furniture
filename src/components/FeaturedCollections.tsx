export default function FeaturedCollections() {
  return (
    <section className="py-32 px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-6xl font-light text-black mb-24 text-center">Featured Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { name: 'Modern Minimalist', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=600&fit=crop' },
            { name: 'Scandinavian Comfort', image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500&h=600&fit=crop' },
            { name: 'Industrial Chic', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba54675?w=500&h=600&fit=crop' },
          ].map((collection, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="h-96 bg-gray-200 mb-6 overflow-hidden">
                <img src={collection.image} alt={collection.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <h3 className="text-2xl font-light text-black text-center group-hover:text-gray-600 transition-colors">{collection.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
