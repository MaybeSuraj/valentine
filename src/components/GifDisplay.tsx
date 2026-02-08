"use client";

interface GifDisplayProps {
  gifId: string;
}

export default function GifDisplay({ gifId }: GifDisplayProps) {
  return (
    <div className="gif-container">
      <iframe
        key={gifId}
        src={`https://tenor.com/embed/${gifId}`}
        className="gif-iframe"
        allowFullScreen
      />
      <div className="gif-overlay" />
    </div>
  );
}
