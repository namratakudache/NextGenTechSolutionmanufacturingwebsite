import { hero } from "@/config/site";

export default function HeroContent() {
  return (
    <div className="wrap hero-content">
      <p className="hero-eyebrow">
        Industrial Automation, Precision Machining &amp; fixtures
      </p>

      <h1 id="h-hero">{hero.headline}</h1>

      <p className="hero-description">{hero.sub}</p>

      <div className="row">
        <a className="btn btn-quote" href="/contact">
          Discuss Your Project
        </a>

        <a className="btn ghost" href="/expertise">
          Explore Our Expertise
        </a>
      </div>

      <ul className="hero-capabilities" aria-label="Core capabilities">
        <li>Industrial Automation</li>
        <li>Precision Components</li>
        <li>Custom Machine Design</li>
      </ul>
    </div>
  );
}
