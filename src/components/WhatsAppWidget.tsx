"use client";
import { useEffect, useRef, useState } from "react";
import { site, isPlaceholder } from "@/config/site";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
const wa = (text: string) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;






// EDITABLE quick replies: either a site section (href) or a WhatsApp message (message)
const replies = [
  { label: "Products and services", href: "/solutions" },
  { label: "Request a quote", href: "/contact" },
  { label: "Talk to our team", message: site.whatsappGreeting },
];
export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const ready = !!site.whatsappNumber && !isPlaceholder(site.whatsappNumber);
const widgetRef = useRef<HTMLDivElement>(null);
useEffect(() => {
  if (!open) return;

  function handleOutsidePointer(event: PointerEvent) {
    if (!widgetRef.current?.contains(event.target as Node)) {
      setOpen(false);
    }
  }

  document.addEventListener("pointerdown", handleOutsidePointer);
  return () => document.removeEventListener("pointerdown", handleOutsidePointer);
}, [open]);

  function closePanel() {
    setOpen(false);
    toggleButtonRef.current?.focus();
  }

  return (
    <div className="wa" ref={widgetRef}>
      {open && (
        <div id="wa-panel" className="wa-panel" role="dialog" aria-labelledby="wa-panel-title" onKeyDown={(e) => e.key === "Escape" && closePanel()}>
          <header><strong id="wa-panel-title">Chat with us</strong><button ref={closeButtonRef} type="button" onClick={closePanel} aria-label="Close chat panel">&times;</button></header>
          <div className="in">
            <p style={{ margin: 0 }}>Hello. How can we help? (Menu only; replies come from our team on WhatsApp.)</p>
            {replies.map((r) => r.href ? <a key={r.label} href={r.href} onClick={() => setOpen(false)}>{r.label}</a>
              : ready ? <a key={r.label} href={wa(r.message!)} target="_blank" rel="noopener noreferrer">{r.label}</a>
              : <p key={r.label} className="note">WhatsApp number not configured. Set NEXT_PUBLIC_WHATSAPP_NUMBER.</p>)}
          </div>
        </div>
      )}
     <button
  ref={toggleButtonRef}
  type="button"
  className="wa-btn"
  aria-label={open ? "Close WhatsApp chat options" : "Open WhatsApp chat options"}
  aria-controls="wa-panel"
  aria-expanded={open}
  title="WhatsApp"
  onClick={() => setOpen(!open)}
>
  <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
</button>
    </div>
  );
}
