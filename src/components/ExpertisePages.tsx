import ExpertiseImagePlaceholder from "@/components/ExpertiseImagePlaceholder";
import { capabilityCards, expertiseCategories, industrialAutomationSubcategories, pressMachineSubcategories, type ExpertiseCategory, type ExpertiseService, type ExpertiseSubcategory, type PressMachineSubcategory } from "@/config/expertise";
import { ArrowDownRight, ArrowRight, DraftingCompass, Factory, Cog, Settings2 } from "lucide-react";
import ExpertiseServiceImage from "@/components/ExpertiseServiceImage";

const features = [
  { title: "Engineering focused", text: "Start with the operating requirement, drawings, and constraints defined for each project.", Icon: DraftingCompass },
  { title: "Manufacturing capabilities", text: "Bring machining, fabrication, and equipment needs into one project conversation.", Icon: Factory },
  { title: "Customised solutions", text: "Shape the scope around the part, process, and production environment under discussion.", Icon: Settings2 },
  { title: "Industrial automation", text: "Explore equipment and automation options to support specialised operations.", Icon: Cog },
];

function Breadcrumbs({ current }: { current: string }) {
  return <nav className="expertise-breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/expertise">Our Expertise</a>{current !== "Our Expertise" && <><span aria-hidden="true">/</span><span aria-current="page">{current}</span></>}</nav>;
}

