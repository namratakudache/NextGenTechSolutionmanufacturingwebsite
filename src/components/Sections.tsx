import { hero, intro, visionMission, solutions, capabilities, industries, quality, site } from "@/config/site";
const Ph = ({ label }: { label: string }) => <div className="ph" role="img" aria-label={`Placeholder: ${label}`}>Image placeholder: {label}</div>;
export function Hero() {
  return (
    <section className="hero" aria-labelledby="h-hero"><div className="wrap">
      <h1 id="h-hero">{hero.headline}</h1><p>{hero.sub}</p>
      <div className="row"><a className="btn btn-quote" href="/#contact">Request a Quote</a><a className="btn ghost" href="/#solutions">Explore solutions</a></div>
    </div></section>
  );
}
export function HomeIntroduction() {
  return (
    <section className="home-intro section" aria-labelledby="h-home-intro">
      <div className="wrap home-intro-layout">
        <div className="home-intro-copy">
          <p className="eyebrow"><h3>Welcome to NextGenTech Solution</h3></p>
          <h2 id="h-home-intro">{intro.title}</h2>
          <p>
            Nextgen Tech Solution provides precision manufacturing and industrial
            automation solutions tailored to customer requirements. We work with
            clients to understand their specifications and support projects with
            a focus on engineering, quality, and dependable service.
          </p>
        </div>
        <div
          className="home-intro-placeholder"
          role="img"
          aria-label="Replaceable placeholder for an approved company image or video"
        >
          <span>Company image or video</span>
          <small>Replace with approved local media</small>
        </div>
      </div>
    </section>
  );
}
export function VisionMission() {
  return (
    <section className="vision-mission section" aria-label="Vision and mission">
      <div className="wrap vision-mission-grid">
        <article className="vision-mission-item" aria-labelledby="h-vision">
          <h2 id="h-vision">Vision</h2>
          <p>{visionMission.vision}</p>
        </article>
        <article className="vision-mission-item" aria-labelledby="h-mission">
          <h2 id="h-mission">Mission</h2>
          <p>{visionMission.mission}</p>
        </article>
      </div>
    </section>
  );
}
export function Intro() {
  return (
    <section id="about" className="section" aria-labelledby="h-about">
  {/* <div className="wrap">
      <h3 className="eyebrow">About Nextgen Tech Solution </h3>
    <h2 id="h-about">{intro.title}</h2>

    <div style={{ maxWidth: "46rem" }}>
      {intro.body.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>

    <div className="grid">
      {intro.values.map((v) => (
        <div className="card" key={v.title}>
          <div className="body">
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        </div>
      ))}
    </div>
  </div> */}
  <div className="wrap">
  <div className="intro-layout">
    <div>
      <h3 className="eyebrow">About Nextgen Tech Solution</h3>
      <h2 id="h-about">{intro.title}</h2>

      <div className="intro-copy">
        {intro.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>

    
      <div className="intro-media">
  <video controls playsInline preload="metadata">
    <source src="/videos/about-machining.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
</div>
{/* <div className="intro-media">
      <img
        src="/images/about-machining.jpg"
        alt="Precision machining at Nextgen Tech Solution"
      />
    </div> */}
  </div>

  <div className="grid">
    {intro.values.map((v) => (
      <div className="card" key={v.title}>
        <div className="body">
          <h3>{v.title}</h3>
          <p>{v.text}</p>
        </div>
      </div>
    ))}
  </div>
</div>
</section>
  );
}
export function Solutions() {
  return (
    <section id="solutions" className="section alt" aria-labelledby="h-sol"><div className="wrap">
      <h2 id="h-sol">Solutions</h2>
      <div className="grid">{solutions.map((s) => (
        <article className="card" key={s.title}><Ph label={s.title} />
          <div className="body"><h3>{s.title}</h3><p>{s.text}</p><a href={s.href}>Enquire about {s.title.toLowerCase()}</a></div></article>))}</div>
    </div></section>
  );
}
export function Capabilities() {
  return (
    <section id="capabilities" className="section" aria-labelledby="h-cap"><div className="wrap two">
      <div><h2 id="h-cap">{capabilities.title}</h2><p>{capabilities.body}</p></div><Ph label="shop floor or equipment" />
    </div></section>
  );
}
export function Industries() {
  return (
    <section id="industries" className="section alt" aria-labelledby="h-ind"><div className="wrap">
      <h2 id="h-ind">Industries served</h2>
      <p className="note">Sample industries. Replace with sectors you actually serve.</p><br />
      <div className="grid">{industries.map((i) => <div className="card" key={i}><div className="body"><h3>{i}</h3></div></div>)}</div>
    </div></section>
  );
}
export function Quality() {
  return (
    <section id="quality" className="section" aria-labelledby="h-q"><div className="wrap">
      <h2 id="h-q">{quality.title}</h2><p style={{ maxWidth: "46rem" }}>{quality.body}</p>
      {site.certifications.length > 0 && <ul aria-label="Certifications">{site.certifications.map((c) => <li key={c.name}>{c.name}</li>)}</ul>}
    </div></section>
  );
}
