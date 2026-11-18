import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contact, primaryLinks } from "../lib/site-content";
import ContactNumbers from "./ContactNumbers";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <div>
          <Link href="/" className="footer-brand">
            <Image src="/images/logo-gold.png" alt="Aaradhya Travel Services" width={96} height={102} />
          </Link>
          <p>Tailor-made holidays, travel and events.<br />Based in Hyderabad, India.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2>Explore</h2>
          {primaryLinks.slice(1).map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="footer-contact">
          <h2>Get in touch</h2>
          <ContactNumbers />
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <Link href="/contact/">Send an enquiry <ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <div className="site-container footer-bottom">© {new Date().getFullYear()} Aaradhya Travel Services</div>
    </footer>
  );
}
