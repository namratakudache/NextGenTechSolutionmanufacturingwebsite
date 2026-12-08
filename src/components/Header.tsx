"use client";
import { useState } from "react";
import { site, nav } from "@/config/site";
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="util"><div className="wrap">
        <span>Phone: {site.phone}</span><span>Email: {site.email}</span><span>{site.location}</span>
        {site.socials.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}
      </div></div>
      <header className="hdr"><div className="wrap">
        <a className="logo" href="/">{site.name}</a>
        <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav id="nav" aria-label="Main" className={`nav${open ? " open" : ""}`}>
          {nav.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
          <a className="btn" href="/#contact" onClick={() => setOpen(false)}>Request a Quote</a>
        </nav>
      </div></header>
    </>
  );
}
