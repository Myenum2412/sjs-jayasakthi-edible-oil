"use client";

import { ArrowRight, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, primaryAction, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-b border-line bg-bone/92 backdrop-blur-md"
          : "border-b border-transparent bg-bone",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-3 focus:text-bone"
      >
        Skip to content
      </a>
      <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${site.shortName} home`}
        >
          <Image
            src="/media/logo.webp"
            alt=""
            width={52}
            height={45}
            priority
            className="h-[38px] w-auto md:h-[44px]"
          />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-[1.05rem] font-medium tracking-tight text-ink">
              Sri Jayasakthi
            </span>
            <span className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-muted-foreground">
              Edible Oils · Salem
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative inline-flex h-11 items-center rounded-full px-4 text-[0.95rem] font-medium text-ink-2 transition-colors hover:text-ink",
                    "after:absolute after:inset-x-4 after:bottom-2 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:after:scale-x-100",
                    isActive(item.href) && "text-ink after:scale-x-100",
                  )}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phones[0].tel}`}
            className="hidden h-11 items-center gap-2 rounded-full px-3 text-[0.95rem] font-medium text-ink-2 transition-colors hover:text-ink xl:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            {site.phones[0].display}
          </a>
          <Link
            href={primaryAction.href}
            className="btn btn-primary hidden md:inline-flex"
          >
            {primaryAction.label}
            <ArrowRight className="btn-arrow size-4" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-bone-2 lg:hidden"
          >
            {open ? (
              <X className="size-6" aria-hidden />
            ) : (
              <Menu className="size-6" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {/* Full-screen menu on phones and tablets */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] overflow-y-auto bg-bone lg:hidden"
      >
        <nav
          aria-label="Mobile"
          className="wrap flex min-h-full flex-col pb-10 pt-6"
        >
          <ul className="rule-list">
            {[{ name: "Home", href: "/" }, ...navItems].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={
                    (item.href === "/" ? pathname === "/" : isActive(item.href))
                      ? "page"
                      : undefined
                  }
                  className="flex min-h-16 items-center justify-between font-display text-[1.75rem] text-ink"
                >
                  {item.name}
                  <ArrowRight
                    className="size-5 text-muted-foreground"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-10">
            <Link href={primaryAction.href} className="btn btn-primary w-full">
              {primaryAction.label}
            </Link>
            <a
              href={`tel:${site.phones[0].tel}`}
              className="btn btn-secondary w-full"
            >
              <Phone className="size-4" aria-hidden /> Call{" "}
              {site.phones[0].display}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
