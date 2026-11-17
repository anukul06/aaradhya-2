import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import DomesticPageClient from "./DomesticPageClient";

export const metadata: Metadata = {
  title: "Domestic Destinations — Aaradhya Travel Services",
  description:
    "Explore India's most breathtaking destinations — from the Kerala backwaters to the golden deserts of Rajasthan. Curated domestic travel packages by Aaradhya Travel.",
};

export default function DomesticPage() {
  return (
    <>
      <Navbar overlay />
      <PageTransition>
        <DomesticPageClient />
        <Footer />
      </PageTransition>
    </>
  );
}