export function ExpertiseLandingPage() {
  return <div className="expertise-page">
    <section className="expertise-hero" aria-labelledby="expertise-hero-title">
      <div className="expertise-hero-visual" aria-hidden="true"><div className="expertise-blueprint-lines" /></div>
      <div className="expertise-hero-overlay" />
      <div className="wrap expertise-hero-content">
        <Breadcrumbs current="Our Expertise" />
        <p className="expertise-eyebrow">Our Capabilities</p>
        <h1 id="expertise-hero-title">Engineering Expertise.<br /><span>Industrial Precision.</span></h1>
        <p>From precision machining and fabrication to advanced automation systems, we deliver engineering solutions designed around your manufacturing requirements.</p>
        <div className="expertise-actions"><a className="expertise-button" href="#capabilities">Explore Our Capabilities <ArrowDownRight aria-hidden="true" /></a><a className="expertise-button expertise-button-outline" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div>
        <span className="expertise-hero-index" aria-hidden="true">01 / 04 <i /></span>
      </div>
    </section>

    <section className="expertise-intro section" aria-labelledby="expertise-intro-title">
      <div className="wrap expertise-intro-grid">
        <div className="expertise-intro-copy"><p className="expertise-kicker">What We Do</p><h2 id="expertise-intro-title">Engineering capabilities that drive industry</h2><p>At Nextgen Tech Solution, we bring together machining, fabrication, automated machinery, and engineering expertise to support diverse industrial manufacturing requirements.</p><p>We work from the needs of each project, helping clarify the scope and discuss an approach suited to the manufacturing requirement.</p><a className="expertise-text-link" href="/contact">Discuss your requirements <ArrowRight aria-hidden="true" /></a></div>
        <ExpertiseImagePlaceholder label="Industrial manufacturing facility" />
      </div>
    </section>

    <section id="capabilities" className="expertise-capabilities section" aria-labelledby="expertise-capabilities-title">
      <div className="wrap">
        <header className="expertise-section-heading"><div><p className="expertise-kicker">Our Capabilities</p><h2 id="expertise-capabilities-title">Comprehensive engineering solutions</h2></div><p>Explore our range of manufacturing and automation capabilities.</p></header>
        <div className="expertise-card-grid">{capabilityCards.map((card) => <a className="expertise-card" href={`/expertise/${card.slug}`} key={card.slug}>
          <div className="expertise-card-image"><img
  src={card.image}
  alt={card.title}
  className="expertise-card-photo"
  loading="lazy"
/></div>
          <div className="expertise-card-copy"><h3>{card.title}</h3><p>{card.description}</p><span className="expertise-card-link">Explore more <ArrowRight aria-hidden="true" /></span></div>
        </a>)}</div>
      </div>
    </section>

    <section className="expertise-why section" aria-labelledby="expertise-why-title"><div className="wrap">
      <header className="expertise-section-heading expertise-section-heading-light"><div><p className="expertise-kicker">How We Work</p><h2 id="expertise-why-title">Built around your engineering requirements</h2></div><p>Every project starts with understanding the manufacturing need and the details that shape a suitable solution.</p></header>
      <div className="expertise-feature-grid">{features.map(({ title, text, Icon }, index) => <article className="expertise-feature" key={title}><span className="expertise-feature-number">0{index + 1}</span><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>

    <section className="expertise-final-cta"><div className="wrap expertise-final-cta-inner"><div><p className="expertise-kicker">Start a Conversation</p><h2>Let's build your next engineering solution</h2><p>Have a manufacturing or automation requirement? Let's discuss how we can support your project.</p></div><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>
  </div>;
}

export function PressMachinesOverviewPage() {
  return <div className="expertise-page expertise-detail-page">
    <section className="expertise-detail-hero" aria-labelledby="press-overview-title"><div className="expertise-detail-visual" aria-hidden="true"><div className="expertise-blueprint-lines" /></div><div className="expertise-detail-overlay" /><div className="wrap expertise-detail-content"><Breadcrumbs current="Press Machines" /><p className="expertise-eyebrow">Our Capabilities</p><h1 id="press-overview-title">Press Machines</h1><p>We provide industrial press machine solutions for forming, joining, insertion, and assembly processes. Hydraulic, pneumatic, and hydro-pneumatic arrangements can be engineered around the operation, component, tooling, and workstation requirements.</p><a className="expertise-button" href="/contact">Discuss a Press Requirement <ArrowRight aria-hidden="true" /></a></div></section>
    <section className="expertise-category-overview section"><div className="wrap expertise-category-overview-inner"><p className="expertise-kicker">Capability Overview</p><p>Press selection and system layout depend on the required operation and production context. Our engineering approach considers the actuation method, press structure, tooling, workholding, controls, and operator interface as parts of the manufacturing solution.</p></div></section>
    <section className="expertise-capabilities section" aria-labelledby="press-types-title"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Press Machine Types</p><h2 id="press-types-title">Explore press systems</h2></div><p>Review the operating principles and applications for each press category.</p></header><div className="expertise-card-grid">{pressMachineSubcategories.map((press) => <a className="expertise-card" href={`/expertise/press-machines/${press.slug}`} key={press.slug}><div className="expertise-card-image"><ExpertiseServiceImage src={press.image} alt={press.title} /></div><div className="expertise-card-copy"><h3>{press.title}</h3><p>{press.description}</p><span className="expertise-card-link">Explore press type <ArrowRight aria-hidden="true" /></span></div></a>)}</div></div></section>
    <section className="expertise-final-cta"><div className="wrap expertise-final-cta-inner"><div><p className="expertise-kicker">Start a Conversation</p><h2>Plan your next press application</h2><p>Discuss the operation, component, and workstation requirements with our engineering team.</p></div><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>
  </div>;
}

export function PressMachineDetailPage({ press }: { press: PressMachineSubcategory }) {
  return <div className="expertise-page expertise-detail-page">
    <section className="expertise-detail-hero" aria-labelledby="press-detail-title"><div className="expertise-detail-visual" aria-hidden="true"><div className="expertise-blueprint-lines" /></div><div className="expertise-detail-overlay" /><div className="wrap expertise-detail-content"><nav className="expertise-breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/expertise">Our Expertise</a><span aria-hidden="true">/</span><a href="/expertise/press-machines">Press Machines</a><span aria-hidden="true">/</span><span aria-current="page">{press.title}</span></nav><p className="expertise-eyebrow">Press Machines</p><h1 id="press-detail-title">{press.title}</h1><p>{press.description}</p><a className="expertise-button" href="/contact">Enquire About This Press <ArrowRight aria-hidden="true" /></a></div></section>
    <section className="expertise-category-overview section"><div className="wrap expertise-category-overview-inner"><p className="expertise-kicker">Machine Overview</p><p>{press.description}</p></div></section>
    <section className="expertise-service-content section"><div className="wrap"><article className="expertise-service"><ExpertiseServiceImage src={press.image} alt={press.title} /><div className="expertise-service-copy"><p className="expertise-kicker">Press System</p><h3>{press.title}</h3><p>{press.description}</p><div className="expertise-detail-grid"><div><h4>Working Principle</h4><p>{press.workingPrinciple}</p></div><div><h4>Industrial Applications</h4><p>{press.applications}</p></div><div><h4>Engineering & Manufacturing</h4><p>{press.capabilities}</p></div></div></div></article></div></section>
    <section className="expertise-final-cta"><div className="wrap expertise-final-cta-inner"><div><p className="expertise-kicker">Let's Talk</p><h2>Have a press application in mind?</h2><p>Share the process and component requirements to discuss a suitable press system approach.</p></div><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>
  </div>;
}

function ServiceSection({ service, index }: { service: ExpertiseService; index: number }) {
  return (
    <article
      id={service.id}
      className={`expertise-service${index % 2 ? " expertise-service-reverse" : ""}`}
    >
      <ExpertiseServiceImage src={service.image} alt={service.title} />

      <div className="expertise-service-copy">
        <p className="expertise-kicker">
          Capability {String(index + 1).padStart(2, "0")}
        </p>

        <h3>{service.title}</h3>
        <p>{service.description}</p>
{/* 
        {(service.applications || service.technical) && <div className="expertise-detail-grid">
          {service.applications && <div><h4>Applications</h4><p>{service.applications}</p></div>}
          {service.technical && <div><h4>Technical Information</h4><p>{service.technical}</p></div>}
        </div>} */}

        <a className="expertise-text-link" href="/contact">
          Enquire about {service.title} <ArrowRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function Services({ category }: { category: ExpertiseCategory }) {
  if (!category.groups) return <div className="expertise-services-list">{category.services.map((service, index) => <ServiceSection service={service} index={index} key={service.id} />)}</div>;
  return <div className="expertise-services-list">{category.groups.map((group) => <section id={group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")} className="expertise-service-group" key={group.title} aria-labelledby={`group-${group.serviceIds[0]}`}>
    <header className="expertise-group-heading"><p className="expertise-kicker">Capability Group</p><h3 id={`group-${group.serviceIds[0]}`}>{group.title}</h3>{group.note && <p>{group.note}</p>}</header>
    {group.serviceIds.map((id) => { const service = category.services.find((item) => item.id === id)!; const index = category.services.indexOf(service); return <ServiceSection service={service} index={index} key={service.id} />; })}
  </section>)}</div>;
}

export function ExpertiseCategoryPage({ category }: { category: ExpertiseCategory }) {
  const related = expertiseCategories.filter((item) => item.slug !== category.slug).slice(0, 3);
  return <div className="expertise-page expertise-detail-page">
    <section className="expertise-detail-hero" aria-labelledby="expertise-detail-title"><div className="expertise-detail-visual" aria-hidden="true"><div className="expertise-blueprint-lines" /></div><div className="expertise-detail-overlay" /><div className="wrap expertise-detail-content"><Breadcrumbs current={category.title} /><p className="expertise-eyebrow">Our Capabilities</p><h1 id="expertise-detail-title">{category.title}</h1><p>{category.description}</p><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>
    <section className="expertise-category-overview section" aria-label="Category overview"><div className="wrap expertise-category-overview-inner"><p className="expertise-kicker">Capability Overview</p><p>{category.overview}</p></div></section>
<section className="expertise-service-content section">
  <div className="wrap">
    <Services category={category} />
  </div>
</section>    
<section className="expertise-related section"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Related Expertise</p><h2>Explore connected capabilities</h2></div></header><div className="expertise-related-grid">{related.map((item) => <a href={`/expertise/${item.slug}`} className="expertise-related-link" key={item.slug}><span>{item.title}</span><ArrowRight aria-hidden="true" /></a>)}</div></div></section>
    <section className="expertise-final-cta"><div className="wrap expertise-final-cta-inner"><div><p className="expertise-kicker">Let's Talk</p><h2>Have a project requirement?</h2><p>Let's discuss how we can support your manufacturing or automation project.</p></div><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>
  </div>;
}

export function IndustrialAutomationOverviewPage() {
  return <div className="expertise-page expertise-detail-page">
    <section className="expertise-detail-hero" aria-labelledby="automation-overview-title"><div className="expertise-detail-visual" aria-hidden="true"><div className="expertise-blueprint-lines" /></div><div className="expertise-detail-overlay" /><div className="wrap expertise-detail-content"><Breadcrumbs current="Industrial Automation" /><p className="expertise-eyebrow">Our Capabilities</p><h1 id="automation-overview-title">Industrial Automation</h1><p>We develop automation equipment and systems around manufacturing processes, components, and operating requirements. Explore our capabilities across assembly, machining, identification, inspection, robotics, and product handling.</p><a className="expertise-button" href="/contact">Discuss an Automation Requirement <ArrowRight aria-hidden="true" /></a></div></section>
    <section className="expertise-category-overview section"><div className="wrap expertise-category-overview-inner"><p className="expertise-kicker">Capability Overview</p><p>Our industrial automation offering covers dedicated systems and stations designed to support defined manufacturing operations. Each solution is considered in relation to the process steps, part handling, and interfaces involved.</p></div></section>
    <section className="expertise-capabilities section" aria-labelledby="automation-categories-title"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Industrial Automation</p><h2 id="automation-categories-title">Explore our capabilities</h2></div><p>Select a capability area to view its systems and applications.</p></header>
    <div className="expertise-card-grid">{industrialAutomationSubcategories.map((category) => <a className="expertise-card" href={`/expertise/industrial-automation/${category.slug}`} key={category.slug}><div className="expertise-card-image">
     <ExpertiseServiceImage src={category.image || category.items[0]?.image} alt={category.title} /></div><div className="expertise-card-copy"><h3>{category.title}</h3><p>{category.description}</p><span className="expertise-card-link">Explore capability <ArrowRight aria-hidden="true" /></span></div></a>)}</div></div></section>
    <section className="expertise-final-cta"><div className="wrap expertise-final-cta-inner"><div><p className="expertise-kicker">Start a Conversation</p><h2>Discuss your automation requirement</h2><p>Share the process or equipment need with our team to begin a conversation about a suitable approach.</p></div><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>
  </div>;
}

export function IndustrialAutomationCategoryPage({ category }: { category: ExpertiseSubcategory }) {
  return <div className="expertise-page expertise-detail-page">
    <section className="expertise-detail-hero" aria-labelledby="automation-category-title"><div className="expertise-detail-visual" aria-hidden="true"><div className="expertise-blueprint-lines" /></div><div className="expertise-detail-overlay" /><div className="wrap expertise-detail-content"><nav className="expertise-breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/expertise">Our Expertise</a><span aria-hidden="true">/</span><a href="/expertise/industrial-automation">Industrial Automation</a><span aria-hidden="true">/</span><span aria-current="page">{category.title}</span></nav><p className="expertise-eyebrow">Industrial Automation</p><h1 id="automation-category-title">{category.title}</h1><p>{category.description}</p><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>
    <section className="expertise-category-overview section"><div className="wrap expertise-category-overview-inner"><p className="expertise-kicker">Capability Overview</p><p>{category.description}</p></div></section>
    <section className="expertise-service-content section" aria-labelledby="automation-subcategory-title"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Systems & Applications</p><h2 id="automation-subcategory-title">{category.title}</h2></div><p>Explore the systems and applications within this capability area.</p></header><div className="automation-subcategory-grid">{category.items.map((item) => <article className="automation-subcategory-card" key={item.slug}><ExpertiseServiceImage src={item.image} alt={item.title} /><div className="automation-subcategory-copy"><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></div></section>
    <section className="expertise-final-cta"><div className="wrap expertise-final-cta-inner"><div><p className="expertise-kicker">Let's Talk</p><h2>Have a project requirement?</h2><p>Let's discuss how this capability could support your manufacturing process.</p></div><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>
  </div>;
}

export function getExpertiseCategory(slug: string) { return expertiseCategories.find((category) => category.slug === slug); }
