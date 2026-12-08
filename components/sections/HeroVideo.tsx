"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { Pause, Play } from "lucide-react";

const POSTER = "/videos/topclean-hero-poster.jpg";

/**
 * Muted background loop for the home hero. The poster is the LCP image.
 *
 * The loop starts on its own unless the visitor asked for reduced motion. Some
 * devices block muted autoplay anyway (iOS Low Power Mode, data savers); then
 * the first tap or key press starts it. The button lets anyone pause or start
 * the loop (WCAG 2.2.2), and the video rests while the hero is off screen.
 */
export function HeroVideo() {
  // A video poster is discovered late and fetched at low priority by default; preload it as the LCP image.
  preload(POSTER, { as: "image", fetchPriority: "high" });
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  /** The visitor's own choice via the button; overrides everything else. */
  const choice = useRef<"play" | "pause" | null>(null);
  const syncRef = useRef<() => void>(() => {});

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let waitingForGesture = false;

    const wanted = () => (choice.current ? choice.current === "play" : !reduce.matches) && visible;

    const onGesture = (event: Event) => {
      // The toggle button handles its own click.
      if (event.target instanceof Element && event.target.closest(".hero-video-toggle")) return;
      removeGesture();
      if (wanted()) void video.play().catch(() => {});
    };
    const removeGesture = () => {
      if (!waitingForGesture) return;
      waitingForGesture = false;
      window.removeEventListener("pointerdown", onGesture);
      window.removeEventListener("keydown", onGesture);
    };

    const sync = () => {
      if (!wanted()) {
        video.pause();
        return;
      }
      video.play().catch(() => {
        // Autoplay refused by the device: start on the first interaction instead.
        if (waitingForGesture) return;
        waitingForGesture = true;
        window.addEventListener("pointerdown", onGesture, { passive: true });
        window.addEventListener("keydown", onGesture);
      });
    };

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);

    reduce.addEventListener("change", sync);
    syncRef.current = sync;
    sync();

    return () => {
      removeGesture();
      observer.disconnect();
      reduce.removeEventListener("change", sync);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    choice.current = video.paused ? "play" : "pause";
    syncRef.current();
  }

  return (
    <>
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
      <button
        type="button"
        className="hero-video-toggle"
        onClick={toggle}
        aria-label={playing ? "Hintergrundvideo anhalten" : "Hintergrundvideo abspielen"}
      >
        {playing ? <Pause aria-hidden size={16} strokeWidth={2} /> : <Play aria-hidden size={16} strokeWidth={2} />}
      </button>
    </>
  );
}
