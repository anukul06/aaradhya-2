"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

export default function InstagramSection() {
  const section = useRef<HTMLElement>(null);
  const [loadFeed, setLoadFeed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoadFeed(true);
        observer.disconnect();
      }
    }, { rootMargin: "600px" });
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (loadFeed) (window as unknown as { eapps?: { init?: () => void } }).eapps?.init?.();
  }, [loadFeed]);

  return (
    <section ref={section} className="py-16 md:py-24 px-4 sm:px-6 bg-white border-t border-gray-100" id="instagram-feed">
      <div className="max-w-7xl mx-auto">
        <div className="section-intro centered">
          <h2>Follow the journey</h2>
          <a className="text-link" href="https://www.instagram.com/aaradhyaserv/" target="_blank" rel="noopener noreferrer">@aaradhyaserv on Instagram</a>
        </div>
        {/* Elfsight Platform Script */}
        {loadFeed && <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="lazyOnload"
          onLoad={() => {
            if (typeof window !== "undefined" && (window as unknown as { eapps?: { init?: () => void } }).eapps?.init) {
              (window as unknown as { eapps?: { init?: () => void } }).eapps?.init?.();
            }
          }}
        />}

        {/* Elfsight Instagram Feed Container */}
        {loadFeed ? <div
          className="elfsight-app-5d1943ba-2d19-41db-8129-30922da980ae min-h-[200px]"
          data-elfsight-app-lazy
        /> : <div className="min-h-[200px]" aria-hidden="true" />}
      </div>
    </section>
  );
}
