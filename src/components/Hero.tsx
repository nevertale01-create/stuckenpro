import { Star } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center grayscale-effect"
      style={{
        backgroundImage: `url('/ik wil een foto voor op mijn website in de hero sectie. dit is voor een stukadoor. geef mij enkel de foto zonder tekst noch lijnen.jpg')`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-zinc-900/70 to-black/80"></div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center text-white">
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight uppercase tracking-tight text-shadow">
          STUCK&PRO
        </h1>

        <div className="h-1 w-24 sm:w-32 bg-blue-500 mb-6 mx-auto"></div>

        <p className="text-lg sm:text-2xl md:text-3xl mb-8 text-gray-300 font-light tracking-wide uppercase">
          Pleister- en Renovatiewerken
        </p>

        <div className="flex flex-wrap items-center justify-center mb-8 gap-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-sm sm:text-lg font-semibold text-gray-300">
            13 Reviews – 5.0/5
          </span>
        </div>

        <div className="flex justify-center">
          <a
            href="#contact"
            className="inline-block bg-white hover:bg-gray-100 text-black font-bold px-6 sm:px-10 py-3 sm:py-4 transition-all transform hover:scale-105 text-base sm:text-lg uppercase tracking-wider shadow-2xl"
          >
            Vraag offerte aan
          </a>
        </div>
      </div>
    </section>
  );
}
