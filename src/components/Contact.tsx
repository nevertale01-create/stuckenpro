import { useState } from 'react';
import { Phone, Mail, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 bg-zinc-900">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <div className="h-1 w-20 bg-zinc-600 mb-6"></div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 uppercase tracking-tight">
            Contact
          </h2>
          <p className="text-xl text-gray-400">
            Neem contact op voor een vrijblijvende offerte
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wide">
                  Naam *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-3 sm:py-4 bg-zinc-800 border-l-4 border-zinc-600 text-white outline-none focus:bg-zinc-700 transition-all text-sm sm:text-base"
                  placeholder="Uw naam"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wide">
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-3 sm:py-4 bg-zinc-800 border-l-4 border-zinc-600 text-white outline-none focus:bg-zinc-700 transition-all text-sm sm:text-base"
                  placeholder="uw.email@voorbeeld.be"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wide">
                  Telefoonnummer
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-3 sm:py-4 bg-zinc-800 border-l-4 border-zinc-600 text-white outline-none focus:bg-zinc-700 transition-all text-sm sm:text-base"
                  placeholder="+32 4XX XX XX XX"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wide">
                  Bericht *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-3 sm:px-4 py-3 sm:py-4 bg-zinc-800 border-l-4 border-zinc-600 text-white outline-none focus:bg-zinc-700 transition-all resize-none text-sm sm:text-base"
                  placeholder="Beschrijf uw project..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white hover:bg-gray-100 text-black font-bold px-6 py-4 transition-all flex items-center justify-center uppercase tracking-wider shadow-xl"
              >
                <Send className="w-5 h-5 mr-2" />
                Verstuur bericht
              </button>
            </form>

            <div className="mt-10 space-y-4">
              <a
                href="tel:+3204XXXXXXXX"
                className="flex items-center text-blue-400 hover:text-blue-300 transition-colors"
              >
                <Phone className="w-5 h-5 mr-3" />
                <span className="font-bold">+32 4XX XX XX XX</span>
              </a>
              <a
                href="mailto:info@stuckpro.be"
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5 mr-3" />
                <span className="font-bold">info@stuckpro.be</span>
              </a>
            </div>
          </div>

          <div>
            <div className="h-full min-h-[500px] overflow-hidden shadow-2xl grayscale">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2508.123!2d4.402464!3d51.219448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDEzJzEwLjAiTiA0wrAyNCcwOC45IkU!5e0!3m2!1sen!2sbe!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Stuck&Pro locatie"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
