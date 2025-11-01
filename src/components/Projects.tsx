const projects = [
  {
    image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Moderne nieuwbouw',
  },
  {
    image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Gevelrenovatie',
  },
  {
    image: 'https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Interieur afwerking',
  },
  {
    image: 'https://images.pexels.com/photos/1095814/pexels-photo-1095814.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Gyproc plaatsing',
  },
  {
    image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Plafond afwerking',
  },
  {
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Complete renovatie',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24 bg-zinc-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-12 sm:mb-16">
          <div className="h-1 w-16 sm:w-20 bg-zinc-600 mb-6"></div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4 uppercase tracking-tight">
            Realisaties
          </h2>
          <p className="text-base sm:text-xl text-gray-400">
            Een greep uit afgewerkte projecten
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden aspect-[4/3] cursor-pointer grayscale hover:grayscale-0 transition-all duration-500"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 sm:p-6 text-white w-full border-l-4 border-zinc-600">
                  <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide">{project.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 flex justify-center md:justify-start">
          <button className="bg-white hover:bg-gray-100 text-black font-bold px-6 sm:px-8 py-3 sm:py-4 transition-all uppercase tracking-wider shadow-xl text-sm sm:text-base">
            Bekijk meer projecten
          </button>
        </div>
      </div>
    </section>
  );
}
