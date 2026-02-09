"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface PhotoFrameProps {
  images: string[];
  onSlideshowDone: () => void;
}

/* Scatter layout positions for each count */
function getScatter(index: number, total: number) {
  const angles = [-7, 4, -3, 6];
  const xOffsets =
    total === 1
      ? [0]
      : total === 2
        ? [-70, 70]
        : total === 3
          ? [-100, 10, 100]
          : [-110, -10, 60, 120];
  const yOffsets =
    total === 1
      ? [0]
      : total === 2
        ? [15, -15]
        : total === 3
          ? [20, -25, 15]
          : [10, -25, 20, -10];

  return {
    rotate: angles[index % angles.length],
    x: xOffsets[index] || 0,
    y: yOffsets[index] || 0,
  };
}

const tapeColors = [
  "rgba(255, 182, 193, 0.7)",
  "rgba(255, 218, 185, 0.7)",
  "rgba(221, 160, 221, 0.65)",
  "rgba(176, 224, 230, 0.7)",
];

const tapeRotations = [-18, 15, -12, 20];

interface DragState {
  isDragging: boolean;
  startX: number;
  startY: number;
}

function DraggablePolaroid({
  src,
  index,
  total,
  visible,
  zIndex,
  onBringToFront,
}: {
  src: string;
  index: number;
  total: number;
  visible: boolean;
  zIndex: number;
  onBringToFront: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const scatter = getScatter(index, total);
  const dragState = useRef<DragState>({
    isDragging: false,
    startX: 0,
    startY: 0,
  });
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isLifted, setIsLifted] = useState(false);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      onBringToFront(index);
      const el = ref.current;
      if (!el) return;
      el.setPointerCapture(e.pointerId);
      setIsLifted(true);
      dragState.current = {
        isDragging: true,
        startX: e.clientX - pos.x,
        startY: e.clientY - pos.y,
      };
    },
    [index, onBringToFront, pos.x, pos.y]
  );

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragState.current.isDragging) return;
    setPos({
      x: e.clientX - dragState.current.startX,
      y: e.clientY - dragState.current.startY,
    });
  }, []);

  const handlePointerUp = useCallback(() => {
    dragState.current.isDragging = false;
    setIsLifted(false);
  }, []);

  return (
    <div
      ref={ref}
      className={`polaroid${visible ? " polaroid-visible" : ""}${isLifted ? " polaroid-lifted" : ""}`}
      style={{
        zIndex,
        transform: `translate(${scatter.x + pos.x}px, ${scatter.y + pos.y}px) rotate(${scatter.rotate}deg)${isLifted ? " scale(1.06)" : ""}`,
        animationDelay: `${index * 0.35}s`,
        touchAction: "none",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Washi tape strip */}
      <div
        className="polaroid-tape"
        style={{
          background: tapeColors[index % tapeColors.length],
          transform: `rotate(${tapeRotations[index % tapeRotations.length]}deg)`,
        }}
      />

      <div className="polaroid-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`Memory ${index + 1}`} draggable={false} />
      </div>

      <div className="polaroid-bottom">
        <span className="polaroid-emoji">
          {["💕", "💗", "❤️", "🌹"][index % 4]}
        </span>
      </div>
    </div>
  );
}

export default function PhotoFrame({ images, onSlideshowDone }: PhotoFrameProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showContinue, setShowContinue] = useState(false);
  const [zIndices, setZIndices] = useState<number[]>(() =>
    images.map((_, i) => i + 1)
  );
  const topZ = useRef(images.length + 1);

  // Staggered reveal
  useEffect(() => {
    if (visibleCount >= images.length) {
      const t = setTimeout(() => setShowContinue(true), 800);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisibleCount((c) => c + 1), 450);
    return () => clearTimeout(t);
  }, [visibleCount, images.length]);

  const bringToFront = useCallback((i: number) => {
    setZIndices((prev) => {
      const next = [...prev];
      next[i] = topZ.current++;
      return next;
    });
  }, []);

  if (!images.length) return null;

  return (
    <div className="slideshow-overlay">
      <div className="slideshow-bg" />

      <div className="slideshow-stage">
        <h2 className="slideshow-title">Our Memories Together</h2>

        <div className="polaroid-stack">
          {images.map((src, i) => (
            <DraggablePolaroid
              key={i}
              src={src}
              index={i}
              total={images.length}
              visible={i < visibleCount}
              zIndex={zIndices[i]}
              onBringToFront={bringToFront}
            />
          ))}
        </div>

        <p className="slideshow-hint">
          {showContinue
            ? ""
            : visibleCount > 0
              ? "drag the photos around..."
              : ""}
        </p>

        {showContinue && (
          <button
            type="button"
            onClick={onSlideshowDone}
            className="slideshow-continue"
          >
            Continue to your Valentine 💌
          </button>
        )}
      </div>
    </div>
  );
}
