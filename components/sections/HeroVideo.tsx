"use client";

import { useEffect, useRef } from "react";
import { preload } from "react-dom";

const POSTER = "/videos/topclean-hero-poster.jpg";

/**
 * Muted background loop for the home hero. The poster is the LCP image; the
 * video only plays when the visitor has not asked for reduced motion.
 */
export function HeroVideo() {
  // A video poster is discovered late and fetched at low priority by default; preload it as the LCP image.
  preload(POSTER, { as: "image", fetchPriority: "high" });
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (query.matches) video.pause();
      else void video.play().catch(() => {});
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      className="home-hero-video"
      muted
      loop
      playsInline
      preload="metadata"
      poster={POSTER}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    >
      <source src="/videos/topclean-hero-mobile.mp4" type="video/mp4" media="(max-width: 820px)" />
      <source src="/videos/topclean-hero.mp4" type="video/mp4" />
    </video>
  );
}
