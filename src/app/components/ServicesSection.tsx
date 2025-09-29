import ServiceCard from '../ServiceCard';
import { services, servicesIntroText } from '../lib/servicesContent';

export default function ServicesSection() {
  return (
    <section className="py-20 bg-black" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-7xl font-bold text-white mb-6 font-bodoni drop-shadow-lg">HİZMETLERİMİZ</h2>
          <p className="text-2xl text-white max-w-3xl mx-auto font-light mb-8">{servicesIntroText}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 overflow-hidden">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              image={service.image}
              title={service.title}
              subtitle={service.subtitle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
