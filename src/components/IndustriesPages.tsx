// import ExpertiseImagePlaceholder from "@/components/ExpertiseImagePlaceholder";
// import { ArrowRight, ChevronRight } from "lucide-react";
// import { industries, type IndustryProfile } from "@/config/industries";

// function IndustryBreadcrumbs({ current }: { current: string }) {
//   return <nav className="expertise-breadcrumbs industry-breadcrumbs" aria-label="Breadcrumb">
//     <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{current}</span>
//   </nav>;
// }

// function IndustryCard({ industry, index }: { industry: IndustryProfile; index: number }) {
//   return <a className="industry-card" href={`/industries#industry-${industry.slug}`}>
//     {/* <div className="industry-card-image"><img className="industry-card-photo" src={industry.heroImage} alt={industry.heroImageAlt} loading="lazy" /><span className="industry-card-number">{String(index + 1).padStart(2, "0")}</span></div> */}
//     <div className="industry-card-copy"><h3>{industry.title}</h3><p>{industry.description}</p></div>
//   </a>;
// }

// export function IndustriesLandingPage() {
//   return <div className="expertise-page industries-page">
//     <section className="industry-hero" aria-labelledby="industry-hero-title">
//       <div className="industry-hero-visual" aria-hidden="true"><div className="expertise-blueprint-lines" /></div><div className="industry-hero-overlay" />
//       <div className="wrap industry-hero-content"><IndustryBreadcrumbs current="Industries" /><p className="expertise-eyebrow">Industries We Serve</p><h1 id="industry-hero-title">Engineering Solutions<br /><span>Across Industries</span></h1><p>Supporting diverse industrial sectors through engineering expertise, manufacturing capabilities, and customised automation solutions.</p><a className="expertise-button" href="#industries-list">Explore Industries <ChevronRight aria-hidden="true" /></a></div>
//     </section>

//     <section className="industry-intro section" aria-labelledby="industry-intro-title"><div className="wrap industry-intro-grid">
//       {/* <div className="industry-intro-copy"><p className="expertise-kicker">Our Industry Expertise</p></div> */}
//       {/* <ExpertiseImagePlaceholder label="Modern industrial manufacturing facility" /> */}
//     </div></section>

//     <section id="industries-list" className="industry-list section" aria-labelledby="industry-list-title"><div className="wrap">
//       <header className="expertise-section-heading"><div><p className="expertise-kicker">Our Industries</p><h2 id="industry-list-title">Industries we support</h2></div><p>Explore the industries where our engineering and manufacturing capabilities can make a difference.</p></header>
//       <div className="industry-card-grid">{industries.map((industry, index) => <IndustryCard industry={industry} index={index} key={industry.slug} />)}</div>
//     </div></section>

//     {/* {industries.map((industry, index) => <IndustryProfileSection industry={industry} index={index} key={industry.slug} />)} */}

//     <IndustryCallToAction title="Looking for the right engineering solution?" description="Let's discuss your industry requirements and explore how our engineering and manufacturing capabilities can support your operations." />
//   </div>;
// }

// function IndustryFocusSection({ title, description, imageLabel, image, imageAlt, index }: { title: string; description: string; imageLabel: string; image?: string; imageAlt?: string; index: number }) {
//   return <article className={`industry-focus${index % 2 ? " industry-focus-reverse" : ""}`}>
//     {image ? <img className="industry-focus-photo" src={image} alt={imageAlt ?? imageLabel} loading="lazy" /> : <ExpertiseImagePlaceholder label={imageLabel} />}
//     <div className="industry-focus-copy"><p className="expertise-kicker">Application {String(index + 1).padStart(2, "0")}</p><h3>{title}</h3><p>{description}</p><p className="industry-requirement-note">Application details can be tailored to confirmed project requirements.</p></div>
//   </article>;
// }

