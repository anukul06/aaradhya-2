import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import PageShell from "../components/PageShell";
import { contact } from "../lib/site-content";
import ContactPageClient from "./ContactPageClient";
import ContactNumbers from "../components/ContactNumbers";

export const metadata: Metadata = {
  title: { absolute: "Make an Enquiry — Aaradhya Travel Services" },
  description:
    "Get in touch with Aaradhya Travel Services. Plan your bespoke luxury vacation with our private holiday concierges in Hyderabad.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="contact-heading">
        <div className="site-container">
          <p className="eyebrow">Contact Aaradhya Travel</p>
          <h1>Let’s plan something.</h1>
          <p>Tell us a little about the trip or event you have in mind.</p>
        </div>
      </section>
      <section className="site-container contact-layout section-space">
        <Suspense fallback={<p>Loading enquiry form…</p>}><ContactPageClient /></Suspense>
        <aside className="contact-aside">
          <h2>Talk to us directly</h2>
          <ContactNumbers />
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a className="text-link" href={contact.whatsapp}>Message on WhatsApp <ArrowUpRight size={16} /></a>
          <hr />
          <h3>Preparing for a trip?</h3>
          <Link className="text-link" href="/holiday/#travel-documents">See the travel document checklist <ArrowUpRight size={16} /></Link>
        </aside>
      </section>
    </PageShell>
  );
}
