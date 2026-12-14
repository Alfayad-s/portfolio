"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const ROTATE_MS = 5000;

export default function ProfilePortrait({ photos }) {
  const list = photos?.length ? photos : ["/profile.png"];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (list.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % list.length);
    }, ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [list.length, paused]);

  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-full shadow-[0_24px_40px_-24px_rgba(0,0,0,0.55)] ring-[5px] ring-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {list.map((src, photoIndex) => (
        <Image
          key={src}
          src={src}
          alt="Alfayad Shameer"
          aria-hidden={photoIndex !== index}
          fill
          priority={photoIndex === 0}
          sizes="(min-width: 1536px) 246px, (min-width: 1280px) 222px, (min-width: 1024px) 194px, 122px"
          className={`object-cover object-[center_30%] transition-opacity duration-700 ${
            photoIndex === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
