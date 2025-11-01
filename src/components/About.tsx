export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-zinc-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="md:grid md:grid-cols-2 md:gap-16 md:items-center">
          {/* Title - shows first on mobile */}
          <div className="md:hidden mb-8">
            <div className="h-1 w-16 sm:w-20 bg-blue-500 mb-6"></div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight">
              Over mij
            </h2>
          </div>

          {/* Image - shows second on mobile, first on desktop */}
          <div className="relative mb-8 md:mb-0 md:order-1">
            <div className="aspect-[4/3] overflow-hidden shadow-2xl grayscale-effect">
              <img
                src="/ik wil een foto van een professionele camionette om te gebruiken op mijn website.jpg"
                alt="Stuck&Pro bedrijfswagen"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-zinc-700 text-white p-8 shadow-2xl max-w-xs border-l-4 border-zinc-500">
              <p className="text-4xl font-bold mb-1">10+</p>
              <p className="text-sm font-semibold uppercase">Jaren ervaring</p>
            </div>
          </div>

          {/* Text content - shows third on mobile, second on desktop */}
          <div className="md:order-2">
            {/* Title - shows on desktop only */}
            <div className="hidden md:block">
              <div className="h-1 w-16 sm:w-20 bg-blue-500 mb-6"></div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-6 sm:mb-8 uppercase tracking-tight">
                Over mij
              </h2>
            </div>

            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-gray-400 leading-relaxed">
              <p>
                Bij <span className="font-bold text-white">STUCK&PRO</span> draait alles rond kwaliteit en betrouwbaarheid.
              </p>
              <p>
                Als zelfstandige stukadoor met jaren ervaring zorg ik voor een strakke afwerking bij elke opdracht.
                Mijn camionette vertrekt elke dag met hetzelfde doel: perfectie tot in de kleinste details.
              </p>
              <p>
                Klanten waarderen mijn vakmanschap, stiptheid en nette werkafwerking.
              </p>
            </div>
            <div className="flex justify-center md:justify-start">
              <a
                href="#projects"
                className="inline-block mt-6 sm:mt-10 bg-white hover:bg-gray-100 text-black font-bold px-6 sm:px-8 py-3 sm:py-4 transition-all uppercase tracking-wider shadow-xl text-sm sm:text-base"
              >
                Bekijk realisaties
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
