import Header from '../components/Header';
import Footer from '../components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { productCategories } from "../lib/products"; 

export default function UrunlerPage() {
  return (
    <>
      <Header />
      <section className="min-h-screen bg-black flex flex-col items-center justify-center px-0 py-12 sm:py-20 w-full">
      <div className="w-full max-w-full text-center px-2 sm:px-6 mx-auto">
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 font-bodoni text-white drop-shadow-lg">
            ÜRÜNLER
          </h1>
          <div className="w-20 sm:w-24 h-1 bg-white-400 mb-8 mx-auto rounded-full"></div>
          <p className="text-base sm:text-xl md:text-2xl text-white font-light mb-12 max-w-2xl mx-auto px-2 sm:px-0">
            Cilt bakımınız için özenle seçilmiş profesyonel ürünler. Etkili içerikler ve dermatolojik formüllerle evde de bakım mümkün!
          </p>

          {productCategories.map((category, cIdx) => (
            <div key={cIdx} className="mb-16 sm:mb-20 px-2 sm:px-0">
              <h2 className="text-2xl sm:text-3xl md:text-4xl text-white font-bold mb-6 font-bodoni border-b border-white-500 inline-block pb-2">
                {category.title}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 mt-6 sm:mt-8">
                {category.products.map((product, pIdx) => (
                  <div
                    key={pIdx}
                    className="group relative overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-black/80 via-white-900/30 to-black/90 hover:scale-102 transition-transform duration-500"
                    style={{ willChange: 'transform' }}
                  >
                    <div className="relative h-64 sm:h-72 md:h-80 flex items-center justify-center">
                      <Image
                        src={product.image}
                        alt={product.title}
                        width={420}
                        height={340}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition duration-500 scale-100 group-hover:scale-105 rounded-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white text-center flex flex-col items-center">
                        <h3 className="text-xl sm:text-2xl font-bold mb-1 font-bodoni uppercase tracking-wider">
                          {product.title}
                        </h3>
                        <p className="text-sm sm:text-base md:text-lg font-medium drop-shadow-md">
                          {product.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <Link
            href="/iletisim"
            className="about-btn inline-block mt-4 sm:mt-8 text-lg sm:text-xl px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold bg-white-600 text-white transition-all duration-300 shadow-lg hover:bg-gray-800 hover:scale-105"
          >
            Sipariş / Bilgi Al
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
