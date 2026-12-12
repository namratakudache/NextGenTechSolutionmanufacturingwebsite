"use client";
import { useState } from "react";
import { site, isPlaceholder } from "@/config/site";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
const wa = (text: string) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
// EDITABLE quick replies: either a site section (href) or a WhatsApp message (message)
const replies = [
  { label: "Products and services", href: "/#solutions" },
  { label: "Request a quote", href: "/#contact" },
  { label: "Talk to our team", message: site.whatsappGreeting },
];
export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const ready = !!site.whatsappNumber && !isPlaceholder(site.whatsappNumber);
  return (
    <div className="wa">
      {open && (
        <div className="wa-panel" role="dialog" aria-label="Chat options" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
          <header><strong>Chat with us</strong><button onClick={() => setOpen(false)} aria-label="Close chat panel">&times;</button></header>
          <div className="in">
            <p style={{ margin: 0 }}>Hello. How can we help? (Menu only; replies come from our team on WhatsApp.)</p>
            {replies.map((r) => r.href ? <a key={r.label} href={r.href} onClick={() => setOpen(false)}>{r.label}</a>
              : ready ? <a key={r.label} href={wa(r.message!)} target="_blank" rel="noopener noreferrer">{r.label}</a>
              : <p key={r.label} className="note">WhatsApp number not configured. Set NEXT_PUBLIC_WHATSAPP_NUMBER.</p>)}
          </div>
        </div>
      )}
     <button
  className="wa-btn"
  aria-label="Open WhatsApp chat"
  aria-expanded={open}
  title="WhatsApp"
  onClick={() => setOpen(!open)}
>
  <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
</button>
    </div>
  );
}
