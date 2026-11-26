"use client";

import Link from "next/link";
import { ArrowDown, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { HeroVideo } from "../lib/hero-videos";

type HeroAction = { href: string; text: string };

export default function VideoHero({ video, label, title, description, action, secondaryAction, discoverHref, name }: {
  video: HeroVideo;
  label: string;
  title: string;
  description?: string;
  action?: HeroAction;
  secondaryAction?: HeroAction;
  discoverHref: string;
  name: string;
}) {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const titleId = `${name}-hero-title`;

  useEffect(() => {
    const element = film.current;
    if (!element) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncPlayback() {
      if (!element) return;
      if (motionPreference.matches) element.pause();
      else {
        const source = window.matchMedia("(max-width: 680px)").matches ? video.mobileSrc : video.src;
        if (element.getAttribute("src") !== source) element.src = source;
        void element.play().catch(() => {});
      }
    }
    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    return () => motionPreference.removeEventListener("change", syncPlayback);
  }, [video.src, video.mobileSrc]);

  function togglePlayback() {
    const element = film.current;
    if (!element) return;
    if (element.paused) {
      element.src ||= window.matchMedia("(max-width: 680px)").matches ? video.mobileSrc : video.src;
      void element.play().catch(() => {});
    } else element.pause();
  }

  return (
    <section className="journey-hero video-hero" aria-labelledby={titleId} style={{ backgroundImage: `url("${video.poster}")` }}>
      <video ref={film} className="journey-film" poster={video.poster} preload="none" muted loop playsInline aria-hidden="true"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setAvailable(false)} />
      <div className="site-container journey-inner">
        <div className="journey-copy">
          <p className="eyebrow hero-eyebrow">{label}</p>
          <h1 id={titleId}>{title}</h1>
          {description && <p className="video-hero-description">{description}</p>}
          {action && <div className="button-group hero-actions">
            <Link className={`button ${secondaryAction ? "button-outline-light" : "button-navy"}`} href={action.href}>{action.text}</Link>
            {secondaryAction && <Link className="button button-navy" href={secondaryAction.href}>{secondaryAction.text}</Link>}
          </div>}
        </div>
        <div className="journey-meta">
          <a className="hero-discover" href={discoverHref}><ArrowDown size={16} /> Discover more</a>
          {available && <button type="button" className="film-toggle" onClick={togglePlayback} aria-label={`${playing ? "Pause" : "Play"} ${name} video`}>{playing ? <Pause size={17} /> : <Play size={17} />}</button>}
        </div>
      </div>
    </section>
  );
}
