import Header from '../components/Header';
import Footer from '../components/Footer';
import Image from 'next/image';

import { aboutPageContent } from '../lib/aboutPageContent';

export default function HakkimizdaPage() {
  const {
    missionTitle,
    missionText,
    aboutTitle,
    aboutText,
    whyUsTitle,
    whyUsList,
    images,
  } = aboutPageContent;

  return (
    <>
      <Header />
      <section className="min-h-screen bg-black flex flex-col px-2 sm:px-4 py-10 pt-[100px] md:pt-[120px] lg:pt-[140px]">
        <div className="max-w-5xl w-full flex flex-col lg:flex-row items-center gap-10 mx-auto">
          {/* Görsel */}
<div className="w-full lg:w-1/2 flex flex-wrap justify-center gap-6 mb-8 lg:mb-0">
  {images.map((img, idx) => (
    <Image
      key={idx}
      src={img.src}
      alt={img.alt}
      width={400}
      height={400}
      className="rounded-2xl shadow-2xl object-cover w-64 sm:w-80 md:w-96 lg:w-[300px] max-h-80 sm:max-h-96 md:max-h-[400px]"
      priority={idx === 0} // sadece ilk resim öncelikli yüklensin
    />
  ))}
</div>

          {/* İçerik */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-bodoni text-white drop-shadow-lg">
              {missionTitle}
            </h1>
            <div className="w-16 sm:w-24 h-1 bg-white-400 mb-8 mx-auto lg:mx-0 rounded-full"></div>
            <p className="text-lg sm:text-xl md:text-2xl text-white font-light mb-8 max-w-xl">
              {missionText}
            </p>
            <h2 className="text-2xl font-bold mb-4 font-bodoni text-white text-center lg:text-left">
              {aboutTitle}
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-white font-light mb-8 max-w-xl">
              {aboutText}
            </p>
            <div className="bg-white/10 rounded-3xl p-8 sm:p-10 mt-10 max-w-2xl mx-auto text-white text-left">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 font-bodoni text-white text-center sm:text-left">
                {whyUsTitle}
              </h2>
            <ul className="list-disc list-inside space-y-4 text-lg sm:text-xl md:text-2xl">
              {whyUsList.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        dd</div>
        </div>
      </section>
      <Footer />
    </>
  );
}
