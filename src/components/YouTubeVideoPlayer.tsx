"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { Lang } from "@/i18n/config";
import { t } from "@/i18n/ui";

interface YouTubeVideoPlayerProps {
  videoId?: string;
  startTime?: number;
  title?: string;
  lang?: Lang;
}

export default function YouTubeVideoPlayer({
  videoId = "OKuEhhY_63M",
  startTime = 0,
  title = "Интервью: Здоровье, омоложение и нано-космецевтика COSDOX",
  lang = "ru",
}: YouTubeVideoPlayerProps) {
  const ui = t(lang).video;
  const [isPlaying, setIsPlaying] = useState(false);

  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?start=${startTime}&autoplay=1&rel=0`;
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <div className="relative w-full aspect-video bg-ink overflow-hidden rounded-[1.75rem]">
      {isPlaying ? (
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          className="group absolute inset-0 w-full h-full text-left"
          aria-label={`${ui.watch}: ${title}`}
        >
          <Image
            src={thumbnailUrl}
            alt=""
            fill
            unoptimized
            className="object-cover grayscale-[35%] group-hover:grayscale-0 transition-[filter] duration-500"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />

          <span className="absolute left-5 right-5 bottom-5 sm:left-8 sm:right-8 sm:bottom-7 flex items-end justify-between gap-6">
            <span className="max-w-xl">
              <span className="label text-paper/70 block mb-2">{ui.badge}</span>
              <span className="block text-paper text-lg sm:text-2xl font-medium leading-snug tracking-tight">
                {title}
              </span>
            </span>
            <span className="shrink-0 w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-clay text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <svg className="w-5 h-5 sm:w-7 sm:h-7 translate-x-0.5 fill-current" viewBox="0 0 24 24" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
