import Image from 'next/image';

interface ServiceCardProps {
  image: string;
  title: string;
  subtitle: string;
}

export default function ServiceCard({ image, title, subtitle }: ServiceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-black/80 via-white-900/30 to-black/90 hover:scale-102 transition-transform duration-500">
      <div className="relative h-80 flex items-center justify-center">
        <Image
          src={image}
          alt={title}
          width={420}
          height={340}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition duration-500 scale-100 group-hover:scale-105 rounded-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white text-center flex flex-col items-center">
          <h3 className="text-3xl font-bold mb-2 font-bodoni text-white drop-shadow-xl uppercase tracking-wider">{title}</h3>
          <p className="text-lg md:text-xl text-white font-medium drop-shadow-lg">{subtitle}</p>
        </div>
      </div>
    </div>
  );
} 