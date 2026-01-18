import Image from 'next/image';

export default function AboutUs() {
  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative h-96 md:h-screen bg-black text-white flex items-center justify-center px-8">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black to-gray-900 opacity-70"></div>
        <div className="relative z-10 text-center max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">About Our Studio</h1>
          <p className="text-lg md:text-2xl font-light text-gray-300">Crafting spaces that inspire, one piece at a time</p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 md:py-32 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-light text-black mb-8">Our Mission</h2>
              <p className="text-lg md:text-xl font-light text-gray-700 mb-6 leading-relaxed">
                We believe exceptional furniture should be accessible to everyone without compromising on quality, design, or sustainability.
              </p>
              <p className="text-lg md:text-xl font-light text-gray-700 leading-relaxed">
                Our mission is to create timeless pieces that transform spaces into sanctuaries of calm, elegance, and functionality.
              </p>
            </div>
            <div className="h-80 md:h-96 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center rounded-lg">
              <span className="text-gray-500 text-lg font-light">Mission Image</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 md:py-32 px-8 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light text-black mb-16 md:mb-24 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '✨',
                title: 'Excellence',
                description: 'Uncompromising commitment to quality in every detail'
              },
              {
                icon: '🌍',
                title: 'Sustainability',
                description: 'Responsible sourcing and eco-conscious practices'
              },
              {
                icon: '💡',
                title: 'Innovation',
                description: 'Blending timeless design with modern functionality'
              },
              {
                icon: '🤝',
                title: 'Community',
                description: 'Supporting artisans and local craftsmanship worldwide'
              }
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 md:p-10 text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-6">{value.icon}</div>
                <h3 className="text-2xl font-light text-black mb-4">{value.title}</h3>
                <p className="text-lg font-light text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline/History */}
      <section className="py-20 md:py-32 px-8 bg-gradient-to-b from-white to-zinc-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-5xl md:text-6xl font-light text-black mb-4">Our Journey</h2>
            <p className="text-xl font-light text-gray-600">A decade of growth, innovation, and commitment to excellence</p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-black via-gray-400 to-gray-300"></div>
            
            <div className="space-y-12 md:space-y-0">
              {[
                {
                  year: '2015',
                  title: 'The Beginning',
                  description: 'Founded in a small studio with a vision to revolutionize furniture design and make quality accessible.',
                  icon: '🎨'
                },
                {
                  year: '2017',
                  title: 'First Collection',
                  description: 'Launched our signature Minimalist collection, receiving critical acclaim and industry recognition.',
                  icon: '✨'
                },
                {
                  year: '2019',
                  title: 'Global Expansion',
                  description: 'Expanded to 5 countries, partnering with local artisans and craftspeople worldwide.',
                  icon: '🌍'
                },
                {
                  year: '2021',
                  title: 'Sustainability Award',
                  description: 'Recognized for eco-conscious manufacturing and achieving carbon-neutral operations.',
                  icon: '🌱'
                },
                {
                  year: '2023',
                  title: 'Design Excellence',
                  description: 'Won multiple international design awards for innovation, craftsmanship, and aesthetic vision.',
                  icon: '🏆'
                },
                {
                  year: '2024',
                  title: 'Community Impact',
                  description: 'Launched mentorship program supporting 50+ emerging designers and artisans globally.',
                  icon: '🤝'
                }
              ].map((milestone, index) => (
                <div key={index} className={`md:flex ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12 items-center`}>
                  <div className="flex-1">
                    <div className="bg-white rounded-lg p-8 md:p-10 shadow-sm hover:shadow-lg transition-shadow border border-gray-200">
                      <div className="flex items-start gap-4 mb-4">
                        <span className="text-3xl md:text-4xl">{milestone.icon}</span>
                        <span className="text-sm md:text-base font-light text-gray-500 tracking-widest uppercase mt-1">Year {milestone.year}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-light text-black mb-4">{milestone.title}</h3>
                      <p className="text-base md:text-lg font-light text-gray-700 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="hidden md:flex flex-shrink-0 justify-center">
                    <div className="flex items-center justify-center h-24 w-24 rounded-full bg-black text-white border-4 border-white shadow-lg">
                      <span className="text-lg font-light text-center">{milestone.year}</span>
                    </div>
                  </div>
                  
                  <div className="hidden md:block flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-32 px-8 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light text-black mb-16 md:mb-24 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'Alexandra Chen',
                role: 'Creative Director',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'
              },
              {
                name: 'Marcus Johnson',
                role: 'Chief Designer',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
              },
              {
                name: 'Sofia Martinez',
                role: 'Sustainability Lead',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop'
              },
              {
                name: 'James Wilson',
                role: 'Operations Manager',
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop'
              }
            ].map((member, index) => (
              <div key={index} className="text-center group">
                <div className="h-64 md:h-72 bg-gray-300 mb-6 overflow-hidden rounded-lg">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h3 className="text-xl md:text-2xl font-light text-black mb-2">{member.name}</h3>
                <p className="text-lg font-light text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 px-8 bg-black text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light mb-16 md:mb-24 text-center">By The Numbers</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '50K+', label: 'Happy Customers' },
              { number: '200+', label: 'Unique Designs' },
              { number: '15', label: 'Countries' },
              { number: '100%', label: 'Sustainable Materials' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl md:text-5xl font-light mb-3">{stat.number}</p>
                <p className="text-lg md:text-xl font-light text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="py-20 md:py-32 px-8 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light text-black mb-16 md:mb-24 text-center">Our Partners</h2>
          <div className="relative w-full">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white via-white to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white via-white to-transparent z-10"></div>
            
            <div className="flex gap-8 overflow-hidden">
              <style>{`
                @keyframes scroll {
                  0% {
                    transform: translateX(0);
                  }
                  100% {
                    transform: translateX(calc(-50%));
                  }
                }
                .infinite-scroll {
                  animation: scroll 30s linear infinite;
                  display: flex;
                  gap: 2rem;
                }
                .infinite-scroll:hover {
                  animation-play-state: paused;
                }
              `}</style>
              
              <div className="infinite-scroll">
                {[
                  'Design Hub',
                  'Eco Materials',
                  'Global Craft',
                  'Art Institute',
                  'Nature Alliance',
                  'Tech Innovation',
                  'Nordic Design',
                  'Craft Studio',
                  'Sustainable Co.',
                  'Modern Arts',
                  'Design Hub',
                  'Eco Materials',
                  'Global Craft',
                  'Art Institute',
                  'Nature Alliance',
                  'Tech Innovation'
                ].map((partner, index) => (
                  <div key={index} className="flex-shrink-0 h-28 w-48 md:w-56 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center rounded-lg border border-gray-200 hover:border-gray-400 hover:shadow-md transition-all cursor-pointer">
                    <p className="font-light text-gray-700 text-center text-sm md:text-base px-4">{partner}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 md:py-32 px-8 bg-gradient-to-r from-black to-gray-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-light mb-8">Join Our Community</h2>
          <p className="text-lg md:text-xl font-light text-gray-300 mb-10 leading-relaxed">
            Discover how our furniture can transform your space into a sanctuary of elegance and comfort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 md:px-12 py-3 md:py-4 bg-white text-black font-light hover:bg-gray-200 transition-colors">
              Shop Now
            </button>
            <button className="px-8 md:px-12 py-3 md:py-4 border border-white text-white font-light hover:bg-white hover:text-black transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
