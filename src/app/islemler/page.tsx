import Header from '../components/Header';
import Footer from '../components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { services } from '../lib/servicesContent';

export default function IslemlerPage() {
  return (
    <>
      <Header />
      <section className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-20">
        <div className="max-w-5xl w-full flex flex-col items-center text-center">
          <h1 className="text-3xl md:text-7xl font-bold mb-6 font-bodoni text-white drop-shadow-lg">HİZMETLERİMİZ</h1>
          <div className="w-24 h-1 bg-white-400 mb-8 mx-auto rounded-full"></div>
          <p className="text-xl md:text-2xl text-white font-light mb-12 max-w-2xl">
            Güzellik ve bakımda en yeni teknolojiler, uzman kadro ve kişiye özel çözümlerle hizmetinizdeyiz. Sizin için özenle seçilmiş uygulamalarımızı keşfedin!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 overflow-hidden w-full mb-12">
            {services.map((service, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-black/80 via-white-900/30 to-black/90 hover:scale-102 transition-transform duration-500">
                <div className="relative h-80 flex items-center justify-center">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={420}
                    height={340}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition duration-500 scale-100 group-hover:scale-105 rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white text-center flex flex-col items-center">
                    <h3 className="text-3xl font-bold mb-2 font-bodoni text-white drop-shadow-xl uppercase tracking-wider">{service.title}</h3>
                    <p className="text-lg md:text-xl text-white font-medium drop-shadow-lg">{service.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row gap-3 items-center justify-center mb-8">
            <Link href="/iletisim" className="about-btn hover:bg-gray-800 hover:scale-105 text-xl px-8 py-4 rounded-full font-bold bg-white-600 text-white transition-all duration-300 shadow-lg">
              Bilgi Al / Randevu
            </Link>
            <a href="https://wa.me/905537363261" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-green-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M20.52 3.48A12.07 12.07 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.18 1.6 6.01L0 24l6.18-1.62A12.13 12.13 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.21-1.25-6.22-3.48-8.52zM12 22c-1.77 0-3.5-.46-5.01-1.33l-.36-.21-3.67.96.98-3.58-.23-.37A9.97 9.97 0 0 1 2 12c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.2-7.8c-.28-.14-1.65-.81-1.9-.9-.25-.09-.43-.14-.61.14-.18.28-.7.9-.86 1.08-.16.18-.32.2-.6.07-.28-.14-1.18-.44-2.25-1.41-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.48.14-.16.18-.28.28-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47-.16-.01-.34-.01-.52-.01-.18 0-.48.07-.73.34-.25.27-.97.95-.97 2.3 0 1.35.99 2.65 1.13 2.83.14.18 1.95 2.98 4.74 4.06.66.28 1.18.45 1.58.58.66.21 1.26.18 1.73.11.53-.08 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.25-.18-.53-.32z"/></svg>
              WhatsApp'tan Hızlı Sor
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
