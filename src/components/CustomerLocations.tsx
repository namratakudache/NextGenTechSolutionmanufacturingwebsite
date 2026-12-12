"use client";

import { useEffect, useRef, useState } from "react";
import { approvedCustomerLogos, confirmedServiceLocations } from "@/config/site";

const placeholderCount = 5;

export default function CustomerLocations() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
const touchResumeTimer = useRef<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isTouchPaused, setIsTouchPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [copyCount, setCopyCount] = useState(2);

  const logoCount = approvedCustomerLogos.length || placeholderCount;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;
    if (!carousel || !track || prefersReducedMotion) return;

    const updateCopies = () => {
      const firstGroup = track.querySelector<HTMLElement>(".customer-logo-group:not(.customer-logo-group-copy)");
      if (!firstGroup) return;
      const trackStyles = window.getComputedStyle(track);
      const gap = Number.parseFloat(trackStyles.columnGap || trackStyles.gap) || 0;
      const groupWidth = firstGroup.getBoundingClientRect().width + gap;
      if (groupWidth <= 0) return;
      const requiredCopies = Math.max(2, Math.ceil(carousel.clientWidth / groupWidth) + 1);
      setCopyCount((current) => current === requiredCopies ? current : requiredCopies);
    };

    updateCopies();
    const resizeObserver = "ResizeObserver" in window
      ? new ResizeObserver(updateCopies)
      : null;
    resizeObserver?.observe(carousel);
    window.addEventListener("resize", updateCopies);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateCopies);
    };
  }, [prefersReducedMotion, logoCount]);

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;
    if (
      !carousel ||
      !track ||
      prefersReducedMotion ||
      !isVisible ||
      isHovered ||
      hasFocus ||
      isTouchPaused
    ) {
      return;
    }

    const firstGroup = track.querySelector<HTMLElement>(".customer-logo-group:not(.customer-logo-group-copy)");
    if (!firstGroup) return;
    const trackStyles = window.getComputedStyle(track);
    const gap = Number.parseFloat(trackStyles.columnGap || trackStyles.gap) || 0;
    const loopWidth = firstGroup.getBoundingClientRect().width + gap;
    if (loopWidth <= 0 || track.scrollWidth - carousel.clientWidth < loopWidth) return;

    let frame = 0;
    let previousTime = 0;
    const pixelsPerSecond = 28;
    const move = (time: number) => {
      if (previousTime === 0) previousTime = time;
      const elapsed = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      const position = (carousel.scrollLeft % loopWidth) + pixelsPerSecond * elapsed;
      carousel.scrollLeft = position >= loopWidth ? position - loopWidth : position;
      frame = window.requestAnimationFrame(move);
    };

    frame = window.requestAnimationFrame(move);
    return () => window.cancelAnimationFrame(frame);
  }, [prefersReducedMotion, isVisible, isHovered, hasFocus, isTouchPaused, copyCount]);

  useEffect(() => () => {
    if (touchResumeTimer.current) window.clearTimeout(touchResumeTimer.current);
  }, []);

  function handleTouchStart() {
    if (touchResumeTimer.current) window.clearTimeout(touchResumeTimer.current);
    setIsTouchPaused(true);
  }
function handleTouchEnd() {
  if (touchResumeTimer.current !== null) {
    window.clearTimeout(touchResumeTimer.current);
  }

  touchResumeTimer.current = window.setTimeout(
    () => setIsTouchPaused(false),
    4500
  );
}

  return (
    <>
      <section ref={sectionRef} className="valued-customers section" aria-labelledby="valued-customers-title">
        <div className="wrap">
          <h2 id="valued-customers-title">
            Our Valuable <span>Customers</span>
          </h2>
          <div
            className="customer-logo-carousel"
            ref={carouselRef}
            data-reduced-motion={prefersReducedMotion}
            role="region"
            aria-label="Customer logos"
            aria-roledescription="carousel"
            tabIndex={0}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setHasFocus(true)}
            onBlurCapture={(event) => {
              const nextTarget = event.relatedTarget;
              if (!nextTarget || !event.currentTarget.contains(nextTarget as Node)) {
                setHasFocus(false);
              }
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            <div className="customer-logo-track" ref={trackRef}>
              {Array.from({ length: prefersReducedMotion ? 1 : copyCount }, (_, copyIndex) => (
                <div
                  className={`customer-logo-group${copyIndex > 0 ? " customer-logo-group-copy" : ""}`}
                  aria-hidden={copyIndex > 0 ? true : undefined}
                  key={`customer-logo-group-${copyIndex}`}
                >
                  {approvedCustomerLogos.length > 0
                    ? approvedCustomerLogos.map((logo) => (
                        <div className="customer-logo-slide" key={`${logo.name}-${logo.src}`}>
                          <img src={logo.src} alt={copyIndex === 0 ? `${logo.name} logo` : ""} />
                        </div>
                      ))
                    : Array.from({ length: placeholderCount }, (_, index) => (
                        <div
                          className="customer-logo-slide customer-logo-placeholder"
                          role={copyIndex === 0 ? "img" : undefined}
                          aria-label={copyIndex === 0
                            ? `Customer logo placeholder ${index + 1}; replace with an approved company logo`
                            : undefined}
                          key={`logo-placeholder-${index}`}
                        >
                          <span>Approved logo placeholder</span>
                          
                        </div>
                      ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* <section className="locations-serve section" aria-labelledby="locations-serve-title">
        <div className="wrap">
          <h2 id="locations-serve-title">Locations We Serve</h2>
          {confirmedServiceLocations.length > 0 ? (
            <ul className="service-location-list">
              {confirmedServiceLocations.map((location) => (
                <li key={location}>{location}</li>
              ))}
            </ul>
          ) : (
            <p className="service-location-placeholder">
              Service locations placeholder. Add confirmed service areas in src/config/site.ts.
            </p>
          )}
        </div>
      </section> */}
    </>
  );
}
