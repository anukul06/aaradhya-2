import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import BlogPageClient from "./BlogPageClient";

export const metadata: Metadata = {
  title: { absolute: "Travel Stories & Guides — Aaradhya Travel Services" },
  description:
    "Explore insider travel guides, itinerary tips, packing playbooks, and honeymoon advice curated by Aaradhya Travel experts.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  return (
    <>
      <Navbar overlay />
      <PageTransition>
        <BlogPageClient />
        <Footer />
      </PageTransition>
    </>
  );
}
