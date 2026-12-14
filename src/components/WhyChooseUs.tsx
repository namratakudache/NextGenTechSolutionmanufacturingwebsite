"use client";

import {
  Check,
  Cog,
  Factory,
  Headset,
  Ruler,
  UsersRound,
} from "lucide-react";
import { whyChooseUs } from "@/config/site";
import { useScrollReveal } from "@/components/useScrollReveal";

const pointIcons = {
  ruler: Ruler,
  gear: Cog,
  people: UsersRound,
  check: Check,
  support: Headset,
  factory: Factory,
};

export default function WhyChooseUs() {
  const sectionRef = useScrollReveal<HTMLElement>();
  return (
    <section ref={sectionRef} className="why-choose-us section" aria-labelledby="why-choose-us-title">
      <div className="wrap">
        <p className="why-choose-us-eyebrow">{whyChooseUs.eyebrow}</p>
        <h2 id="why-choose-us-title" data-scroll-reveal>{whyChooseUs.title}</h2>
        <div className="why-choose-us-grid">
          {whyChooseUs.points.map((point) => {
            const Icon = pointIcons[point.icon as keyof typeof pointIcons];
            return (
              <article className="why-choose-us-card" key={point.title} data-scroll-reveal>
                <span className="why-choose-us-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
