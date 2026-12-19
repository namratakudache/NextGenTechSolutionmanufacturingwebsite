"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site, nav, expertiseMenu, type ExpertiseMenuItem } from "@/config/site";
import { industryMenuItems } from "@/config/industries";
import { ArrowRight, ChevronDown, Factory } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faShareNodes,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faWhatsapp,
  faXTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

const socialIcons = {
  facebook: faFacebookF,
  instagram: faInstagram,
  linkedin: faLinkedinIn,
  whatsapp: faWhatsapp,
  x: faXTwitter,
  twitter: faXTwitter,
  youtube: faYoutube,
};

function getSocialIcon(label: string) {
  const key = label.toLowerCase().replace(/[^a-z]/g, "");
  if (key.startsWith("x")) return faXTwitter;
  return socialIcons[key as keyof typeof socialIcons] ?? faShareNodes;
}

function DesktopMenuLinks({
  items,
  onNavigate,
}: {
  items: ExpertiseMenuItem[];
  onNavigate: () => void;
}) {
  return (
    <ul className="mega-menu-links">
      {items.map((item) => (
        <li key={item.label}>
          {item.children ? (
            <>
              {item.href ? <a className="mega-menu-group-link" href={item.href} onClick={onNavigate}><h3>{item.label}</h3><span aria-hidden="true">↗</span></a> : <h3>{item.label}</h3>}
              <DesktopMenuLinks items={item.children} onNavigate={onNavigate} />
            </>
          ) : (
            <a href={item.href ?? "/expertise"} onClick={onNavigate}>{item.label}</a>
          )}
        </li>
      ))}
    </ul>
  );
}

