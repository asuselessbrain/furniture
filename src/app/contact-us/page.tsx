'use client';

import { useState } from 'react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative h-96 md:h-screen bg-black text-white flex items-center justify-center px-8">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black opacity-70"></div>
        <div className="relative z-10 text-center max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">Get In Touch</h1>
          <p className="text-lg md:text-2xl font-light text-gray-300">We'd love to hear from you. Reach out to us with any questions or inquiries.</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 md:py-32 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '📧',
                title: 'Email',
                content: 'info@luxuryfurniture.com',
                subtext: 'We reply within 24 hours'
              },
              {
                icon: '📞',
                title: 'Phone',
                content: '+1 (555) 123-4567',
                subtext: 'Mon-Fri, 9AM-6PM EST'
              },
              {
                icon: '📍',
                title: 'Address',
                content: '123 Design Street',
                subtext: 'New York, NY 10001, USA'
              }
            ].map((info, index) => (
              <div key={index} className="bg-gradient-to-br from-zinc-50 to-gray-100 rounded-lg p-10 text-center border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-6">{info.icon}</div>
                <h3 className="text-2xl font-light text-black mb-3">{info.title}</h3>
                <p className="text-xl font-light text-gray-800 mb-2">{info.content}</p>
                <p className="text-sm font-light text-gray-600">{info.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 md:py-32 px-8 bg-zinc-50">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-5xl md:text-6xl font-light text-black mb-4">Send us a Message</h2>
            <p className="text-xl font-light text-gray-600">Fill out the form below and we'll get back to you as soon as possible.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 md:p-12">
            {submitted && (
              <div className="mb-8 p-6 bg-green-50 border border-green-300 rounded-lg">
                <p className="text-lg font-light text-green-800">Thank you! We've received your message and will get back to you soon.</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Name */}
              <div>
                <label className="block text-sm font-light text-gray-700 mb-3 uppercase tracking-wide">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 border border-gray-300 rounded-lg font-light text-gray-800 placeholder-gray-500 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                  placeholder="John Doe"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-light text-gray-700 mb-3 uppercase tracking-wide">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 border border-gray-300 rounded-lg font-light text-gray-800 placeholder-gray-500 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Phone */}
              <div>
                <label className="block text-sm font-light text-gray-700 mb-3 uppercase tracking-wide">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-6 py-3 border border-gray-300 rounded-lg font-light text-gray-800 placeholder-gray-500 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-light text-gray-700 mb-3 uppercase tracking-wide">Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 border border-gray-300 rounded-lg font-light text-gray-800 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors bg-white"
                >
                  <option value="">Select a subject</option>
                  <option value="Product Inquiry">Product Inquiry</option>
                  <option value="Order Status">Order Status</option>
                  <option value="Support">Support</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="mb-8">
              <label className="block text-sm font-light text-gray-700 mb-3 uppercase tracking-wide">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-6 py-3 border border-gray-300 rounded-lg font-light text-gray-800 placeholder-gray-500 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors resize-none"
                placeholder="Tell us about your inquiry..."
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full md:w-auto px-12 py-4 bg-black text-white font-light text-lg hover:bg-gray-800 transition-colors rounded-lg uppercase tracking-wide"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 md:py-32 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light text-black mb-16 md:mb-24 text-center">Visit Our Showroom</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-light text-black mb-6">Our Studio</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-light text-gray-600 uppercase tracking-widest mb-2">Address</p>
                  <p className="text-xl font-light text-gray-800">123 Design Street, New York, NY 10001, USA</p>
                </div>
                <div>
                  <p className="text-sm font-light text-gray-600 uppercase tracking-widest mb-2">Hours</p>
                  <p className="text-xl font-light text-gray-800">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p className="text-xl font-light text-gray-800">Saturday: 10:00 AM - 4:00 PM</p>
                  <p className="text-xl font-light text-gray-800">Sunday: Closed</p>
                </div>
                <div>
                  <p className="text-sm font-light text-gray-600 uppercase tracking-widest mb-2">Phone</p>
                  <p className="text-xl font-light text-gray-800">+1 (555) 123-4567</p>
                </div>
              </div>
              <button className="mt-8 px-10 py-3 border border-black text-black font-light hover:bg-black hover:text-white transition-colors rounded-lg uppercase tracking-wide">
                Get Directions
              </button>
            </div>
            <div className="h-96 md:h-full min-h-96 bg-gray-300 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl font-light text-gray-600 mb-4">📍</p>
                <p className="text-gray-700 font-light">Map Integration</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 px-8 bg-zinc-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light text-black mb-16 md:mb-24 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                question: 'What are your shipping options?',
                answer: 'We offer standard and expedited shipping to most locations worldwide. Shipping times and costs will be calculated at checkout based on your location and selected items.'
              },
              {
                question: 'Do you offer international shipping?',
                answer: 'Yes! We ship to over 50 countries. International orders typically take 15-30 business days depending on the destination.'
              },
              {
                question: 'What is your return policy?',
                answer: 'We offer a 30-day return policy for unused items in original condition. Please contact our support team to initiate a return.'
              },
              {
                question: 'Do you offer custom furniture options?',
                answer: 'Yes, we offer customization services for select pieces. Please contact our team at info@luxuryfurniture.com to discuss your specific requirements.'
              },
              {
                question: 'How long does production take?',
                answer: 'Standard items ship within 5-7 business days. Custom orders typically take 4-8 weeks depending on complexity and your specifications.'
              },
              {
                question: 'Do you offer bulk or wholesale pricing?',
                answer: 'Absolutely! We work with interior designers and businesses. Please contact our partnerships team for wholesale inquiries.'
              }
            ].map((faq, index) => (
              <details key={index} className="group bg-white rounded-lg border border-gray-200 p-6 md:p-8 cursor-pointer hover:shadow-md transition-shadow">
                <summary className="flex items-center justify-between text-xl md:text-2xl font-light text-black">
                  {faq.question}
                  <span className="ml-4 text-2xl group-open:rotate-180 transition-transform">+</span>
                </summary>
                <p className="mt-6 text-lg font-light text-gray-700 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Response Time Info */}
      <section className="py-20 md:py-32 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '⚡',
                title: 'Fast Response',
                description: 'We typically respond to inquiries within 24 business hours'
              },
              {
                icon: '💬',
                title: 'Multiple Channels',
                description: 'Reach us via email, phone, or our contact form for your convenience'
              },
              {
                icon: '🎯',
                title: 'Expert Support',
                description: 'Our knowledgeable team is ready to assist with any questions'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-6">{item.icon}</div>
                <h3 className="text-2xl font-light text-black mb-3">{item.title}</h3>
                <p className="text-lg font-light text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-8 bg-black text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-light mb-8">Prefer Real-Time Communication?</h2>
          <p className="text-lg md:text-xl font-light text-gray-300 mb-10">Chat with our support team directly for immediate assistance during business hours.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 md:px-12 py-3 md:py-4 bg-white text-black font-light hover:bg-gray-200 transition-colors rounded-lg uppercase tracking-wide">
              Start Live Chat
            </button>
            <button className="px-8 md:px-12 py-3 md:py-4 border border-white text-white font-light hover:bg-white hover:text-black transition-colors rounded-lg uppercase tracking-wide">
              Schedule Call
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
