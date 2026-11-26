import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: { absolute: "About Us — Aaradhya Travel Services" },
  description:
    "Learn about Aaradhya Travel Services — Hyderabad's premium travel agency. Our mission is to craft extraordinary journeys that inspire and transform.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <Navbar overlay />
      <PageTransition>
        <AboutPageClient />
        <Footer />
      </PageTransition>
    </>
  );
}
