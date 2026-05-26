"use client";

import Image from "next/image";
import { useState } from "react";

export function PortraitFrame({
  src,
  alt,
  label,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  label: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className={`relative overflow-hidden rounded-lg border border-black/[0.07] bg-[#efe6da] shadow-[0_24px_80px_rgba(58,41,28,0.12)] ${className}`}
    >
      {!failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 34vw, 92vw"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-[linear-gradient(145deg,#f8efe4,#e7d2c7_48%,#f7f0e8)]">
          <div className="absolute inset-x-8 top-10 h-px bg-black/10" />
          <div className="absolute bottom-0 left-1/2 h-[74%] w-[58%] -translate-x-1/2 rounded-t-full bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(198,96,83,0.2))]" />
          <div className="absolute left-1/2 top-[18%] h-28 w-28 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_45%_35%,#fff7ef,#d9a79b)]" />
        </div>
      )}
      <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/82 px-3 py-1 text-xs font-medium text-[#1b1714] backdrop-blur">
        {label}
      </figcaption>
    </figure>
  );
}
