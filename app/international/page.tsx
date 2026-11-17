import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import InternationalPageClient from "./InternationalPageClient";

export const metadata: Metadata = {
  title: "International Destinations — Aaradhya Travel Services",
  description:
    "Explore the world's most iconic destinations — from the streets of Paris to the beaches of Maldives. Premium international travel packages by Aaradhya Travel.",
};

export default function InternationalPage() {
  return (
    <>
      <Navbar overlay />
      <PageTransition>
        <InternationalPageClient />
        <Footer />
      </PageTransition>
    </>
  );
}
