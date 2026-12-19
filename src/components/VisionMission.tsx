"use client";

import { visionMission } from "@/config/site";
import { useScrollReveal } from "@/components/useScrollReveal";

export default function VisionMission() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      className="vision-mission section"
      aria-labelledby="vision-mission-title"
    >
      <div className="wrap">
        <h2 id="vision-mission-title" data-scroll-reveal>Our Mission &amp; Vision</h2>
        <div className="vision-mission-grid">
          <article className="vision-mission-item" aria-labelledby="mission-title" data-scroll-reveal>
            <h3 id="mission-title">Mission</h3>
            <p>{visionMission.mission}</p>
          </article>
            <article className="vision-mission-item" aria-labelledby="vision-title" data-scroll-reveal>
            <h3 id="vision-title">Vision</h3>
            <p>{visionMission.vision}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
