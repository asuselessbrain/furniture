export default function PopularProducts() {
  return (
    <section className="py-32 px-8 bg-zinc-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-6xl font-light text-black mb-4 text-center">Popular Products</h2>
        <p className="text-xl font-light text-gray-600 text-center mb-24 max-w-2xl mx-auto">Hand-selected pieces that define contemporary luxury</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { name: 'Minimal Sofa', price: '$2,499' },
            { name: 'Studio Desk', price: '$899' },
            { name: 'Marble Dining Table', price: '$3,299' },
            { name: 'Designer Chair', price: '$599' },
          ].map((product, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="h-80 bg-gradient-to-b from-gray-300 to-gray-200 mb-6 flex items-center justify-center">
                <span className="text-gray-500 text-lg font-light">Product Image</span>
              </div>
              <h3 className="text-xl font-light text-black mb-3 group-hover:text-gray-600 transition-colors">{product.name}</h3>
              <p className="text-lg font-light text-gray-700">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
