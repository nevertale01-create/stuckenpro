import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#hero' },
    { label: 'Over mij', href: '#about' },
    { label: 'Diensten', href: '#services' },
    { label: 'Realisaties', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-zinc-900 shadow-2xl py-2' : 'bg-zinc-900/95 py-3'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <a href="#hero" className="flex items-center">
            <img
              src="/Design Agency Logo Stuck & Pro with Contrasting Colors.png"
              alt="Stuck&Pro Logo"
              className="h-20 w-auto"
            />
          </a>

          <div className="hidden lg:flex flex-col items-end gap-3">
            <div className="flex items-center gap-6">
              <a
                href="tel:+3204XXXXXXXX"
                className="flex items-center text-blue-400 hover:text-blue-300 transition-colors text-sm"
              >
                <Phone className="w-4 h-4 mr-2" />
                <span className="font-semibold">+32 4XX XX XX XX</span>
              </a>
              <a
                href="mailto:info@stuckpro.be"
                className="flex items-center text-gray-300 hover:text-white transition-colors text-sm"
              >
                <Mail className="w-4 h-4 mr-2" />
                <span className="font-medium">info@stuckpro.be</span>
              </a>
            </div>

            <div className="flex items-center gap-6">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-gray-300 hover:text-white font-medium transition-colors uppercase text-sm tracking-wide"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-gray-300 p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-zinc-800 pt-4">
            <div className="flex flex-col space-y-4">
              <a
                href="tel:+3204XXXXXXXX"
                className="flex items-center text-blue-400 hover:text-blue-300 transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                <span className="font-semibold">+32 4XX XX XX XX</span>
              </a>
              <a
                href="mailto:info@stuckpro.be"
                className="flex items-center text-gray-300 hover:text-white transition-colors pb-4 border-b border-zinc-800"
              >
                <Mail className="w-4 h-4 mr-2" />
                <span className="font-medium">info@stuckpro.be</span>
              </a>
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-300 hover:text-white font-medium transition-colors uppercase text-sm"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
