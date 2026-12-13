"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Download, Menu, Send, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/ui/social-links";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import type { SocialLink } from "@/lib/types";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
  route?: string;
}

interface Props {
  name: string;
  resumeUrl: string;
  showBlog: boolean;
  socialLinks: SocialLink[];
}

export function Navbar({ name, resumeUrl, showBlog, socialLinks }: Props) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrolled } = useScrollDirection();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const items: NavItem[] = [
    { label: "About", href: "/#about", sectionId: "about" },
    { label: "Stack", href: "/#skills", sectionId: "skills" },
    { label: "Experience", href: "/#experience", sectionId: "experience" },
    { label: "Projects", href: "/#work", sectionId: "work", route: "/projects" },
    ...(showBlog ? [{ label: "Blog", href: "/blog", route: "/blog" }] : []),
    { label: "Contact", href: "/#contact", sectionId: "contact" },
  ];

  const activeSection = useActiveSection(
    items.flatMap((i) => (i.sectionId ? [i.sectionId] : [])),
    isHome,
  );
  const activeHref = isHome
    ? items.find((i) => i.sectionId && i.sectionId === activeSection)?.href
    : items.find((i) => i.route && pathname.startsWith(i.route))?.href;

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

  return (
    <>
      <a
        href="#main"
        className="bg-accent text-accent-foreground sr-only z-[100] rounded-full px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-50">
        <nav
          aria-label="Main"
          className={cn(
            "container-page mt-3 flex h-16 items-center justify-between rounded-full transition-all duration-500",
            scrolled &&
              "border-border bg-background/75 border shadow-[0_10px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl backdrop-saturate-150",
          )}
        >
          <Link
            href="/"
            className="group flex items-center text-2xl font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
            aria-label={`${name} — home`}
          >
            {initials}
            <span className="text-accent transition-transform group-hover:translate-x-0.5">.</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {items.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative z-10 block rounded-full px-4 py-2 text-sm transition-colors",
                      isActive ? "text-foreground" : "text-muted hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-indicator"
                      className="border-border bg-card-strong absolute inset-0 rounded-full border"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button asChild size="sm" className="hidden md:inline-flex">
              <Link href="/#contact">
                <Send /> Hire Me
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-background/95 fixed inset-0 z-40 flex flex-col px-6 pt-28 pb-10 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-1 flex-col gap-2">
              {items.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block py-2 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-tight",
                      activeHref === item.href ? "text-accent" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <SocialLinks links={socialLinks} />
              <Button asChild>
                <a href={resumeUrl} download target="_blank" rel="noopener noreferrer">
                  <Download /> Download Resume
                </a>
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
