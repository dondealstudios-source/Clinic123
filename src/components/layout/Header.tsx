"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/clinic/types";
import { telHref } from "@/lib/site-info";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Doctors" },
  { href: "/treatments", label: "Treatments" },
];

const bookBtn =
  "whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#17604E] transition-colors";
const treatBtn =
  "flex items-center whitespace-nowrap rounded-full border border-primary px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors";
const callBtn =
  "flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-semibold text-ink hover:bg-sand/60 transition-colors";

export function Header({ site }: { site: SiteSettings }) {
  const [scrolled, setScrolled] = useState(false);
  const tel = telHref(site); // null until the clinic has entered a phone number, so there is no dead Call button

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled ? "bg-background/95 border-border backdrop-blur-md" : "bg-background border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] lg:h-24 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="Dr. Lakshmi Skin & Hair Clinic, home">
          <Image src="/logo-graphic.png" alt="" width={256} height={256} quality={100} className="h-12 w-12 lg:h-[4.5rem] lg:w-[4.5rem] object-contain shrink-0" priority />
          <Image src="/logo-text.png" alt="Dr. Lakshmi Skin & Hair Clinic" width={180} height={56} quality={100} className="h-10 w-auto lg:h-14 object-contain select-none" priority />
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="whitespace-nowrap text-[15px] font-semibold text-ink hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          {tel && (
            <a href={tel} className={callBtn} aria-label="Call the clinic">
              <Phone className="h-4 w-4" aria-hidden />
              <span className="hidden xl:inline">Call now</span>
            </a>
          )}
          <Link href="/book/treatment" className={treatBtn}>
            Book treatment
          </Link>
          <Link href="/book" className={bookBtn}>
            Book appointment
          </Link>
        </div>

      </div>
      <nav className="grid grid-cols-3 border-t border-border px-2 lg:hidden" aria-label="Mobile navigation">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="flex min-h-11 items-center justify-center rounded-lg px-1 text-center text-sm font-semibold text-ink hover:bg-sand/60">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
