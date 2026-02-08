"use client";

const emojiPool = ["❤️", "🌹", "💗", "🌷", "💕", "💖", "🥀", "💐", "🩷", "♥️", "💘", "🌺"];

// simple seeded pseudo-random so values are stable across renders
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

const floatingEmojis = Array.from({ length: 30 }, (_, i) => ({
  emoji: emojiPool[Math.floor(seededRandom(i + 1) * emojiPool.length)],
  left: `${seededRandom(i * 7 + 3) * 90 + 2}%`,
  delay: `${seededRandom(i * 13 + 5) * 2.8}s`,
  duration: `${2.2 + seededRandom(i * 11 + 9) * 1.8}s`,
  size: 22 + Math.floor(seededRandom(i * 17 + 2) * 26),
}));

interface LoaderProps {
  loadedCount: number;
  totalCount: number;
}

export default function Loader({ loadedCount, totalCount }: LoaderProps) {
  const progress = Math.round((loadedCount / totalCount) * 100);

  return (
    <div className="loader-screen">
      {/* floating hearts & roses in background */}
      {floatingEmojis.map((item, i) => (
        <span
          key={i}
          className="loader-float-emoji"
          style={{
            left: item.left,
            fontSize: item.size,
            animationDuration: item.duration,
            animationDelay: item.delay,
          }}
        >
          {item.emoji}
        </span>
      ))}

      {/* animated SVG heart */}
      <div className="loader-heart-svg-wrap">
        <svg
          className="loader-heart-svg"
          viewBox="0 0 120 110"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* glow filter */}
          <defs>
            <filter id="heart-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* heart that draws itself */}
          <path
            className="heart-draw"
            d="M60 95 C25 70, -5 40, 15 20 C30 5, 50 5, 60 25 C70 5, 90 5, 105 20 C125 40, 95 70, 60 95Z"
            fill="none"
            stroke="#fb7185"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#heart-glow)"
          />

          {/* filled heart that fades in */}
          <path
            className="heart-fill"
            d="M60 95 C25 70, -5 40, 15 20 C30 5, 50 5, 60 25 C70 5, 90 5, 105 20 C125 40, 95 70, 60 95Z"
            fill="url(#heart-gradient)"
          />

          <defs>
            <linearGradient id="heart-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <p className="loader-text">Preparing something special for you...</p>

      {/* progress bar */}
      <div className="loader-bar-track">
        <div
          className="loader-bar-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="loader-percent">{progress}%</p>
    </div>
  );
}
