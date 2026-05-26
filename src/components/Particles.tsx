export function Particles() {
  const particles = Array.from({ length: 30 });
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {particles.map((_, i) => {
        const size = Math.random() * 3 + 1;
        const left = Math.random() * 100;
        const delay = Math.random() * 20;
        const duration = 15 + Math.random() * 15;
        const isBlue = Math.random() > 0.5;
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              bottom: `-10px`,
              background: isBlue ? "oklch(0.6 0.22 260)" : "oklch(0.65 0.25 290)",
              boxShadow: `0 0 ${size * 4}px currentColor`,
              color: isBlue ? "oklch(0.6 0.22 260)" : "oklch(0.65 0.25 290)",
              animation: `particle ${duration}s linear ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}
