"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Cog,
  FileSearch,
  Lightbulb,
  MessageCircle,
  PencilRuler,
  Search,
  Truck,
} from "lucide-react";
import { ourProcess } from "@/config/site";

const processIcons = {
  discovery: Search,
  research: FileSearch,
  ideaGeneration: Lightbulb,
  ideaDevelopment: PencilRuler,
  revisions: ClipboardCheck,
  execution: Cog,
  delivery: Truck,
  followUp: MessageCircle,
};

export default function ProcessTimeline() {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);

  const updateControls = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const overflow = carousel.scrollWidth > carousel.clientWidth + 1;
    setHasOverflow(overflow);
    setCanScrollPrevious(overflow && carousel.scrollLeft > 1);
    setCanScrollNext(
      overflow && carousel.scrollLeft + carousel.clientWidth < carousel.scrollWidth - 1,
    );
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    updateControls();
    carousel.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    const resizeObserver = "ResizeObserver" in window
      ? new ResizeObserver(updateControls)
      : null;
    resizeObserver?.observe(carousel);
    return () => {
      carousel.removeEventListener("scroll", updateControls);
      window.removeEventListener("resize", updateControls);
      resizeObserver?.disconnect();
    };
  }, [updateControls]);

  function scrollCarousel(direction: -1 | 1) {
    const carousel = carouselRef.current;
    const firstCard = carousel?.querySelector<HTMLElement>(".process-step");
    if (!carousel || !firstCard) return;
    const track = firstCard.parentElement;
    const styles = track ? window.getComputedStyle(track) : null;
    const gap = Number.parseFloat(styles?.columnGap || styles?.gap || "0") || 0;
    carousel.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <section className="process-section section" aria-labelledby="process-title">
      <div className="wrap">
        <p className="process-eyebrow">{ourProcess.eyebrow}</p>
        <h2 id="process-title">{ourProcess.title}</h2>

        {hasOverflow && (
          <div className="process-controls" role="group" aria-label="Process timeline controls">
            <button
              type="button"
              className="process-control"
              aria-label="Previous process steps"
              aria-controls="process-carousel"
              disabled={!canScrollPrevious}
              onClick={() => scrollCarousel(-1)}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="process-control"
              aria-label="Next process steps"
              aria-controls="process-carousel"
              disabled={!canScrollNext}
              onClick={() => scrollCarousel(1)}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        )}

        {/* {hasOverflow && (
          <p className="process-scroll-hint">Use the arrows or swipe to view all steps.</p>
        )} */}

        <div
          id="process-carousel"
          className="process-carousel"
          ref={carouselRef}
          role="region"
          aria-label="Our main processes"
          tabIndex={0}
          onScroll={updateControls}
        >
          <div className="process-track">
            {ourProcess.steps.map((step, index) => {
              const Icon = processIcons[step.icon];
              return (
                <article className="process-step" key={step.title}>
                  <div className="process-marker">
                    <Icon aria-hidden="true" />
                    <span aria-label={`Step ${index + 1}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="process-step-card">
                    <h3>{step.title}</h3>
                    {step.description.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
