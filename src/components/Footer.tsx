import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 border-t-4 border-zinc-700">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <img
              src="/Design Agency Logo Stuck & Pro with Contrasting Colors.png"
              alt="Stuck&Pro Logo"
              className="h-20 w-auto mb-4"
            />
            <p className="text-gray-500 mb-4 uppercase text-sm tracking-wide">
              Pleister- en renovatiewerken
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wide">Contactgegevens</h3>
            <div className="space-y-3">
              <a
                href="tel:+3204XXXXXXXX"
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                +32 4XX XX XX XX
              </a>
              <a
                href="mailto:info@stuckpro.be"
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 mr-2" />
                info@stuckpro.be
              </a>
              <div className="flex items-start text-gray-400">
                <MapPin className="w-4 h-4 mr-2 mt-1" />
                <span>België</span>
              </div>
              <p className="text-gray-500 text-sm">BTW: BE0XXX.XXX.XXX</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wide">Volg ons</h3>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-zinc-900 hover:bg-zinc-700 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-zinc-900 hover:bg-zinc-700 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2025 STUCK&PRO – Alle rechten voorbehouden</p>
        </div>
      </div>
    </footer>
  );
}
