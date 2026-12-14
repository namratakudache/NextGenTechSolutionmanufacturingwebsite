import { intro, solutions } from "@/config/site";
import { Cog, DraftingCompass, Factory, Ruler, Settings } from "lucide-react";
import HeroContent from "@/components/HeroContent";
const serviceIcons = [DraftingCompass, Settings, Cog, Factory, Ruler];
export function Hero() {
  return (
    <section className="hero" aria-labelledby="h-hero">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/videos/manufacturing.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay" aria-hidden="true" />

      <HeroContent />
    </section>
  );
}
export function HomeIntroduction() {
  return (
    <section className="home-intro section" aria-labelledby="h-home-intro">
      <div className="wrap home-intro-layout">
        <div className="home-intro-copy">
          <p className="eyebrow">Welcome to NextGenTech Solution</p>
          <h2 id="h-home-intro">{intro.title}</h2>
          <p>
            Nextgen Tech Solution provides precision manufacturing and industrial
            automation solutions tailored to customer requirements. We work with
            clients to understand their specifications and support projects with
            a focus on engineering, quality, and dependable service.
          </p>
        </div>
        <div className="home-intro-visual" aria-hidden="true">
          <div className="home-intro-visual-grid">
            <span><Factory /><b>Machining</b></span>
            <span><Cog /><b>Automation</b></span>
          </div>
          <div className="home-intro-visual-line" />
          <small>Precision Engineering</small>
        </div>
      </div>
    </section>
  );
}
export function Intro() {
  return (
    <section id="about" className="about-page section" aria-labelledby="h-about">
      <div className="wrap">
        <div className="about-layout">
          <div className="about-copy">
            <p className="about-eyebrow">About Nextgen Tech Solution</p>
            <h1 id="h-about">{intro.title}</h1>
            <div className="about-story">
              {intro.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="about-media" aria-hidden="true">
            <div className="about-media-visual">
              <Factory />
              <span>Precision Engineering</span>
            </div>
          </div>
        </div>

        <section className="about-values" aria-labelledby="about-values-title">
          <header className="about-values-heading">
            <p className="about-eyebrow">What guides us</p>
            <h2 id="about-values-title">Our Values</h2>
          </header>
          <div className="about-values-grid">
            {intro.values.map((value) => (
              <article className="about-value-card" key={value.title}>
                <span className="about-value-mark" aria-hidden="true" />
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
export function Solutions() {
  return (
    <section id="solutions" className="solutions-page section alt" aria-labelledby="h-sol"><div className="wrap">
      <p className="solutions-eyebrow">OUR EXPERTISE</p>
      <h1 id="h-sol">Solutions</h1>
      <div className="solutions-grid">{solutions.map((solution, index) => {
        const Icon = serviceIcons[index % serviceIcons.length];
        return (
          <article className="solution-card" key={solution.title}>
            <span className="solution-icon" aria-hidden="true"><Icon /></span>
            <h2>{solution.title}</h2>
            <a href={solution.href}>Enquire about {solution.title.toLowerCase()}</a>
          </article>
        );
      })}</div>
    </div></section>
  );
}
