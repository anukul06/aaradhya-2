"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function videoSource() {
  return window.matchMedia("(max-width: 680px)").matches
    ? "/media/koh-larn-mobile.mp4"
    : "/media/koh-larn.mp4";
}

export default function JourneyHero() {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const video = film.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncPlayback() {
      if (!video) return;
      if (motionPreference.matches) video.pause();
      else {
        video.src ||= videoSource();
        void video.play().catch(() => {});
      }
    }
    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    return () => motionPreference.removeEventListener("change", syncPlayback);
  }, []);

  function togglePlayback() {
    const video = film.current;
    if (!video) return;
    if (video.paused) {
      video.src ||= videoSource();
      void video.play().catch(() => {});
    } else video.pause();
  }

  return (
    <section className="journey-hero" aria-labelledby="journey-title">
      <video ref={film} className="journey-film" poster="/media/koh-larn.webp" preload="none" muted loop playsInline aria-hidden="true"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setAvailable(false)} />
      <div className="hero-scrim" />
      <div className="site-container journey-inner">
        <div className="journey-copy">
          <p className="eyebrow hero-eyebrow">Tailor-made travel</p>
          <h1 id="journey-title">A world<br />worth exploring.</h1>
          <p className="journey-description">Personalised holidays, voyages and celebrations.<br className="desktop-break" /> Wherever you want to go, let’s make it yours.</p>
          <div className="button-group">
            <Link className="button button-light" href="/holiday/">Explore holidays <ArrowUpRight size={16} /></Link>
            <Link className="button button-outline-light" href="/contact/">Plan my trip <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="journey-meta">
          <a className="hero-discover" href="#experiences"><ArrowDown size={16} /> Discover more</a>
          <div className="film-meta">
            <span><MapPin size={15} /> Koh Larn, Thailand</span>
            {available && <button type="button" className="film-toggle" onClick={togglePlayback} aria-label={playing ? "Pause homepage video" : "Play homepage video"}>{playing ? <Pause size={17} /> : <Play size={17} />}</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
