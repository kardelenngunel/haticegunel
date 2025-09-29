import Image from 'next/image';
import Link from 'next/link';
import { aboutContent } from '../lib/aboutContent';
import type { AboutSection } from '../lib/aboutContent';

export default function AboutSection() {
  const section1: AboutSection = aboutContent.section1;
  const section2: AboutSection = aboutContent.section2;

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4 my-5">
        {/* Başlık ve açıklama */}
        <div className="text-center mb-16">
          {section1.title && (
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 font-bodoni drop-shadow-lg">
              {section1.title}
            </h2>
          )}
          {section1.description && (
            <p className="text-2xl text-white max-w-3xl mx-auto font-light mb-8">
              {section1.description}
            </p>
          )}
        </div>

        {/* İlk grid: Fotoğraf sol, yazı sağ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-center mb-20">
          <div className="flex justify-center items-center order-1 lg:order-1 mb-8 lg:mb-0">
            <div className="about-photo-circle transition-all duration-300">
              <Image
                src={section1.photo}
                alt={section1.photoAlt}
                width={420}
                height={420}
                style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: '1rem' }}
                priority
              />
            </div>
          </div>
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full order-2 lg:order-2 mt-8 lg:mt-0">
            <div className="about-title-bg w-full mb-6">
              <Image
                src={section1.bannerImage}
                alt={section1.bannerAlt}
                width={600}
                height={160}
                priority
              />
              <h2 className="text-3xl md:text-4xl font-bold text-white font-bodoni drop-shadow-lg mt-4">
                {section1.bannerTitle}
              </h2>
            </div>
            <Link
              href={section1.buttonLink}
              className="about-btn hover:bg-gray-800 hover:scale-105 text-xl px-8 py-4 rounded-full font-bold bg-white-600 text-white transition-all duration-300 mt-4"
            >
              {section1.buttonText}
            </Link>
          </div>
        </div>

        {/* İkinci grid: Yazı sol, fotoğraf sağ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-center mt-12">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full order-1 lg:order-1 mb-8 lg:mb-0">
            <div className="about-title-bg w-full mb-6">
              <Image
                src={section2.bannerImage}
                alt={section2.bannerAlt}
                width={600}
                height={160}
                priority
              />
              <h2 className="text-3xl md:text-4xl font-bold text-white font-bodoni drop-shadow-lg mt-4">
                {section2.bannerTitle}
              </h2>
            </div>
            <Link
              href={section2.buttonLink}
              className="about-btn hover:bg-gray-800 hover:scale-105 text-xl px-8 py-4 rounded-full font-bold bg-white-600 text-white transition-all duration-300 mt-4"
            >
              {section2.buttonText}
            </Link>
          </div>
          <div className="flex justify-center items-center order-2 lg:order-2 mt-8 lg:mt-0 mb-4 lg:mb-0">
            <Image
              src={section2.photo}
              alt={section2.photoAlt}
              width={600}
              height={400}
              className="w-full h-auto rounded-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
