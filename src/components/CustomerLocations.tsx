"use client";

import { useEffect, useRef, useState } from "react";
import { approvedCustomerLogos } from "@/config/site";

const placeholderCount = 5;
const logosPerSecond = 28;

export default function CustomerLocations() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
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
    if (!carousel || !track) return;

    const updateLayout = () => {
      const firstGroup = track.querySelector<HTMLElement>(".customer-logo-group");
      const firstRun = track.querySelector<HTMLElement>(".customer-logo-run");
      if (!firstGroup || !firstRun) return;

      const runStyles = window.getComputedStyle(firstRun);
      const gap = Number.parseFloat(runStyles.columnGap || runStyles.gap) || 0;
      const groupWidth = firstGroup.getBoundingClientRect().width;
      if (groupWidth <= 0) return;

      const requiredCopies = Math.max(2, Math.ceil((carousel.clientWidth + gap) / (groupWidth + gap)) + 1);
      setCopyCount((current) => current === requiredCopies ? current : requiredCopies);

      const runWidth = firstRun.getBoundingClientRect().width;
      if (runWidth > 0) {
        carousel.style.setProperty("--customer-marquee-duration", `${runWidth / logosPerSecond}s`);
      }
    };

    updateLayout();
    const resizeObserver = "ResizeObserver" in window
      ? new ResizeObserver(updateLayout)
      : null;
    resizeObserver?.observe(carousel);
    resizeObserver?.observe(track);
    window.addEventListener("resize", updateLayout);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateLayout);
    };
  }, [logoCount]);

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
            data-visible={isVisible}
            role="region"
            aria-label="Customer logos"
            aria-roledescription="carousel"
            tabIndex={0}
          >
            <div className="customer-logo-track" ref={trackRef}>
              {Array.from({ length: 2 }, (_, runIndex) => (
                <div
                  className={`customer-logo-run${runIndex > 0 ? " customer-logo-run-copy" : ""}`}
                  aria-hidden={runIndex > 0 ? true : undefined}
                  key={`customer-logo-run-${runIndex}`}
                >
                  {Array.from({ length: copyCount }, (_, groupIndex) => (
                    <div
                      className="customer-logo-group"
                      aria-hidden={runIndex > 0 || groupIndex > 0 ? true : undefined}
                      key={`customer-logo-group-${runIndex}-${groupIndex}`}
                    >
                      {approvedCustomerLogos.length > 0
                        ? approvedCustomerLogos.map((logo) => (
                            <div className="customer-logo-slide" key={`${logo.name}-${logo.src}`}>
                              <img src={logo.src} alt={runIndex === 0 && groupIndex === 0 ? `${logo.name} logo` : ""} />
                              <span className="customer-logo-name">{logo.name.trim()}</span>
                            </div>
                          ))
                        : Array.from({ length: placeholderCount }, (_, index) => (
                            <div
                              className="customer-logo-slide customer-logo-placeholder"
                              role={runIndex === 0 && groupIndex === 0 ? "img" : undefined}
                              aria-label={runIndex === 0 && groupIndex === 0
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
              ))}
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
