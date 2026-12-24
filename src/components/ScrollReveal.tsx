"use client";

import { useEffect, type ReactNode } from "react";

export default function ScrollReveal({
  children,
}: {
  children: ReactNode;
}) {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      [
        "main > section",
        "main .grid > div",
        "main .grid > a",
        "main .group",
      ].join(",")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element, index) => {
      element.classList.add("reveal-element");

      if (element.matches("main .grid > div, main .grid > a")) {
        const delay = (index % 4) * 100;
        element.style.setProperty("--reveal-delay", `${delay}ms`);
      }

      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return <>{children}</>;
}