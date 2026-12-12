"use client";
import { useState } from "react";
import { site, nav } from "@/config/site";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="util">
  <div className="wrap">
    <span className="util-item">
      <FontAwesomeIcon icon={faPhone} className="contact-icon" aria-hidden="true" />
       {site.phone}
    </span>

    <span className="util-item">
      <FontAwesomeIcon icon={faEnvelope} className="contact-icon" aria-hidden="true" />
      {site.email}
    </span>

    {/* <span className="util-item">
      <FontAwesomeIcon icon={faLocationDot} className="contact-icon" aria-hidden="true" />
      {site.location}
    </span> */}

    {site.socials.map((s) => (
      <a key={s.href} href={s.href}>
        {s.label}
      </a>
    ))}
  </div>
</div>
      <header className="hdr"><div className="wrap">
        <a className="logo" href="/">{site.name}</a>
        <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav id="nav" aria-label="Main" className={`nav${open ? " open" : ""}`}>
          {nav.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
          <a className="btn btn-quote nav-quote" href="/contact" onClick={() => setOpen(false)}>Request a Quote</a>
        </nav>
      </div></header>
    </>
  );
}
