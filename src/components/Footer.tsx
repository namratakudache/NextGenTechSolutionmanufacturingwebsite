import { site, nav } from "@/config/site";
export default function Footer() {
  return (
    <footer className="ftr"><div className="wrap">
      <div className="grid">
        <div><strong>{site.name}</strong><p>{site.description}</p></div>
        <nav aria-label="Footer"><ul>{nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}</ul></nav>
        <address style={{ fontStyle: "normal" }}>{site.phone}<br />{site.email}<br />{site.location}</address>
      </div>
      <p className="copy">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </div></footer>
  );
}
