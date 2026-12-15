import ExpertiseImagePlaceholder from "@/components/ExpertiseImagePlaceholder";
import { ArrowRight, ChevronRight } from "lucide-react";
import { industries, type IndustryProfile } from "@/config/industries";

function IndustryBreadcrumbs({ current, detail = false }: { current: string; detail?: boolean }) {
  return <nav className="expertise-breadcrumbs industry-breadcrumbs" aria-label="Breadcrumb">
    <a href="/">Home</a><span aria-hidden="true">/</span>
    {detail ? <><a href="/industries">Industries</a><span aria-hidden="true">/</span><span aria-current="page">{current}</span></> : <span aria-current="page">{current}</span>}
  </nav>;
}

function IndustryCard({ industry, index }: { industry: IndustryProfile; index: number }) {
  return <a className="industry-card" href={`/industries/${industry.slug}`}>
    <div className="industry-card-image"><ExpertiseImagePlaceholder label={industry.imageLabel} variant="card" /><span className="industry-card-number">{String(index + 1).padStart(2, "0")}</span></div>
    <div className="industry-card-copy"><h3>{industry.title}</h3><p>{industry.description}</p><span className="industry-card-link">Explore more <ArrowRight aria-hidden="true" /></span></div>
  </a>;
}

export function IndustriesLandingPage() {
  return <div className="expertise-page industries-page">
    <section className="industry-hero" aria-labelledby="industry-hero-title">
      <div className="industry-hero-visual" aria-hidden="true"><div className="expertise-blueprint-lines" /></div><div className="industry-hero-overlay" />
      <div className="wrap industry-hero-content"><IndustryBreadcrumbs current="Industries" /><p className="expertise-eyebrow">Industries We Serve</p><h1 id="industry-hero-title">Engineering Solutions<br /><span>Across Industries</span></h1><p>Supporting diverse industrial sectors through engineering expertise, manufacturing capabilities, and customised automation solutions.</p><a className="expertise-button" href="#industries-list">Explore Industries <ChevronRight aria-hidden="true" /></a></div>
    </section>

    <section className="industry-intro section" aria-labelledby="industry-intro-title"><div className="wrap industry-intro-grid">
      <div className="industry-intro-copy"><p className="expertise-kicker">Our Industry Expertise</p><h2 id="industry-intro-title">Supporting industries through engineering</h2><p>Nextgen Tech Solution brings together manufacturing, engineering, and automation capabilities to support the requirements of different industrial sectors. We focus on understanding industry-specific challenges and developing solutions aligned with individual operational needs.</p><p>Project scope and technical requirements are discussed for each application, with company-specific examples added when verified and approved.</p></div>
      <ExpertiseImagePlaceholder label="Modern industrial manufacturing facility" />
    </div></section>

    <section id="industries-list" className="industry-list section" aria-labelledby="industry-list-title"><div className="wrap">
      <header className="expertise-section-heading"><div><p className="expertise-kicker">Our Industries</p><h2 id="industry-list-title">Industries we support</h2></div><p>Explore the industries where our engineering and manufacturing capabilities can make a difference.</p></header>
      <div className="industry-card-grid">{industries.map((industry, index) => <IndustryCard industry={industry} index={index} key={industry.slug} />)}</div>
    </div></section>

    <IndustryCallToAction title="Looking for the right engineering solution?" description="Let's discuss your industry requirements and explore how our engineering and manufacturing capabilities can support your operations." />
  </div>;
}

function IndustryFocusSection({ title, description, imageLabel, index }: { title: string; description: string; imageLabel: string; index: number }) {
  return <article className={`industry-focus${index % 2 ? " industry-focus-reverse" : ""}`}>
    <ExpertiseImagePlaceholder label={imageLabel} />
    <div className="industry-focus-copy"><p className="expertise-kicker">Application {String(index + 1).padStart(2, "0")}</p><h3>{title}</h3><p>{description}</p><p className="industry-requirement-note">Application details can be tailored to confirmed project requirements.</p></div>
  </article>;
}

function IndustryCallToAction({ title, description }: { title: string; description: string }) {
  return <section className="industry-final-cta"><div className="wrap industry-final-cta-inner"><div><p className="expertise-kicker">Start a Conversation</p><h2>{title}</h2><p>{description}</p></div><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>;
}

export function IndustryDetailPage({ industry }: { industry: IndustryProfile }) {
  const related = industries.filter((item) => item.slug !== industry.slug).slice(0, 3);
  return <div className="expertise-page industries-page">
    <section className="industry-detail-hero" aria-labelledby="industry-detail-title"><div className="industry-detail-visual" aria-hidden="true"><div className="expertise-blueprint-lines" /></div><div className="industry-detail-overlay" /><div className="wrap industry-detail-content">
      <IndustryBreadcrumbs current={industry.title} detail /><p className="expertise-eyebrow">Industries We Serve</p><h1 id="industry-detail-title">{industry.title}</h1><p>{industry.introduction}</p><a className="expertise-button" href="/contact">Discuss Your Requirements <ArrowRight aria-hidden="true" /></a>
    </div></section>

    <section className="industry-detail-intro section"><div className="wrap industry-detail-intro-grid"><div><p className="expertise-kicker">Industry Overview</p><h2>Engineering support shaped around your requirements</h2><p>{industry.introduction}</p><p>{industry.description}</p></div><div className="industry-detail-callout"><span>Project Scope</span><p>Capabilities and applications are discussed against confirmed drawings, operating requirements, and project specifications.</p></div></div></section>

    <section className="industry-focus-section section" aria-labelledby="industry-focus-title"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Industry Requirements & Applications</p><h2 id="industry-focus-title">Areas to explore</h2></div><p>Review the needs of your operation with an engineering scope based on the details of your application.</p></header>
      <div className="industry-focus-list">{industry.focus.map((item, index) => <IndustryFocusSection key={item.title} {...item} index={index} />)}</div>
      {industry.complianceNote && <p className="industry-compliance-note">{industry.complianceNote}</p>}
    </div></section>

    <section className="industry-capabilities section" aria-labelledby="industry-capabilities-title"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Our Engineering Capabilities</p><h2 id="industry-capabilities-title">Relevant capabilities</h2></div><p>Explore related machining, fabrication, machinery, and engineering pages.</p></header>
      <div className="industry-capability-grid">{industry.capabilities.map((capability, index) => <a className="industry-capability-card" href={capability.href} key={`${capability.href}-${capability.label}`}><span className="industry-capability-number">{String(index + 1).padStart(2, "0")}</span><span>{capability.label}</span><ArrowRight aria-hidden="true" /></a>)}</div>
    </div></section>

    <section className="industry-gallery section"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Project Gallery</p><h2>Industry imagery</h2></div><p>Placeholders are ready for approved industry and machinery photography.</p></header><div className="industry-gallery-grid">{industry.gallery.map((label) => <ExpertiseImagePlaceholder label={label} variant="gallery" key={label} />)}</div></div></section>

    <section className="industry-related section"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Related Industries</p><h2>Other sectors we support</h2></div></header><div className="industry-related-grid">{related.map((item) => <a className="industry-related-card" href={`/industries/${item.slug}`} key={item.slug}><span>{item.title}</span><ArrowRight aria-hidden="true" /></a>)}</div></div></section>

    <IndustryCallToAction title="Looking for the right engineering solution?" description="Let's discuss your industry requirements and explore how our engineering and manufacturing capabilities can support your operations." />
  </div>;
}

export function getIndustry(slug: string) { return industries.find((industry) => industry.slug === slug); }
