"use client";

interface LoveLetterProps {
  onClose: () => void;
  senderName?: string;
  recipientName?: string;
  message?: string;
  hasImages?: boolean;
}

export default function LoveLetter({
  onClose,
  senderName,
  recipientName,
  message,
  hasImages,
}: LoveLetterProps) {
  return (
    <div className="letter-overlay" onClick={onClose}>
      <div className="letter-popup" onClick={(e) => e.stopPropagation()}>
        <div className="letter-card">
          <button type="button" className="letter-close" onClick={onClose}>
            ✕
          </button>
          <span className="letter-stamp">💌</span>

          {recipientName ? (
            <p className="letter-heading">
              Dear {recipientName}, you made my day!
            </p>
          ) : (
            <p className="letter-heading">Yay! You made my day.</p>
          )}

          <div className="letter-divider" />

          {message ? (
            <p className="letter-body">{message}</p>
          ) : (
            <p className="letter-body">
              Let&apos;s celebrate with roses, chocolate, and all the love.
            </p>
          )}

          {senderName ? (
            <p className="letter-sign">Forever yours, {senderName} ♥</p>
          ) : (
            <p className="letter-sign">Forever yours ♥</p>
          )}

          {hasImages && (
            <button type="button" className="letter-next-btn" onClick={onClose}>
              See Our Memories Together 📸
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
