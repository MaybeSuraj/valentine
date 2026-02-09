"use client";

import { useEffect, useState } from "react";
import Loader from "@/components/Loader";
import ValentineContent, { type ValentineData } from "@/components/ValentineContent";

const allGifIds = [
  "10645915037591327628", // default
  "22536058",             // yes
  "25041153",             // no 1
  "6470473791690227657",  // no 2
  "14013811",             // no 3
];

interface Props {
  data: ValentineData;
}

export default function ValentineDynamic({ data }: Props) {
  const [loading, setLoading] = useState(true);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    let count = 0;
    let gifsReady = false;
    let minTimeReady = false;
    const total = allGifIds.length;

    const tryFinish = () => {
      if (gifsReady && minTimeReady) {
        setLoading(false);
      }
    };

    const minTimer = setTimeout(() => {
      minTimeReady = true;
      tryFinish();
    }, 3000);

    allGifIds.forEach((id) => {
      const iframe = document.createElement("iframe");
      iframe.src = `https://tenor.com/embed/${id}`;
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "none";
      iframe.style.position = "absolute";
      iframe.style.opacity = "0";
      iframe.style.pointerEvents = "none";
      document.body.appendChild(iframe);

      iframe.onload = () => {
        count++;
        setLoadedCount(count);
        if (count >= total) {
          gifsReady = true;
          tryFinish();
        }
      };
    });

    const fallback = setTimeout(() => setLoading(false), 8000);
    return () => {
      clearTimeout(minTimer);
      clearTimeout(fallback);
    };
  }, []);

  if (loading) {
    return (
      <Loader loadedCount={loadedCount} totalCount={allGifIds.length} />
    );
  }

  return (
    <>
      <ValentineContent data={data} />
      <a
        href="/create"
        className="fixed top-6 right-6 z-50 rounded-full bg-white/90 px-5 py-2.5 text-sm font-semibold text-rose-600 shadow-lg ring-1 ring-rose-200 backdrop-blur-sm transition hover:bg-white hover:text-rose-700 hover:shadow-xl"
      >
        Create Your Own 💝
      </a>
    </>
  );
}
