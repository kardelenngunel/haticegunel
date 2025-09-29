import Header from '../components/Header';
import Footer from '../components/Footer';
import { contactInfos } from '../lib/contactPage';

export default function IletisimPage() {
  return (
    <>
      <Header />
      <section className="min-h-screen bg-black flex flex-col px-2 sm:px-4 py-10 pt-[100px] md:pt-[120px] lg:pt-[140px]">
        <div className="max-w-5xl w-full flex flex-col items-center text-center mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-bodoni text-white drop-shadow-lg">İLETİŞİM</h1>
          <div className="w-16 sm:w-24 h-1 bg-white-400 mb-8 mx-auto rounded-full"></div>
          <div className="w-full grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center">
            {/* Sol: İletişim Bilgileri */}
            <div className="bg-white/10 rounded-2xl p-4 sm:p-6 md:p-8 text-white flex flex-col gap-6 shadow-xl items-center text-center">
              <h2 className="text-2xl font-bold mb-4 font-bodoni text-white text-center">Bize Ulaşın</h2>
              <div className="w-full flex flex-col gap-4 items-center text-center">
                {contactInfos.map(({ label, value, href }, idx) => (
                  <div key={idx} className="text-white text-lg font-medium">
                    <span className="font-bold">{label}:</span>{" "}
                    {href ? (
                      <a href={href} className="hover:underline ml-2 text-white">{value}</a>
                    ) : (
                      <span className="ml-2">{value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            {/* Sağ: Google Maps */}
            <div className="rounded-2xl overflow-hidden shadow-xl bg-white/10 w-full h-[400px] md:h-[600px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3188.890488585876!2d34.885744775694356!3d36.94078407220735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1527dfa433c61ae5%3A0x4816d95fe5bac525!2sBEYAZ%20EVLER!5e0!3m2!1str!2str!4v1726220457692!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps - Beyaz Evler"
              ></iframe>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center items-center w-full max-w-2xl mx-auto">
            <a href="https://wa.me/905537363261" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white px-7 py-4 rounded-full text-lg font-bold shadow-lg transition-all duration-300 w-full sm:w-auto justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M20.52 3.48A12.07 12.07 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.18 1.6 6.01L0 24l6.18-1.62A12.13 12.13 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.21-1.25-6.22-3.48-8.52zM12 22c-1.77 0-3.5-.46-5.01-1.33l-.36-.21-3.67.96.98-3.58-.23-.37A9.97 9.97 0 0 1 2 12c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.2-7.8c-.28-.14-1.65-.81-1.9-.9-.25-.09-.43-.14-.61.14-.18.28-.7.9-.86 1.08-.16.18-.32.2-.6.07-.28-.14-1.18-.44-2.25-1.41-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.48.14-.16.18-.28.28-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47-.16-.01-.34-.01-.52-.01-.18 0-.48.07-.73.34-.25.27-.97.95-.97 2.3 0 1.35.99 2.65 1.13 2.83.14.18 1.95 2.98 4.74 4.06.66.28 1.18.45 1.58.58.66.21 1.26.18 1.73.11.53-.08 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.25-.18-.53-.32z"/></svg>
              WhatsApp ile İletişim
            </a>
            <a href="https://www.instagram.com/haticegunel_healthybeauty/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-white-600 hover:to-purple-700 text-white px-7 py-4 rounded-full text-lg font-bold shadow-lg transition-all duration-300 w-full sm:w-auto justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.241 1.308 3.608.058 1.266.069 1.646.069 4.851s-.011 3.584-.069 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.241 1.246-3.608 1.308-1.266.058-1.646.069-4.85.069s-3.584-.011-4.85-.069c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.241-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.241-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.771.131 4.659.425 3.678 1.406c-.98.98-1.274 2.092-1.334 3.374C2.013 5.668 2 6.077 2 12c0 5.923.013 6.332.072 7.613.06 1.282.354 2.394 1.334 3.374.981.981 2.093 1.274 3.374 1.334C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.281-.06 2.393-.353 3.374-1.334.98-.98 1.274-2.092 1.334-3.374.059-1.281.072-1.69.072-7.613 0-5.923-.013-6.332-.072-7.613-.06-1.282-.354-2.394-1.334-3.374-.981-.981-2.093-1.274-3.374-1.334C15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
              Instagram'dan Mesaj Gönder
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
} 