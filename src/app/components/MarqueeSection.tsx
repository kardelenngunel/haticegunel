export default function MarqueeSection() {
  const marqueeText = "KENDİNE İYİ BAK | SAÇINA İYİ BAK | CİLDİNE İYİ BAK | FİZİĞİNE İYİ BAK | ";
  return (
    <section className="bg-black py-8 overflow-hidden">
      <div className="marquee">
        <p className="text-4xl md:text-6xl font-bold text-white font-bodoni">
          {marqueeText.repeat(16)}
        </p>
      </div>
    </section>
  );
} 