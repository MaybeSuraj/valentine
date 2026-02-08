"use client";

interface LoveLetterProps {
  onClose: () => void;
}

export default function LoveLetter({ onClose }: LoveLetterProps) {
  return (
    <div className="letter-overlay" onClick={onClose}>
      <div className="letter-popup" onClick={(e) => e.stopPropagation()}>
        <div className="letter-card">
          <button type="button" className="letter-close" onClick={onClose}>
            ✕
          </button>
          <span className="letter-stamp">💌</span>
          <p className="letter-heading">Yay! You made my day.</p>
          <div className="letter-divider" />
          <p className="letter-body">
            Let&apos;s celebrate with roses, chocolate, and all the love.
          </p>
          <p className="letter-sign">Forever yours ♥</p>
        </div>
      </div>
    </div>
  );
}
