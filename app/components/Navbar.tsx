"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { primaryLinks } from "../lib/site-content";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" href="/" aria-label="Aaradhya Travel Services home" onClick={() => setOpen(false)}>
          <Image src="/images/logo-blue.png" alt="" width={58} height={60} priority />
        </Link>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
        <nav id="site-navigation" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation" onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
            document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
          }
        }}>
          {primaryLinks.map(({ href, label }) => {
            const active = pathname.replace(/\/$/, "") === href.replace(/\/$/, "");
            return <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>;
          })}
          <Link className="button button-navy mobile-enquiry" href="/contact/" onClick={() => setOpen(false)}>Enquire <ArrowUpRight size={15} /></Link>
        </nav>
        <Link className="button button-navy header-enquiry" href="/contact/">Enquire <ArrowUpRight size={15} /></Link>
      </div>
    </header>
  );
}
