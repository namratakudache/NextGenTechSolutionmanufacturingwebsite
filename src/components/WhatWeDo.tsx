"use client";

import { useEffect, useRef } from "react";
import { Cog, DraftingCompass, Factory, Ruler, Settings, Wrench } from "lucide-react";
import { whatWeDo } from "@/config/site";

const serviceIcons = [DraftingCompass, Settings, Cog, Factory, Ruler, Wrench];

export default function WhatWeDo() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (
      !grid ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const cards = grid.querySelectorAll<HTMLElement>(".what-we-do-card");
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("what-we-do-pending");
          entry.target.classList.add("what-we-do-revealed");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );

    cards.forEach((card) => {
      card.classList.add("what-we-do-pending");
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="what-we-do section" aria-labelledby="what-we-do-title">
      <div className="wrap">
        <p className="what-we-do-eyebrow">{whatWeDo.eyebrow}</p>
        <h2 id="what-we-do-title">{whatWeDo.title}</h2>
        <div className="what-we-do-grid" ref={gridRef}>
          {whatWeDo.services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            return (
              <article className="what-we-do-card" key={service.title}>
                <div className="what-we-do-media" aria-hidden="true">
                  <Icon />
                </div>
                <div className="what-we-do-card-body">
                  <h3>{service.title}</h3>
                  <a
                    className="what-we-do-link"
                    href={service.href}
                    aria-label={`Learn more about ${service.title}`}
                  >
                    Learn More <span aria-hidden="true">&#8594;</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
