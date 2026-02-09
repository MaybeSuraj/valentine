"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import BackgroundScene from "./BackgroundScene";
import GifDisplay from "./GifDisplay";
import LoveLetter from "./LoveLetter";
import PhotoFrame from "./PhotoFrame";

const noMessages = [
  "No",
  "I will buy you some chocolates, please don't say no.",
  "Pretty please? I will bring flowers too.",
  "Just say yes and we can celebrate together!",
  "Don't break my heart, say yes?",
  "Ok ok, last try... will you be my valentine?",
  "Every time you say no, a teddy bear loses a hug.",
  "Imagine us eating ice cream together—just say yes!",
  "You know you'll smile if you say yes 😇",
  "If you say no, who will be my Valentine dance partner?",
  "Statistically, people who say yes are 78% happier. Source: my heart.",
  "I made this whole website for you—doesn't that deserve a yes?",
  "Are you sure? Roses are red, violets are blue, I'd be so happy, to be with you!",
  "Is that your final answer? I can wait... 😘",
];

const noGifIds = ["25041153", "6470473791690227657", "14013811"];
const yesGifId = "22536058";
const defaultGifId = "10645915037591327628";

export interface ValentineData {
  senderName?: string;
  recipientName?: string;
  message?: string;
  images?: string[];
}

interface ValentineContentProps {
  data?: ValentineData;
}

export default function ValentineContent({ data }: ValentineContentProps) {
  const [noCount, setNoCount] = useState(0);
  const [yesClicked, setYesClicked] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [noPos, setNoPos] = useState<{ top: number; left: number } | null>(
    null
  );

  const images = data?.images || [];
  const [showSlideshow, setShowSlideshow] = useState(false);

  // Crying sound audio ref
  const cryingAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/crying-sound.mp3");
    audio.loop = true;
    cryingAudioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const noText = useMemo(
    () => noMessages[Math.min(noCount, noMessages.length - 1)],
    [noCount]
  );

  const currentGifId = yesClicked
    ? yesGifId
    : noCount > 0
      ? noGifIds[(noCount - 1) % noGifIds.length]
      : defaultGifId;

  const recipientName = data?.recipientName;
  const senderName = data?.senderName;

  const handleYes = () => {
    setYesClicked(true);
    setShowLetter(true);

    // Stop crying sound
    if (cryingAudioRef.current) {
      cryingAudioRef.current.pause();
      cryingAudioRef.current.currentTime = 0;
    }

    confetti({
      particleCount: 160,
      spread: 70,
      origin: { y: 0.6 },
    });
    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 120,
        origin: { y: 0.3 },
      });
    }, 200);

    const emojis = ["🌹", "❤️", "💕", "💗", "🩷", "🌷", "💐", "🥀", "💖", "♥️"];
    const showerDuration = 4000;
    const end = Date.now() + showerDuration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 50,
        origin: { x: 0, y: 0 },
        gravity: 0.6,
        scalar: 1.4,
        drift: 0.5,
        ticks: 300,
        shapes: ["circle"],
        colors: ["#fb7185", "#f472b6", "#e11d48", "#be123c", "#fda4af", "#fecdd3"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 50,
        origin: { x: 1, y: 0 },
        gravity: 0.6,
        scalar: 1.4,
        drift: -0.5,
        ticks: 300,
        shapes: ["circle"],
        colors: ["#fb7185", "#f472b6", "#e11d48", "#be123c", "#fda4af", "#fecdd3"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    setTimeout(frame, 400);

    const container = document.createElement("div");
    container.className = "emoji-shower";
    document.body.appendChild(container);

    for (let i = 0; i < 40; i++) {
      const span = document.createElement("span");
      span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      span.className = "shower-emoji";
      span.style.left = `${Math.random() * 100}%`;
      span.style.animationDuration = `${2 + Math.random() * 2}s`;
      span.style.animationDelay = `${Math.random() * 3}s`;
      span.style.fontSize = `${20 + Math.random() * 20}px`;
      container.appendChild(span);
    }

    setTimeout(() => container.remove(), 6000);
  };

  const handleNo = useCallback(() => {
    setNoCount((count) => count + 1);
    setNoPos({
      top: Math.random() * 70 + 10,
      left: Math.random() * 70 + 10,
    });
    // Start crying sound on loop
    if (cryingAudioRef.current && cryingAudioRef.current.paused) {
      cryingAudioRef.current.play().catch(() => {});
    }
  }, []);

  const handleLetterClose = useCallback(() => {
    setShowLetter(false);
    // If there are images, transition to the memories slideshow
    if (images.length > 0) {
      setShowSlideshow(true);
    }
  }, [images.length]);

  /* ---- MEMORIES SLIDESHOW (after letter is closed) ---- */
  if (showSlideshow) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-linear-to-b from-[#ffe4ec] via-[#ffd6e0] to-[#ffc2d1] text-rose-950">
        <BackgroundScene />
        <PhotoFrame
          images={images}
          onSlideshowDone={() => setShowSlideshow(false)}
        />
      </div>
    );
  }

  /* ---- MAIN VALENTINE PHASE ---- */
  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-b from-[#ffe4ec] via-[#ffd6e0] to-[#ffc2d1] text-rose-950">
      <BackgroundScene />

      <main className={`relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 py-12 text-center${yesClicked && !showLetter ? " valentine-main-enter" : ""}`}>
        <GifDisplay gifId={currentGifId} />

        {yesClicked ? (
          <>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              {recipientName
                ? `${recipientName}, you are my valentine!`
                : "You are my valentine!"}
            </h1>
            <p className="mt-3 max-w-xl text-base text-rose-700 sm:text-lg">
              Thank you for making my heart so happy. This is going to be the
              best Valentine&apos;s ever!
            </p>
          </>
        ) : (
          <>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              {recipientName
                ? `${recipientName}, will you be my valentine?`
                : "Will you be my valentine?"}
            </h1>
            <p className="mt-3 max-w-xl text-base text-rose-700 sm:text-lg">
              {senderName
                ? `${senderName} has something special to ask you...`
                : "Love is in the air. Say yes and make this Valentine's extra special."}
            </p>
          </>
        )}

        {!yesClicked && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleYes}
              className="rounded-full bg-rose-500 px-8 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
            >
              Yes
            </button>

            {!noPos && (
              <button
                type="button"
                onClick={handleNo}
                className="rounded-full border border-rose-300 bg-white px-6 py-3 text-sm font-semibold text-rose-700 shadow-sm transition hover:border-rose-400 hover:text-rose-800"
              >
                {noText}
              </button>
            )}
          </div>
        )}

        {noPos && !yesClicked && (
          <button
            type="button"
            onClick={handleNo}
            style={{ top: `${noPos.top}%`, left: `${noPos.left}%` }}
            className="fixed z-50 rounded-full border border-rose-300 bg-white px-6 py-3 text-sm font-semibold text-rose-700 shadow-lg transition-all duration-300 hover:border-rose-400 hover:text-rose-800"
          >
            {noText}
          </button>
        )}
      </main>

      {showLetter && (
        <LoveLetter
          onClose={handleLetterClose}
          senderName={data?.senderName}
          recipientName={data?.recipientName}
          message={data?.message}
          hasImages={images.length > 0}
        />
      )}
    </div>
  );
}
