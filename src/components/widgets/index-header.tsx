"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { appSettings } from "@/config/app-settings";
import { headerNavigation } from "@/config/site-content";
import {
  ArrowRightIcon,
  EcorideMenuIcon,
  EcorideCloseIcon,
  SiteTitleIcon,
  SiteTitleIconDark,
} from "@/icons";
import { cn } from "@/utils/cn";

export const IndexHeader = ({ overlay }: { overlay: boolean }) => {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const transparent = overlay && !scrolled;
  const Logo = transparent ? SiteTitleIcon : SiteTitleIconDark;

  useEffect(() => {
    if (!overlay) return;
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [overlay]);

  useEffect(() => {
    const dismiss = (event: Event) => {
      const current = menu.current;
      if (
        current?.open &&
        event.target instanceof Node &&
        !current.contains(event.target)
      )
        current.open = false;
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  const links = headerNavigation.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      className="flex min-h-11 items-center font-semibold underline-offset-8 hover:underline aria-[current=page]:underline"
    >
      {label}
    </Link>
  ));

  return (
    <header
      className={cn(
        "sticky top-0 z-40 motion-safe:transition-colors",
        overlay && "-mb-20 lg:-mb-24",
        transparent
          ? "text-white"
          : "bg-white/95 text-slate-950 shadow-sm backdrop-blur-xl",
      )}
    >
      <div className="relative mx-auto flex h-20 max-w-content-wide items-center justify-between px-4 md:px-6 lg:grid lg:h-24 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link
          href="/"
          aria-label="Ecoride home"
          className="flex min-h-11 w-fit items-center"
        >
          <Logo loading="eager" className="-ml-1 w-32 md:w-40" />
        </Link>
        <nav
          aria-label="Main"
          className="hidden items-center gap-10 lg:flex lg:text-lg"
        >
          {links}
        </nav>
        <div className="flex items-center justify-end gap-8">
          <a
            className="hidden py-3 font-semibold hover:underline lg:block"
            href={appSettings.loginUrl}
          >
            Log in
          </a>
          <details
            ref={menu}
            className="group"
            onKeyDown={(event) => {
              if (event.key === "Escape" && event.currentTarget.open) {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary
              className={cn(
                "flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-pill px-3 font-bold lg:px-6 [&::-webkit-details-marker]:hidden",
                transparent
                  ? "bg-white text-slate-950"
                  : "bg-slate-950 text-white",
              )}
            >
              <span className="hidden lg:inline">Get the app</span>
              <ArrowRightIcon className="hidden size-5 rotate-90 group-open:-rotate-90 lg:block" />
              <span className="sr-only lg:hidden">
                Navigation and downloads
              </span>
              <span className="group-open:hidden lg:hidden">
                <EcorideMenuIcon />
              </span>
              <span className="hidden group-open:inline lg:group-open:hidden">
                <EcorideCloseIcon />
              </span>
            </summary>
            <div
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-b-card bg-white px-6 pb-6 text-slate-950 shadow-float lg:right-8 lg:left-auto lg:w-80 lg:rounded-pill"
              onClick={(event) => {
                if (
                  event.target instanceof Element &&
                  event.target.closest("a") &&
                  menu.current
                )
                  menu.current.open = false;
              }}
            >
              <nav
                aria-label="Mobile"
                className="border-b border-slate-200 pb-4 lg:hidden"
              >
                {links}
                <a
                  className="block py-3 font-semibold"
                  href={appSettings.loginUrl}
                >
                  Log in
                </a>
              </nav>
              {Object.values(appSettings.downloadLinks).map((app) => (
                <div className="mt-5" key={app.label}>
                  <p className="font-bold">Ecoride {app.label}</p>
                  <div className="flex gap-6">
                    <a
                      aria-label={app.label + " on the App Store"}
                      className="py-3 underline underline-offset-4"
                      href={app.ios}
                    >
                      App Store
                    </a>
                    <a
                      aria-label={app.label + " on Google Play"}
                      className="py-3 underline underline-offset-4"
                      href={app.android}
                    >
                      Google Play
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
};
