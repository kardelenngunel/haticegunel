import { useState, useEffect } from "react";
import Image from "next/image";
import { heroContent } from "../lib/heroContent";

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { images, title, subtitle, description, buttonText, buttonLink } = heroContent;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Slide Transition Slider */}
      <div className="absolute inset-0 w-full h-full">
        {images.map((img, idx) => {
          let position = "";
          if (idx === currentImageIndex) position = "translate-x-0 z-20";
          else if (
            idx === (currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1)
          )
            position = "-translate-x-full z-10";
          else position = "translate-x-full z-0";
          return (
            <Image
              key={idx}
              src={img}
              alt={`Slider Image ${idx + 1}`}
              width={1920}
              height={1080}
              className={`w-full h-full object-cover absolute top-0 left-0 transition-transform duration-700 ease-in-out ${position}`}
              priority={idx === 0}
              style={{ objectFit: "cover" }}
            />
          );
        })}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      {/* Sabit yazı ve butonlar */}
      <div className="absolute inset-0 flex items-center justify-center w-full h-full z-50">
        <div className="flex flex-col items-center text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 font-bodoni bg-gradient-to-r from-white to-white-200 bg-clip-text">
            {title}
          </h1>
          <h2 className="text-4xl md:text-6xl font-light mb-8 font-bodoni text-white-200">
            {subtitle}
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 font-light">
            {description}
          </p>
          <a
            href={buttonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black text-white px-8 py-4 rounded-full text-lg font-medium hover:from-white-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl animate-bounce-slow hover:bg-black-80"
          >
            {buttonText}
          </a>
        </div>
      </div>
    </section>
  );
}
