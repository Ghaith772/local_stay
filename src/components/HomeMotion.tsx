"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return;

    // Leave the initial viewport, unenhanced HTML and keyboard-focused content visible.
    const targets = Array.from(element.querySelectorAll<HTMLElement>("[data-home-reveal]"))
      .filter((target) => target.getBoundingClientRect().top >= window.innerHeight);

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.removeAttribute("data-home-pending");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px 48px", threshold: 0.06 });

    for (const target of targets) {
      target.setAttribute("data-home-pending", "");
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
      for (const target of targets) target.removeAttribute("data-home-pending");
    };
  }, []);

  return <div ref={root} className="homepage">{children}</div>;
}
