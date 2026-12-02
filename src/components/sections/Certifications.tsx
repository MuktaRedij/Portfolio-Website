import { useEffect, useState, useRef } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

type Certification = {
  title: string;
  issuer: string;
  link: string;
};

const certs: Certification[] = [
  { 
    title: "Generative AI Literacy", 
    issuer: "NASSCOM FutureSkills Prime",
    link: "https://drive.google.com/file/d/16bSlI-jnhM4q34BSu4D77D5PzYlL3lU0/view?usp=sharing"
  },
  { 
    title: "Introduction to Artificial Intelligence", 
    issuer: "SimpliLearn",
    link: "https://drive.google.com/file/d/1jAmQs9jXlzwND8GaCiIANCuNqzj_aWU_/view?usp=sharing"
  },
  { 
    title: "Microwave Satellite Data Processing", 
    issuer: "IIT Bombay",
    link: "https://drive.google.com/file/d/1tfcHPTXzFqSKwMrdA3hJNugRED1dHzs0/view?usp=sharing"
  },
  { 
    title: "SQL Advanced", 
    issuer: "HackerRank",
    link: "https://drive.google.com/file/d/15OSElgzPr2f9aRF6DdKQRfzcfHmUH8P4/view?usp=sharing"
  },
  { 
    title: "Software Engineering", 
    issuer: "HackerRank",
    link: "https://drive.google.com/file/d/1IP_FE4AtCGjuiOjsHP-ebtR0QKxbgUXf/view?usp=sharing"
  },
];

export function Certifications() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, certs.length - cardsPerView);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.changedTouches.length > 0) {
      touchEndX.current = e.changedTouches[0].clientX;
      const diff = touchStartX.current - touchEndX.current;
      if (diff > 50) handleNext();
      if (diff < -50) handlePrev();
    }
  };
  return (
    <section id="certifications" className="relative py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Credentials" title="Certifications" />
        
        <div className="relative px-4">
          {/* Carousel Container */}
          <div
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex gap-6 transition-transform duration-500 ease-out px-16"
              style={{
                transform: `translateX(-${currentIndex * (100 / cardsPerView + (6 / (cardsPerView * 400)))}%)`,
              }}
            >
              {certs.map((c, idx) => {
                const isActive = idx === currentIndex;
                
                return (
                  <div
                    key={c.title}
                    className={`group relative rounded-2xl overflow-hidden flex flex-col transition-all duration-500 shrink-0 border border-white/10 backdrop-blur-xl hover:-translate-y-1 hover:border-primary/30
                      ${
                        isActive
                          ? "bg-background/35 opacity-100 scale-100"
                          : "bg-background/25 opacity-75 scale-95"
                      }`}
                    style={{
                      width: `calc((100vw - 128px - ${(cardsPerView - 1) * 24}px) / ${cardsPerView})`,
                      maxWidth: `calc((100% * ${cardsPerView}) / ${cardsPerView} - ${(cardsPerView - 1) * 6}px / ${cardsPerView})`,
                    }}
                  >
                    {/* animated gradient border */}
                    <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-10 group-hover:opacity-40 transition-opacity duration-500 bg-[conic-gradient(from_0deg,oklch(0.65_0.25_290/0.6),oklch(0.7_0.2_240/0.6),oklch(0.65_0.25_290/0.6))] [mask:linear-gradient(#000,#000)_content-box,linear-gradient(#000,#000)] [mask-composite:exclude] p-px" />
                    
                    <div className="p-6 flex-1 flex flex-col space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <BadgeCheck className="w-5 h-5 text-primary" />
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-base font-semibold leading-snug text-foreground mb-2">
                          {c.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">{c.issuer}</p>
                      </div>
                      
                      <div className="flex-1" />
                      
                      <a
                        href={c.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-full text-xs font-medium border border-primary/20 bg-primary/10 text-primary hover:bg-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        View Certificate
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-20 p-2.5 rounded-full bg-background/40 backdrop-blur-md transition-all duration-300 hover:bg-background/60 hover:shadow-[0_0_12px_oklch(0.65_0.25_290/0.3)] hover:scale-105 disabled:opacity-20 disabled:cursor-not-allowed border border-white/5 hover:border-primary/20"
            aria-label="Previous certification"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-20 p-2.5 rounded-full bg-background/40 backdrop-blur-md transition-all duration-300 hover:bg-background/60 hover:shadow-[0_0_12px_oklch(0.65_0.25_290/0.3)] hover:scale-105 disabled:opacity-20 disabled:cursor-not-allowed border border-white/5 hover:border-primary/20"
            aria-label="Next certification"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "w-6 bg-gradient-to-r from-primary to-accent shadow-[0_0_10px_oklch(0.65_0.25_290/0.35)]"
                    : "w-2 bg-secondary hover:bg-primary/50"
                }`}
                aria-label={`Go to certification ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* View All Certifications Button */}
        <div className="flex justify-center mt-10">
          <a
            href="https://drive.google.com/drive/folders/1PrPgzaRLGx-vVdeCsd91x4b2qY8crPX6?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium text-sm shadow-[0_0_30px_oklch(0.65_0.25_290/0.5)] hover:shadow-[0_0_50px_oklch(0.65_0.25_290/0.7)] transition-all hover:scale-[1.02]"
          >
            View All Certifications
          </a>
        </div>
      </div>
    </section>
  );
}
