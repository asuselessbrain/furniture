export default function Testimonials() {
  return (
    <section className="py-32 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-6xl font-light text-black mb-24 text-center">Client Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { 
              text: '"Transformed my space into a sanctuary of calm and elegance. Every piece is thoughtfully designed."',
              author: 'Sarah Mitchell',
              role: 'Interior Designer'
            },
            {
              text: '"The quality is exceptional. I can tell this furniture was made to last. A true investment in my home."',
              author: 'James Chen',
              role: 'Architect'
            },
            {
              text: '"Their minimalist aesthetic perfectly captures the essence of modern luxury. Highly recommended."',
              author: 'Emma Rodriguez',
              role: 'Design Enthusiast'
            },
          ].map((testimonial, index) => (
            <div key={index} className="border-t border-gray-300 pt-8">
              <p className="text-lg font-light text-gray-800 mb-8 italic leading-relaxed">{testimonial.text}</p>
              <div>
                <p className="font-light text-black">{testimonial.author}</p>
                <p className="text-sm font-light text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
