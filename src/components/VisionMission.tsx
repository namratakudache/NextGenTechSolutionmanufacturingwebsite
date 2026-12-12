"use client";

import { useEffect, useRef } from "react";
import { visionMission } from "@/config/site";

export default function VisionMission() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (
      !section ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const cards = section.querySelectorAll<HTMLElement>(".vision-mission-item");
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("vm-reveal-pending");
          entry.target.classList.add("vm-reveal-entered");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -32px 0px" },
    );

    cards.forEach((card) => {
      card.classList.add("vm-reveal-pending");
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="vision-mission section"
      aria-labelledby="vision-mission-title"
    >
      <div className="wrap">
        <h2 id="vision-mission-title">Our Vision &amp; Mission</h2>
        <div className="vision-mission-grid">
          <article className="vision-mission-item" aria-labelledby="vision-title">
            <h3 id="vision-title">Vision</h3>
            <p>{visionMission.vision}</p>
          </article>
          <article className="vision-mission-item" aria-labelledby="mission-title">
            <h3 id="mission-title">Mission</h3>
            <p>{visionMission.mission}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
