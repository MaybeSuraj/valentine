"use client";

const hearts = Array.from({ length: 14 }, (_, i) => {
  const duration = 8 + (i % 5) * 2;
  return {
    left: `${(i * 7.3 + 3) % 100}%`,
    duration,
    delay: -(((i * 2.7) % duration) + 1),
    size: 16 + (i % 4) * 6,
    emoji: ["💕", "❤️", "💗", "🌹", "🥀", "🌹"][i % 6],
  };
});

const sparkles = Array.from({ length: 18 }, (_, i) => ({
  top: `${(i * 5.7 + 8) % 95}%`,
  left: `${(i * 11.3 + 2) % 96}%`,
  delay: i * 0.7,
}));

export default function BackgroundScene() {
  return (
    <div className="bg-scene" aria-hidden="true">
      <div className="bokeh bokeh-1" />
      <div className="bokeh bokeh-2" />
      <div className="bokeh bokeh-3" />
      <div className="bokeh bokeh-4" />

      {hearts.map((h, i) => (
        <span
          key={i}
          className="floating-heart"
          style={{
            left: h.left,
            fontSize: h.size,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          {h.emoji}
        </span>
      ))}

      {sparkles.map((s, i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            top: s.top,
            left: s.left,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
