"use client";

import { useEffect, useRef, useState } from "react";
import type { PortfolioVideo } from "@/data/portfolio";
import styles from "./Portfolio.module.css";

type ReducedMotionVideoProps = {
  video: PortfolioVideo;
};

export default function ReducedMotionVideo({ video }: ReducedMotionVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = (matches: boolean) => {
      setPrefersReducedMotion(matches);
      if (matches && videoRef.current) {
        videoRef.current.pause();
      }
    };
    sync(query.matches);
    const handler = (event: MediaQueryListEvent) => sync(event.matches);
    query.addEventListener("change", handler);
    return () => query.removeEventListener("change", handler);
  }, []);

  return (
    <figure className={styles.detailVideoFigure}>
      <video
        aria-label={video.alt}
        autoPlay={!prefersReducedMotion}
        className={styles.detailVideo}
        controls
        height={video.height}
        loop
        muted
        playsInline
        poster={video.poster}
        preload="metadata"
        ref={videoRef}
        width={video.width}
        {...({ loading: "lazy" } as Record<string, string>)}
      >
        <source src={video.src} type="video/webm" />
        Your browser does not support embedded WebM video previews.
      </video>
      {video.caption ? (
        <figcaption className={styles.detailCaption}>{video.caption}</figcaption>
      ) : null}
    </figure>
  );
}
