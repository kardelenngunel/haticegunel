import { useEffect, useRef, useState } from "react";
import { stats } from "../lib/statsContent";

function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current || hasAnimated) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setHasAnimated(true);
        let start = 0;
        const step = Math.ceil(target / 60);
        const interval = setInterval(() => {
          start += step;
          if (start >= target) {
            setCount(target);
            clearInterval(interval);
          } else {
            setCount(start);
          }
        }, duration / 60);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [target, duration, hasAnimated]);

  return [count, ref] as const;
}

export default function StatsSection() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center overflow-hidden">
          {stats.map((stat, index) => {
            const [count, ref] = useCounter(stat.number, 2000);
            return (
              <div key={index} className="group">
                <div className="relative rounded-2xl p-1 bg-gradient-to-br from-black-600/60 via-black/80 to-gray-800/60 shadow-2xl group-hover:scale-105 transition-transform duration-300">
                  <div className="bg-black/80 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center">
                    <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-br from-white-500 via-purple-700 to-black shadow-lg mb-4 border-4 border-white-400/30">
                      <span className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">{stat.icon}</span>
                    </div>
                    <div
                      ref={ref}
                      className="text-5xl md:text-6xl font-extrabold text-white mb-2 animate-fade-in"
                    >
                      {count}
                    </div>
                    <p className="text-lg md:text-xl text-white/90 font-medium font-bodoni tracking-wide">{stat.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
