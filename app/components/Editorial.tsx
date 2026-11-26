import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import VideoHero from "./VideoHero";
import type { HeroVideo } from "../lib/hero-videos";

export function PhotoCard({ href, image, alt, title, description }: {
  href: string;
  image: string;
  alt: string;
  title: string;
  description: string;
}) {
  return (
    <Link className="photo-card" href={href}>
      <div className="photo-card-image">
        <Image src={image} alt={alt} fill sizes="(max-width: 650px) 100vw, (max-width: 1050px) 50vw, 570px" />
      </div>
      <div className="photo-card-caption">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <ArrowUpRight size={21} aria-hidden="true" />
      </div>
    </Link>
  );
}

export function PageHero({ label, title, description, image, alt, action, video, name }: {
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  action?: { href: string; text: string };
  video?: HeroVideo;
  name?: string;
}) {
  if (video) return <VideoHero video={video} name={name || "travel"} label={label} title={title} description={description} action={action} discoverHref="#planning-title" />;
  return (
    <section className="page-hero">
      <Image src={image} alt={alt} fill priority sizes="100vw" />
      <div className="hero-scrim" />
      <div className="site-container page-hero-inner">
        <p className="eyebrow hero-eyebrow">{label}</p>
        <h1>{title}</h1>
        <p className="page-hero-description">{description}</p>
        {action && <Link className="button button-light" href={action.href}>{action.text}<ArrowUpRight size={16} /></Link>}
      </div>
    </section>
  );
}

export function EnquiryBanner({ title, description, href = "/contact/" }: {
  title: string;
  description: string;
  href?: string;
}) {
  return (
    <section className="enquiry-banner">
      <div className="site-container enquiry-inner">
        <div><h2>{title}</h2><p>{description}</p></div>
        <Link href={href} className="button button-light">Send an enquiry <ArrowRight size={17} /></Link>
      </div>
    </section>
  );
}
