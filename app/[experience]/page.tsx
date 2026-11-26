import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "../components/PageShell";
import { EnquiryBanner, PageHero } from "../components/Editorial";
import { enquiryHref, experiences } from "../lib/site-content";
import { heroVideos } from "../lib/hero-videos";

type Props = { params: Promise<{ experience: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return experiences.map(({ slug }) => ({ experience: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { experience } = await params;
  const page = experiences.find(({ slug }) => slug === experience);
  return page ? { title: page.name, description: page.summary, alternates: { canonical: `/${page.slug}/` } } : {};
}

export default async function ExperiencePage({ params }: Props) {
  const { experience } = await params;
  const page = experiences.find(({ slug }) => slug === experience);
  if (!page) notFound();

  const href = enquiryHref(page.slug);

  return (
    <PageShell overlayHeader>
      <PageHero label={page.name} title={page.title} description={page.summary} image={page.image} alt={page.alt} action={{ href, text: "Enquire now" }} name={page.slug}
        video={page.slug === "cruise" ? heroVideos.cruise : page.slug === "charter" ? heroVideos.charter : undefined} />
      <section className="site-container section-space" aria-labelledby="planning-title">
        <div className="section-intro">
          <h2 id="planning-title">What we can plan</h2>
          <p>{page.intro}</p>
        </div>
        <div className="detail-grid">
          {page.details.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>
      <EnquiryBanner title="Let’s talk through the details." description={page.prompt} href={href} />
    </PageShell>
  );
}
