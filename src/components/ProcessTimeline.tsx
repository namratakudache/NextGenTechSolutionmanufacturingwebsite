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
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);
  const touchingRef = useRef(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [autoplayPaused, setAutoplayPaused] = useState(true);

  const clearResumeTimer = useCallback(() => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const pauseAutoplay = useCallback(() => {
    clearResumeTimer();
    setAutoplayPaused(true);
  }, [clearResumeTimer]);

  const resumeAutoplayIfIdle = useCallback(() => {
    if (!hoveredRef.current && !focusedRef.current && !touchingRef.current) {
      setAutoplayPaused(false);
    }
  }, []);

  const scheduleResume = useCallback((delay = 1800) => {
    clearResumeTimer();
    resumeTimerRef.current = setTimeout(() => {
      touchingRef.current = false;
      resumeAutoplayIfIdle();
      resumeTimerRef.current = null;
    }, delay);
  }, [clearResumeTimer, resumeAutoplayIfIdle]);

  const updateControls = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const overflow = carousel.scrollWidth > carousel.clientWidth + 1;
    setHasOverflow(overflow);
    setCanScrollPrevious(overflow && (!prefersReducedMotion || carousel.scrollLeft > 1));
    setCanScrollNext(
      overflow && (!prefersReducedMotion || carousel.scrollLeft + carousel.clientWidth < carousel.scrollWidth - 1),
    );
  }, [prefersReducedMotion]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      setAutoplayPaused(mediaQuery.matches);
    };
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!carousel || !track || !firstSet || prefersReducedMotion) return;

    let lastTime = 0;
    let loopDistance = 0;
    const updateDistance = () => {
      const trackStyle = window.getComputedStyle(track);
      const gap = Number.parseFloat(trackStyle.columnGap || trackStyle.gap || "0") || 0;
      loopDistance = firstSet.getBoundingClientRect().width + gap;
    };

    updateDistance();
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(updateDistance) : null;
    resizeObserver?.observe(firstSet);
    window.addEventListener("resize", updateDistance);

    const animate = (time: number) => {
      if (lastTime && !autoplayPaused && !document.hidden && loopDistance > 0) {
        const elapsed = Math.min(time - lastTime, 50);
        carousel.scrollLeft += elapsed * 0.026;
        while (carousel.scrollLeft >= loopDistance) carousel.scrollLeft -= loopDistance;
        while (carousel.scrollLeft < 0) carousel.scrollLeft += loopDistance;
      }
      lastTime = time;
      frameRef.current = window.requestAnimationFrame(animate);
    };

    frameRef.current = window.requestAnimationFrame(animate);
    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateDistance);
    };
  }, [autoplayPaused, prefersReducedMotion]);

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

  useEffect(() => () => clearResumeTimer(), [clearResumeTimer]);

  function scrollCarousel(direction: -1 | 1) {
    const carousel = carouselRef.current;
    const firstCard = carousel?.querySelector<HTMLElement>(".process-step");
    if (!carousel || !firstCard) return;
    const track = firstCard.parentElement;
    const styles = track ? window.getComputedStyle(track) : null;
    const gap = Number.parseFloat(styles?.columnGap || styles?.gap || "0") || 0;
    const amount = firstCard.getBoundingClientRect().width + gap;
    pauseAutoplay();
    if (direction < 0 && carousel.scrollLeft < amount && !prefersReducedMotion) {
      const firstSet = firstSetRef.current;
      const trackElement = trackRef.current;
      if (firstSet && trackElement) {
        const trackStyle = window.getComputedStyle(trackElement);
        const trackGap = Number.parseFloat(trackStyle.columnGap || trackStyle.gap || "0") || 0;
        carousel.scrollLeft = firstSet.getBoundingClientRect().width + trackGap;
      }
    }
    carousel.scrollBy({
      left: direction * amount,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    scheduleResume();
  }

  function renderSteps(isClone = false) {
    return ourProcess.steps.map((step, index) => {
      const Icon = processIcons[step.icon];
      return (
        <article className="process-step" key={`${isClone ? "copy-" : ""}${step.title}`}>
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
    });
  }

  const carouselClassName = [
    "process-carousel",
    prefersReducedMotion ? "is-static" : "",
    autoplayPaused ? "is-paused" : "is-animating",
  ].filter(Boolean).join(" ");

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
          className={carouselClassName}
          ref={carouselRef}
          role="region"
          aria-label="Our main processes"
          tabIndex={0}
          onScroll={updateControls}
          onMouseEnter={() => {
            hoveredRef.current = true;
            pauseAutoplay();
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
            resumeAutoplayIfIdle();
          }}
          onFocus={() => {
            focusedRef.current = true;
            pauseAutoplay();
          }}
          onBlur={(event) => {
            if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
            focusedRef.current = false;
            resumeAutoplayIfIdle();
          }}
          onTouchStart={() => {
            touchingRef.current = true;
            pauseAutoplay();
          }}
          onTouchEnd={() => scheduleResume(2200)}
          onTouchCancel={() => scheduleResume(2200)}
          onWheel={() => {
            pauseAutoplay();
            scheduleResume(1400);
          }}
        >
          <div className="process-track" ref={trackRef}>
            <div className="process-set" ref={firstSetRef}>{renderSteps()}</div>
            <div className="process-set process-set-clone" aria-hidden="true" inert>
              {renderSteps(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
