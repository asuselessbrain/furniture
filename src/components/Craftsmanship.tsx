export default function Craftsmanship() {
  return (
    <section className="py-32 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-6xl font-light text-black mb-12 leading-tight">Timeless Craftsmanship</h2>
            <p className="text-xl font-light text-gray-700 mb-8 leading-relaxed">
              Each piece in our collection is meticulously crafted by master artisans. We source the finest materials from sustainable suppliers worldwide, ensuring both quality and responsibility.
            </p>
            <p className="text-xl font-light text-gray-700 mb-12 leading-relaxed">
              Our commitment to excellence transcends trends, creating furniture built to last generations.
            </p>
            <button className="px-10 py-3 border border-black text-black font-light hover:bg-black hover:text-white transition-colors">
              Learn More
            </button>
          </div>
          <div className="h-96 bg-gray-300 flex items-center justify-center">
            <span className="text-gray-600 text-lg font-light">Craftsmanship Image</span>
          </div>
        </div>
      </div>
    </section>
  );
}
