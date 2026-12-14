"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site, nav, expertiseMenu, industriesMenu, type ExpertiseMenuItem } from "@/config/site";
import { ChevronDown } from "lucide-react";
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
              <h3>{item.label}</h3>
              <DesktopMenuLinks items={item.children} onNavigate={onNavigate} />
            </>
          ) : (
            <a href={item.href ?? "/solutions"} onClick={onNavigate}>{item.label}</a>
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
              <MobileMenuLinks items={item.children} onNavigate={onNavigate} />
            </details>
          ) : (
            <a href={item.href ?? "/solutions"} onClick={onNavigate}>{item.label}</a>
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
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const expertiseButtonRef = useRef<HTMLButtonElement | null>(null);
  const industriesButtonRef = useRef<HTMLButtonElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOpen(false);
    setExpertiseOpen(false);
    setIndustriesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!expertiseOpen && !industriesOpen) return;
    function closeOnOutsidePointer(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setExpertiseOpen(false);
        setIndustriesOpen(false);
        if (open) setOpen(false);
      }
    }
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [expertiseOpen, industriesOpen, open]);

  function closeMenu(returnFocus = false) {
    setOpen(false);
    setExpertiseOpen(false);
    setIndustriesOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }

  function closeExpertise(returnFocus = false) {
    setExpertiseOpen(false);
    if (returnFocus) expertiseButtonRef.current?.focus();
  }

  function closeIndustries(returnFocus = false) {
    setIndustriesOpen(false);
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
          {nav.map((n) => n.href === "/solutions" ? (
            <div className="nav-expertise" key={n.href}>
              <a href={n.href} aria-current={n.href === pathname ? "page" : undefined} onClick={() => closeMenu()}>{n.label}</a>
              <button
                ref={expertiseButtonRef}
                className="nav-disclosure-toggle"
                type="button"
                aria-label={expertiseOpen ? "Close Our Expertise menu" : "Open Our Expertise menu"}
                aria-expanded={expertiseOpen}
                aria-controls="expertise-mega-menu"
                onClick={() => {
                  setIndustriesOpen(false);
                  setExpertiseOpen((isOpen) => !isOpen);
                }}
              >
                <ChevronDown aria-hidden="true" />
              </button>
              <div id="expertise-mega-menu" className="mega-menu" hidden={!expertiseOpen}>
                <nav className="mega-menu-desktop" aria-label="Our Expertise">
                  {expertiseMenu.map((category) => (
                    <section className="mega-menu-category" key={category.label}>
                      <h2>{category.label}</h2>
                      {category.children && <DesktopMenuLinks items={category.children} onNavigate={() => closeExpertise()} />}
                    </section>
                  ))}
                </nav>
                <div className="mega-menu-mobile">
                  {expertiseMenu.map((category) => (
                    <details className="mega-mobile-category" key={category.label}>
                      <summary>{category.label}</summary>
                      {category.children && <MobileMenuLinks items={category.children} onNavigate={() => closeMenu()} />}
                    </details>
                  ))}
                </div>
              </div>
            </div>
          ) : n.href === "/industries" ? (
            <div className="nav-industries" key={n.href}>
              <button
                ref={industriesButtonRef}
                className="nav-industries-toggle"
                type="button"
                aria-expanded={industriesOpen}
                aria-controls="industries-mega-menu"
                onClick={() => {
                  setExpertiseOpen(false);
                  setIndustriesOpen((isOpen) => !isOpen);
                }}
              >
                <span>{n.label}</span>
                <ChevronDown aria-hidden="true" />
              </button>
              <div id="industries-mega-menu" className="mega-menu industries-mega-menu" hidden={!industriesOpen}>
                <nav className="industry-menu-grid" aria-label="Industries">
                  {industriesMenu.map((industry) => (
                    <a
                      className="industry-menu-link"
                      href={industry.href}
                      key={industry.label}
                      onClick={() => open ? closeMenu() : closeIndustries()}
                    >
                      {industry.label}
                    </a>
                  ))}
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
