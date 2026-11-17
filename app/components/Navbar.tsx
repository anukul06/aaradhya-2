"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { primaryLinks } from "../lib/site-content";

const holidayLinks = [
  { href: "/domestic/", label: "Domestic" },
  { href: "/international/", label: "International" },
];

function supportsDesktopHover(pointerType: string) {
  return pointerType === "mouse" && window.matchMedia("(min-width: 1001px) and (hover: hover)").matches;
}

export default function Navbar({ overlay = false }: { overlay?: boolean }) {
  const path = usePathname().replace(/\/$/, "");
  const [open, setOpen] = useState(false);
  const [holidayOpen, setHolidayOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const holidayToggle = useRef<HTMLButtonElement>(null);
  const holidayOptions = useRef<HTMLUListElement>(null);
  const isCurrent = (href: string) => path === href.replace(/\/$/, "");
  const inHoliday = isCurrent("/holiday/") || holidayLinks.some(({ href }) => isCurrent(href));

  function closeNavigation() {
    setOpen(false);
    setHolidayOpen(false);
  }

  useEffect(() => {
    if (!open && !holidayOpen) return;

    function closeFromOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setOpen(false);
        setHolidayOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeFromOutside);
    return () => document.removeEventListener("pointerdown", closeFromOutside);
  }, [open, holidayOpen]);

  return (
    <header ref={header} className={overlay ? "site-header site-header-overlay" : "site-header"}>
      <div className="site-header-inner">
        <Link className="brand" href="/" aria-label="Aaradhya Travel Services home" onClick={closeNavigation}>
          <Image className="brand-standard" src="/images/logo-blue.png" alt="" width={58} height={60} priority />
          {overlay && <Image className="brand-overlay" src="/images/logo-gold.png" alt="" width={58} height={60} />}
        </Link>
        <button ref={menuToggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => {
          setOpen(!open);
          setHolidayOpen(false);
        }}>
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
        <nav id="site-navigation" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation" onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          if (holidayOpen) {
            setHolidayOpen(false);
            holidayToggle.current?.focus();
          } else if (open) {
            setOpen(false);
            menuToggle.current?.focus();
          }
        }}>
          {primaryLinks.map(({ href, label }) => href === "/holiday/" ? (
            <div key={href} className="holiday-menu"
              onPointerEnter={(event) => {
                if (supportsDesktopHover(event.pointerType)) setHolidayOpen(true);
              }}
              onPointerLeave={(event) => {
                if (supportsDesktopHover(event.pointerType) &&
                    !holidayOptions.current?.contains(document.activeElement)) setHolidayOpen(false);
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setHolidayOpen(false);
              }}>
              <button ref={holidayToggle} type="button" className="nav-item"
                aria-expanded={holidayOpen} aria-controls="holiday-options"
                data-active={inHoliday ? "true" : undefined}
                onClick={(event) => {
                  const pointerType = (event.nativeEvent as PointerEvent).pointerType;
                  setHolidayOpen(supportsDesktopHover(pointerType) || !holidayOpen);
                }}>
                {label} <ChevronDown size={15} aria-hidden="true" />
              </button>
              <ul id="holiday-options" ref={holidayOptions} className="holiday-options" hidden={!holidayOpen}>
                {holidayLinks.map((option) => (
                  <li key={option.href}>
                    <Link href={option.href} aria-current={isCurrent(option.href) ? "page" : undefined} onClick={closeNavigation}>{option.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <Link key={href} className="nav-item" href={href} aria-current={isCurrent(href) ? "page" : undefined} onClick={closeNavigation}>{label}</Link>
          ))}
          <Link className="button button-navy mobile-enquiry" href="/contact/" onClick={closeNavigation}>Enquire <ArrowUpRight size={15} /></Link>
        </nav>
        <Link className={`button header-enquiry ${overlay ? "button-outline-light" : "button-navy"}`} href="/contact/" onClick={closeNavigation}>Enquire <ArrowUpRight size={15} /></Link>
      </div>
    </header>
  );
}
