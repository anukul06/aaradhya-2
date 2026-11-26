"use client";

import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { useEffect, useRef } from "react";
import type Hls from "hls.js";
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
  const titleId = `${name}-hero-title`;

  useEffect(() => {
    const element = film.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let ready = false;
    let disposed = false;
    let player: Hls | undefined;
    let setup: Promise<void> | undefined;
    let loading = false;

    function mayPlay() {
      return !disposed && ready && visible && !document.hidden && !preference.matches;
    }

    function ensurePlayer(): Promise<void> {
      if (setup) return setup;
      setup = (async () => {
        if (element!.canPlayType("application/vnd.apple.mpegurl")) {
          element!.src = video.src;
          return;
        }
        const { default: HlsPlayer } = await import("hls.js");
        if (disposed || !HlsPlayer.isSupported()) return;
        // One original-quality rendition; no resolution or bitrate downgrades.
        player = new HlsPlayer({ autoStartLoad: false, maxBufferLength: 8, maxMaxBufferLength: 12, backBufferLength: 8 });
        player.on(HlsPlayer.Events.MANIFEST_PARSED, syncPlayback);
        player.loadSource(video.src);
        player.attachMedia(element!);
      })();
      return setup;
    }

    function syncPlayback() {
      if (!element) return;
      if (!mayPlay()) {
        element.pause();
        player?.stopLoad();
        loading = false;
        return;
      }
      void ensurePlayer().then(() => {
        if (!mayPlay()) return;
        if (player && !loading) {
          loading = true;
          player.startLoad();
        }
        void element.play().catch(() => {});
      }).catch(() => {});
    }

    // Give the poster and page content their first paint before requesting video.
    const timer = window.setTimeout(() => { ready = true; syncPlayback(); }, 200);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0 });
    observer.observe(element);
    document.addEventListener("visibilitychange", syncPlayback);
    preference.addEventListener("change", syncPlayback);
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      preference.removeEventListener("change", syncPlayback);
      player?.destroy();
      element.pause();
      element.removeAttribute("src");
      element.load();
    };
  }, [video.src]);

  return (
    <section className="journey-hero video-hero" aria-labelledby={titleId} style={{ backgroundImage: `url("${video.poster}")` }}>
      <video ref={film} className="journey-film" poster={video.poster} preload="none" muted loop playsInline aria-hidden="true"
        />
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
        </div>
      </div>
    </section>
  );
}
