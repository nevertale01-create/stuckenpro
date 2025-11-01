import { Home, Building2, Layers, Wrench } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Binnenpleisterwerken',
    description: 'Professionele afwerking van wanden en plafonds voor een strak en glad resultaat.',
  },
  {
    icon: Building2,
    title: 'Buitenpleisterwerken',
    description: 'Duurzame gevelafwerking die uw gebouw beschermt tegen weersinvloeden.',
  },
  {
    icon: Layers,
    title: 'Gyproc & afwerking',
    description: 'Vakkundige plaatsing van gipsplaten en perfecte afwerking voor een moderne look.',
  },
  {
    icon: Wrench,
    title: 'Renovatie & herstellingen',
    description: 'Herstel van scheuren, vochtschade en andere gebreken met oog voor detail.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-black">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-12 sm:mb-16">
          <div className="h-1 w-16 sm:w-20 bg-zinc-600 mb-6"></div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4 uppercase tracking-tight">
            Diensten
          </h2>
          <p className="text-base sm:text-xl text-gray-400">
            Professioneel stucwerk voor elk project
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-zinc-900 p-6 sm:p-8 hover:bg-zinc-800 transition-all duration-300 border-l-4 border-zinc-600 group"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-zinc-800 group-hover:bg-zinc-700 text-gray-400 group-hover:text-white p-3 sm:p-4 transition-all flex-shrink-0">
                  <service.icon className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3 uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