function MobileMenuLinks({
  items,
  onNavigate,
}: {
  items: ExpertiseMenuItem[];
  onNavigate: () => void;
}) {
  return (
    <ul className="mega-mobile-links">
      {items.map((item) => (
        <li key={item.label}>
          {item.children ? (
            <details className="mega-mobile-nested">
              <summary>{item.label}</summary>
              {item.href && <a className="mega-mobile-category-link" href={item.href} onClick={onNavigate}>Explore {item.label}</a>}
              <MobileMenuLinks items={item.children} onNavigate={onNavigate} />
            </details>
          ) : (
            <a href={item.href ?? "/expertise"} onClick={onNavigate}>{item.label}</a>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [expertiseOpen, setExpertiseOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [industriesPinned, setIndustriesPinned] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const expertiseButtonRef = useRef<HTMLButtonElement | null>(null);
  const industriesButtonRef = useRef<HTMLButtonElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const expertiseCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const industriesCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelExpertiseClose() {
    if (expertiseCloseTimerRef.current) {
      clearTimeout(expertiseCloseTimerRef.current);
      expertiseCloseTimerRef.current = null;
    }
  }

  function scheduleExpertiseClose() {
    if (!window.matchMedia("(min-width: 1101px)").matches) return;
    cancelExpertiseClose();
    expertiseCloseTimerRef.current = setTimeout(() => {
      setExpertiseOpen(false);
      expertiseCloseTimerRef.current = null;
    }, 250);
  }

  function cancelIndustriesClose() {
    if (industriesCloseTimerRef.current) {
      clearTimeout(industriesCloseTimerRef.current);
      industriesCloseTimerRef.current = null;
    }
  }

  function openIndustriesMenu() {
    cancelIndustriesClose();
    setIndustriesOpen(true);
  }

  function scheduleIndustriesClose() {
    if (!window.matchMedia("(min-width: 1101px)").matches) return;
    if (industriesPinned) return;
    cancelIndustriesClose();
    industriesCloseTimerRef.current = setTimeout(() => {
      setIndustriesOpen(false);
      industriesCloseTimerRef.current = null;
    }, 250);
  }

  useEffect(() => {
    setOpen(false);
    setExpertiseOpen(false);
    setIndustriesOpen(false);
    setIndustriesPinned(false);
    cancelExpertiseClose();
    cancelIndustriesClose();
  }, [pathname]);

  useEffect(() => () => {
    if (expertiseCloseTimerRef.current) clearTimeout(expertiseCloseTimerRef.current);
    if (industriesCloseTimerRef.current) clearTimeout(industriesCloseTimerRef.current);
  }, []);

  useEffect(() => {
    if (!expertiseOpen && !industriesOpen) return;
    function closeOnOutsidePointer(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        cancelExpertiseClose();
        setExpertiseOpen(false);
        setIndustriesOpen(false);
        setIndustriesPinned(false);
        cancelIndustriesClose();
        if (open) setOpen(false);
      }
    }
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [expertiseOpen, industriesOpen, open]);

  function closeMenu(returnFocus = false) {
    cancelExpertiseClose();
    cancelIndustriesClose();
    setOpen(false);
    setExpertiseOpen(false);
    setIndustriesOpen(false);
    setIndustriesPinned(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }

  function closeExpertise(returnFocus = false) {
    cancelExpertiseClose();
    setExpertiseOpen(false);
    if (returnFocus) expertiseButtonRef.current?.focus();
  }

  function closeIndustries(returnFocus = false) {
    cancelIndustriesClose();
    setIndustriesOpen(false);
    setIndustriesPinned(false);
    if (returnFocus) industriesButtonRef.current?.focus();
  }

  return (
    <>
      <div className="util">
  <div className="wrap">
    <div className="util-contact">
      <span className="util-item">
        <FontAwesomeIcon icon={faPhone} className="contact-icon" aria-hidden="true" />
        <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a>
      </span>

      <span className="util-item">
        <FontAwesomeIcon icon={faEnvelope} className="contact-icon" aria-hidden="true" />
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </span>

    {/* <span className="util-item">
      <FontAwesomeIcon icon={faLocationDot} className="contact-icon" aria-hidden="true" />
      {site.location}
    </span> */}
    </div>

    {site.socials.length > 0 && (
      <nav className="util-socials" aria-label="Social media links">
        {site.socials.map((social) => {
          const icon = getSocialIcon(social.label);
          return (
            <a
              key={social.href}
              className="util-social-link"
              href={social.href}
              aria-label={`Visit our ${social.label} page`}
            >
              <FontAwesomeIcon icon={icon} aria-hidden="true" />
            </a>
          );
        })}
      </nav>
    )}
  </div>
</div>
      <header
        className="hdr"
        ref={headerRef}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          if (expertiseOpen) closeExpertise(true);
          else if (industriesOpen) closeIndustries(true);
          else if (open) closeMenu(true);
        }}
      ><div className="wrap">
        <a className="logo" href="/">{site.name}</a>
        <button ref={menuButtonRef} type="button" className="burger" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="nav" onClick={() => open ? closeMenu() : setOpen(true)}>{open ? "Close" : "Menu"}</button>
        <nav id="nav" aria-label="Main" className={`nav${open ? " open" : ""}`}>
          {nav.map((n) => n.href === "/expertise" ? (
            <div className="nav-expertise" key={n.href} onMouseEnter={() => { if (window.matchMedia("(min-width: 1101px)").matches) { cancelExpertiseClose(); setExpertiseOpen(true); } }} onMouseLeave={scheduleExpertiseClose}>
              <a href={n.href} aria-current={n.href === pathname ? "page" : undefined} onClick={() => closeMenu()}>{n.label}</a>
              <button
                ref={expertiseButtonRef}
                className="nav-disclosure-toggle"
                type="button"
                aria-label={expertiseOpen ? "Close Our Expertise menu" : "Open Our Expertise menu"}
                aria-expanded={expertiseOpen}
                aria-controls="expertise-mega-menu"
                onClick={() => {
                  cancelIndustriesClose();
                  cancelExpertiseClose();
                  setIndustriesOpen(false);
                  setIndustriesPinned(false);
                  setExpertiseOpen((isOpen) => !isOpen);
                }}
              >
                <ChevronDown aria-hidden="true" />
              </button>
              <div id="expertise-mega-menu" className={`mega-menu expertise-mega-menu${expertiseOpen ? " is-open" : ""}`} aria-hidden={!expertiseOpen} inert={!expertiseOpen} onMouseEnter={cancelExpertiseClose} onMouseLeave={scheduleExpertiseClose}>
                <nav className="mega-menu-desktop" aria-label="Our Expertise">
                  {expertiseMenu.map((category) => (
                    <section className="mega-menu-category" key={category.label}>
                      {category.href ? <a className="mega-menu-category-heading" href={category.href} onClick={() => closeExpertise()}><h2>{category.label}</h2></a> : <h2>{category.label}</h2>}
                      {category.children && <DesktopMenuLinks items={category.children} onNavigate={() => closeExpertise()} />}
                    </section>
                  ))}
                </nav>
                <a className="mega-menu-view-all" href="/expertise" onClick={() => closeExpertise()}>VIEW ALL EXPERTISE <span aria-hidden="true">→</span></a>
                <div className="mega-menu-mobile">
                  {expertiseMenu.map((category) => (
                    <details className="mega-mobile-category" key={category.label}>
                      <summary>{category.label}</summary>
                      {category.href && <a className="mega-mobile-category-link" href={category.href} onClick={() => closeMenu()}>Explore category</a>}
                      {category.children && <MobileMenuLinks items={category.children} onNavigate={() => closeMenu()} />}
                    </details>
                  ))}
                </div>
              </div>
            </div>
          ) : n.href === "/industries" ? (
            <div className="nav-industries" key={n.href} onMouseEnter={() => { if (window.matchMedia("(min-width: 1101px)").matches) openIndustriesMenu(); }} onMouseLeave={scheduleIndustriesClose}>
              <button
                ref={industriesButtonRef}
                className="nav-industries-toggle"
                type="button"
                aria-expanded={industriesOpen}
                aria-controls="industries-mega-menu"
                onClick={() => {
                  cancelIndustriesClose();
                  setExpertiseOpen(false);
                  if (industriesOpen && !industriesPinned) {
                    setIndustriesPinned(true);
                  } else if (industriesPinned) {
                    setIndustriesPinned(false);
                    setIndustriesOpen(false);
                  } else {
                    setIndustriesPinned(true);
                    setIndustriesOpen(true);
                  }
                }}
              >
                <span>{n.label}</span>
                <ChevronDown aria-hidden="true" />
              </button>
              <div
                id="industries-mega-menu"
                className={`mega-menu industries-mega-menu${industriesOpen ? " is-open" : ""}`}
                aria-hidden={!industriesOpen}
                inert={!industriesOpen}
                onMouseEnter={openIndustriesMenu}
                onMouseLeave={(event) => {
                  const parent = event.currentTarget.parentElement;
                  if (event.relatedTarget instanceof Node && parent?.contains(event.relatedTarget)) {
                    cancelIndustriesClose();
                  } else {
                    scheduleIndustriesClose();
                  }
                }}
              >
                <nav className="industry-menu-grid" aria-label="Industries">
                  {industryMenuItems.map((industry) => (
                    <a className="industry-menu-card" href={industry.href} key={industry.slug} onClick={() => open ? closeMenu() : closeIndustries()}>
                      <span className="industry-menu-thumb" aria-hidden="true"><Factory /><i>{industry.number}</i></span>
                      <span className="industry-menu-card-title">{industry.title}</span>
                      <ArrowRight className="industry-menu-arrow" aria-hidden="true" />
                    </a>
                  ))}
                </nav>
                <a className="mega-menu-view-all industry-menu-view-all" href="/industries" onClick={() => open ? closeMenu() : closeIndustries()}>VIEW ALL INDUSTRIES <span aria-hidden="true">→</span></a>
                <nav className="industry-menu-mobile" aria-label="Industries">
                  {industryMenuItems.map((industry) => <details className="industry-mobile-item" key={industry.slug}>
                    <summary><a href={industry.href} onClick={() => closeMenu()}>{industry.title}</a></summary>
                    <a href={industry.href} onClick={() => closeMenu()}>Explore {industry.title} <ArrowRight aria-hidden="true" /></a>
                  </details>)}
                  <a className="industry-mobile-view-all" href="/industries" onClick={() => closeMenu()}>View all industries <ArrowRight aria-hidden="true" /></a>
                </nav>
              </div>
            </div>
          ) : (
            <a key={n.href} href={n.href} aria-current={n.href === pathname ? "page" : undefined} onClick={() => closeMenu()}>{n.label}</a>
          ))}
          <a className="btn btn-quote nav-quote" href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => closeMenu()}>Request a Quote</a>
        </nav>
      </div></header>
    </>
  );
}
