export default function DesignPhilosophy() {
  return (
    <section className="py-32 px-8 bg-black text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-6xl font-light mb-12">Design Philosophy</h2>
        <p className="text-2xl font-light mb-8 leading-relaxed">
          Less is more. Our minimalist approach removes the unnecessary, revealing the essential beauty in every piece.
        </p>
        <p className="text-xl font-light text-gray-300 leading-relaxed">
          We believe that the best design speaks softly but profoundly. Clean lines, thoughtful proportions, and intentional simplicity create spaces that inspire calm and clarity.
        </p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 mt-20">
        {[
          { title: 'Simplicity', desc: 'Uncluttered spaces for uncluttered minds' },
          { title: 'Quality', desc: 'Premium materials and expert execution' },
          { title: 'Sustainability', desc: 'Responsible sourcing and timeless design' },
        ].map((item, index) => (
          <div key={index} className="text-center border-t border-gray-700 pt-8">
            <h3 className="text-2xl font-light mb-4">{item.title}</h3>
            <p className="text-gray-400 font-light">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