// function IndustryProfileSection({ industry, index }: { industry: IndustryProfile; index: number }) {
//   return 
//   // <article id={`industry-${industry.slug}`} className="industry-profile" aria-labelledby={`industry-title-${industry.slug}`}>
//     {/* <section className="industry-detail-intro section"><div className="wrap industry-detail-intro-grid"><div><p className="expertise-kicker">Industry {String(index + 1).padStart(2, "0")}</p><h2 id={`industry-title-${industry.slug}`}>{industry.title}</h2><p>{industry.introduction}</p><p>{industry.description}</p></div></div></section> */}
//     {/* <section className="industry-focus-section section" aria-labelledby={`industry-focus-${industry.slug}`}><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Industry Requirements & Applications</p><h2 id={`industry-focus-${industry.slug}`}>Areas to explore</h2></div><p>Review the needs of your operation with an engineering scope based on the details of your application.</p></header><div className="industry-focus-list">{industry.focus.map((item, focusIndex) => <IndustryFocusSection key={item.title} {...item} index={focusIndex} />)}</div>{industry.complianceNote && <p className="industry-compliance-note">{industry.complianceNote}</p>}</div></section> */}
//     {/* <section className="industry-capabilities section" aria-labelledby={`industry-capabilities-${industry.slug}`}><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Our Engineering Capabilities</p><h2 id={`industry-capabilities-${industry.slug}`}>Relevant capabilities</h2></div><p>Explore related machining, fabrication, machinery, and engineering pages.</p></header><div className="industry-capability-grid">{industry.capabilities.map((capability, capabilityIndex) => <a className="industry-capability-card" href={capability.href} key={`${capability.href}-${capability.label}`}><span className="industry-capability-number">{String(capabilityIndex + 1).padStart(2, "0")}</span><span>{capability.label}</span><ArrowRight aria-hidden="true" /></a>)}</div></div></section> */}
//     {/* <section className="industry-gallery section"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Project Gallery</p><h2>{industry.title} imagery</h2></div><p>Placeholders are ready for approved industry and machinery photography.</p></header><div className="industry-gallery-grid">{industry.gallery.map((item, galleryIndex) => typeof item === "string" ? <ExpertiseImagePlaceholder label={item} variant="gallery" key={`${industry.slug}-gallery-${galleryIndex}`} /> : <img className="industry-gallery-photo" src={item.image} alt={item.alt} loading="lazy" key={item.image} />)}</div></div></section> */}
//   // </article>;
// }

// function IndustryCallToAction({ title, description }: { title: string; description: string }) {
//   return <section className="industry-final-cta"><div className="wrap industry-final-cta-inner"><div><p className="expertise-kicker">Start a Conversation</p><h2>{title}</h2><p>{description}</p></div><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>;
// }


import { ArrowRight, ChevronRight } from "lucide-react";
import { industries } from "@/config/industries";

function IndustryBreadcrumbs({ current }: { current: string }) {
  return (
    <nav
      className="expertise-breadcrumbs industry-breadcrumbs"
      aria-label="Breadcrumb"
    >
      <a href="/">Home</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}

function IndustryCard({
  industry,
}: {
  industry: (typeof industries)[number];
}) {
  return (
    <article id={`industry-${industry.slug}`} className="industry-card" aria-labelledby={`industry-title-${industry.slug}`}>
      <div className="industry-card-image">
        <img
          className="industry-card-photo"
          src={industry.image}
        alt={industry.imageLabel}
          loading="lazy"
        />
      </div>

      <div className="industry-card-copy">
        <h3 id={`industry-title-${industry.slug}`}>{industry.title}</h3>
        <p>{industry.description}</p>
      </div>
    </article>
  );
}

export function IndustriesLandingPage() {
  return (
    <div className="expertise-page industries-page">

      {/* Hero Section */}
      <section
        className="industry-hero"
        aria-labelledby="industry-hero-title"
      >
        <div className="industry-hero-visual" aria-hidden="true">
          <div className="expertise-blueprint-lines" />
        </div>

        <div className="industry-hero-overlay" />

        <div className="wrap industry-hero-content">
          <IndustryBreadcrumbs current="Industries" />

          <p className="expertise-eyebrow">Industries We Serve</p>

          <h1 id="industry-hero-title">
            Engineering Solutions
            <br />
            <span>Across Industries</span>
          </h1>

          <p>
            Supporting diverse industrial sectors through engineering
            expertise, manufacturing capabilities, and customised
            automation solutions.
          </p>

          <a className="expertise-button" href="#industries-list">
            Explore Industries
            <ChevronRight aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Industries Cards Section */}
      <section
        id="industries-list"
        className="industry-list section"
        aria-labelledby="industry-list-title"
      >
        <div className="wrap">

          <header className="expertise-section-heading">
            <div>
              <p className="expertise-kicker">Our Industries</p>
              <h2 id="industry-list-title">
                Industries We Support
              </h2>
            </div>

            <p>
              Explore the industries where our engineering and
              manufacturing capabilities can make a difference.
            </p>
          </header>

          <div className="industry-card-grid">
            {industries.map((industry) => (
              <IndustryCard
                industry={industry}
                key={industry.slug}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Contact CTA Section */}
      <IndustryCallToAction
        title="Looking for the right engineering solution?"
        description="Let's discuss your industry requirements and explore how our engineering and manufacturing capabilities can support your operations."
      />

    </div>
  );
}

function IndustryCallToAction({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="industry-final-cta">
      <div className="wrap industry-final-cta-inner">

        <div>
          <p className="expertise-kicker">Start a Conversation</p>

          <h2>{title}</h2>

          <p>{description}</p>
        </div>

        <a className="expertise-button" href="/contact">
          Request a Quote
          <ArrowRight aria-hidden="true" />
        </a>

      </div>
    </section>
  );
}
