export default function Hero() {
  return (
    <section className="relative h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=800&fit=crop)'}}>
      </div>
      <div className="relative z-10 text-center max-w-4xl px-8">
        <h1 className="text-7xl md:text-8xl font-light tracking-tight mb-6 text-black">Luxury Furniture</h1>
        <p className="text-2xl md:text-3xl font-light text-gray-700 mb-12 leading-relaxed">Curated pieces for the discerning home</p>
        <button className="px-12 py-4 bg-black text-white text-lg font-light tracking-wide hover:bg-gray-800 transition-colors">
          Explore Collection
        </button>
      </div>
    </section>
  );
}
