"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

const googleReviewsUrl = "https://www.google.com/search?q=Aaradhya+Travel+Services&kgmid=/g/11pcx22r2b#lrd=0x3bcb97eacf4a8e5d:0x4fb95ace45bf1e3c,1,,,";
const reviews = [
  ["Tejaswireddy Rajidi", "Especially the cruise experience at Singapore for 2 night's is unforgettable.", "ACg8ocLhoG3vrA16B7BxE3YLochTyUslYw_3gClHcWhvmbTokCHIAVFA", "a"],
  ["Nijasri Konda", "Had a lovely family trip to Singapore and Malaysia with Aaradhya Travel Services.", "ALV-UjUAfGWnfCvmO2YLAcfIwLxHPWR8OYp1G4G4pmvNLVljLjydRLM", "a-"],
  ["Rakesh Mucherla", "Super professional, super caring, and super value for money. Would definitely recommend to all my friends and family!", "ACg8ocJAcfPqr2AShhwVW8XRv3qxIFJOrwy5R2ZBS6x2mOg5p8EKdoeF", "a"],
  ["praveen chikoti pc", "Best travel operator in south india,amazing after sales service which is most important for a frequent traveler", "ACg8ocJPVP7NxdGlUtS0xFwbr0gXP18nH-6ZH3uTSNNtkBwCLOnpOQ", "a"],
  ["Shankar Gajavada", "excellent travel company ....i have travelled georgia ,srilanka ,phuket,vietnam ,kenya,nepal,thailand ...with this company ....exceptional", "ACg8ocKmmDLg_zco4G63WX-xNaJmtZZJWr48QhEd6Q9Z3xqC6WOhMg", "a"],
  ["siva hemanth", "One thing that truly stood out was the hospitality and care provided by their team.", "ALV-UjW5h5bP02BDhDm9nzHGQk2ThmZew_PMg7Qs4yCGrSdBxJp8CVc", "a-"],
  ["venkat sandeep IPSC", "Excellent service !! Great personal care through out the trip!! Valuable for money for their services !!", "ACg8ocK50Pcy3NYED3-9fAXaYyRzjXJzwi2w5XkFBOiWipqVSwlZOA", "a"],
  ["Ajay Kumar", "Great service!! They took special care in providing cabs, hotels and the entire trip went very smoothly.", "ACg8ocLfd1e_Ehnp6tCalArzYhuzpXKrTKT0PQiMvC0Jv7RrSiZRlw", "a"],
  ["sandeep narla", "Highly recommend, as there are always available on phone.", "ACg8ocL8vpn7ksjtC5iUUD6EZStUmOAexr3Pqh0OpsXRKLVbR-mF0A", "a"],
  ["rohithsingh JD", "Great Experience 👍 Amazing Man Sampath Anna 👌🫡💥🎊", "ALV-UjXqu3CY-4HbZZoUvOHIBCYXUZ4yoe7Q2rjuLrgKW8ZVJ4HsqMYF", "a-"],
];

export default function GoogleReviews() {
  const track = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  function advance(direction = 1) {
    const element = track.current;
    const card = element?.firstElementChild as HTMLElement | null;
    if (!element || !card) return;
    const step = card.offsetWidth + 24;
    const last = element.scrollWidth - element.clientWidth;
    const next = element.scrollLeft + direction * step;
    element.scrollTo({ left: next > last + 4 ? 0 : next < -4 ? last : next, behavior: reducedMotion ? "instant" : "smooth" });
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || interacting || reducedMotion) return;
    const timer = window.setInterval(() => advance(), 5000);
    return () => window.clearInterval(timer);
  }, [visible, paused, interacting, reducedMotion]);

  return (
    <section ref={section} className="reviews-section section-space" aria-labelledby="google-reviews-title">
      <div className="site-container">
        <div className="reviews-heading">
          <div>
            <p className="eyebrow">Traveller stories</p>
            <h2 id="google-reviews-title" className="section-title">Memories worth sharing.</h2>
          </div>
          <a className="reviews-summary" href={googleReviewsUrl} target="_blank" rel="noopener noreferrer">
            <span className="google-word" aria-label="Google"><i>G</i><i>o</i><i>o</i><i>g</i><i>l</i><i>e</i></span>
            <span><strong>5.0</strong> <span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span></span>
            <span>24 reviews on Google <ArrowUpRight size={14} /></span>
          </a>
        </div>
        <div className="reviews-window" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
          onFocusCapture={() => setInteracting(true)} onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
          }}>
          <div ref={track} className="reviews-track" aria-label="Google customer review excerpts">
            {reviews.map(([name, quote, photo, folder]) => (
              <a className="google-review-card" href={googleReviewsUrl} key={name} target="_blank" rel="noopener noreferrer" aria-label={`Read ${name}'s review on Google`}>
                <div className="review-author">
                  <img src={`https://lh3.googleusercontent.com/${folder}/${photo}=s64-c-rp-mo-br100`} alt="" width={44} height={44} loading="lazy" referrerPolicy="no-referrer" onError={(event) => { event.currentTarget.style.visibility = "hidden"; }} />
                  <div><strong>{name}</strong><span>Google review</span></div>
                  <span className="google-g" aria-hidden="true">G</span>
                </div>
                <span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span>
                <blockquote>“{quote}”</blockquote>
                <span className="review-source">Read full review on Google <ArrowUpRight size={14} /></span>
              </a>
            ))}
          </div>
        </div>
        <div className="reviews-controls">
          <button type="button" onClick={() => advance(-1)} aria-label="Previous review"><ArrowLeft size={18} /></button>
          {!reducedMotion && <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume review slideshow" : "Pause review slideshow"}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
          <button type="button" onClick={() => advance()} aria-label="Next review"><ArrowRight size={18} /></button>
        </div>
        <p className="reviews-note">Selected Google review excerpts · Rating and review count recorded 18 November 2026</p>
      </div>
    </section>
  );
}
