import ExpertiseImagePlaceholder from "@/components/ExpertiseImagePlaceholder";
import { capabilityCards, expertiseCategories, industrialAutomationSubcategories, type ExpertiseCategory, type ExpertiseService, type ExpertiseSubcategory } from "@/config/expertise";
import { ArrowDownRight, ArrowRight, DraftingCompass, Factory, Cog, Settings2 } from "lucide-react";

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
/><span className="expertise-card-number">{card.number}</span></div>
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

function ServiceSection({ service, index }: { service: ExpertiseService; index: number }) {
  return <article id={service.id} className={`expertise-service${index % 2 ? " expertise-service-reverse" : ""}`}>
    <ExpertiseImagePlaceholder label={service.imageLabel} />
    <div className="expertise-service-copy"><p className="expertise-kicker">Capability {String(index + 1).padStart(2, "0")}</p><h3>{service.title}</h3><p>{service.description}</p>
      <div className="expertise-detail-grid"><div><h4>Applications</h4><p>{service.applications ?? "Discuss the intended application with our engineering team."}</p></div><div><h4>Technical Information</h4><p>{service.technical ?? "Technical details can be confirmed during project scoping."}</p></div></div>
      <a className="expertise-text-link" href="/contact">Enquire about {service.title} <ArrowRight aria-hidden="true" /></a>
    </div>
  </article>;
}

function Services({ category }: { category: ExpertiseCategory }) {
  if (!category.groups) return <div className="expertise-services-list">{category.services.map((service, index) => <ServiceSection service={service} index={index} key={service.id} />)}</div>;
  return <div className="expertise-services-list">{category.groups.map((group) => <section className="expertise-service-group" key={group.title} aria-labelledby={`group-${group.serviceIds[0]}`}>
    <header className="expertise-group-heading"><p className="expertise-kicker">Capability Group</p><h3 id={`group-${group.serviceIds[0]}`}>{group.title}</h3>{group.note && <p>{group.note}</p>}</header>
    {group.serviceIds.map((id) => { const service = category.services.find((item) => item.id === id)!; const index = category.services.indexOf(service); return <ServiceSection service={service} index={index} key={service.id} />; })}
  </section>)}</div>;
}

export function ExpertiseCategoryPage({ category }: { category: ExpertiseCategory }) {
  const related = expertiseCategories.filter((item) => item.slug !== category.slug).slice(0, 3);
  return <div className="expertise-page expertise-detail-page">
    <section className="expertise-detail-hero" aria-labelledby="expertise-detail-title"><div className="expertise-detail-visual" aria-hidden="true"><div className="expertise-blueprint-lines" /></div><div className="expertise-detail-overlay" /><div className="wrap expertise-detail-content"><Breadcrumbs current={category.title} /><p className="expertise-eyebrow">Our Capabilities</p><h1 id="expertise-detail-title">{category.title}</h1><p>{category.description}</p><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>
    <section className="expertise-category-intro section"><div className="wrap expertise-category-intro-grid"><div><p className="expertise-kicker">{category.title}</p><h2>Engineering shaped around the requirement</h2><p>{category.description}</p><p>{category.overview}</p></div><div className="expertise-category-intro-note"><span>01</span><p>Project scope, technical information, and applications should be confirmed for each requirement.</p></div></div></section>
    <section className="expertise-service-content section" aria-labelledby="expertise-services-title"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Services & Capabilities</p><h2 id="expertise-services-title">Explore {category.title}</h2></div><p>Discuss the application and relevant specifications with our team.</p></header><Services category={category} /></div></section>
    {category.slug === "automated-machines" && <section className="expertise-capabilities section" aria-labelledby="automation-groups-title"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Industrial Automation</p><h2 id="automation-groups-title">Systems & Applications</h2></div><p>Explore each system group and its listed applications.</p></header><div className="expertise-card-grid">{industrialAutomationSubcategories.map((subcategory) => <a className="expertise-card" href={`/expertise/automated-machines/${subcategory.slug}`} key={subcategory.slug}><div className="expertise-card-image"><ExpertiseImagePlaceholder label={`${subcategory.title} imagery`} variant="card" /><span className="expertise-card-number">{String(industrialAutomationSubcategories.indexOf(subcategory) + 1).padStart(2, "0")}</span></div><div className="expertise-card-copy"><h3>{subcategory.title}</h3><p>{subcategory.description}</p><span className="expertise-card-link">View applications <ArrowRight aria-hidden="true" /></span></div></a>)}</div></div></section>}
    {/* <section className="expertise-gallery section alt"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Project Gallery</p><h2>Project imagery</h2></div><p>Image placeholders are ready for approved company and machinery photography.</p></header><div className="expertise-gallery-grid"><ExpertiseImagePlaceholder label={`${category.title} project 01`} variant="gallery" /><ExpertiseImagePlaceholder label={`${category.title} project 02`} variant="gallery" /><ExpertiseImagePlaceholder label={`${category.title} project 03`} variant="gallery" /></div></div></section> */}
    <section className="expertise-related section"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Related Expertise</p><h2>Explore connected capabilities</h2></div></header><div className="expertise-related-grid">{related.map((item) => <a href={`/expertise/${item.slug}`} className="expertise-related-link" key={item.slug}><span>{item.title}</span><ArrowRight aria-hidden="true" /></a>)}</div></div></section>
    <section className="expertise-final-cta"><div className="wrap expertise-final-cta-inner"><div><p className="expertise-kicker">Let's Talk</p><h2>Have a project requirement?</h2><p>Let's discuss how we can support your manufacturing or automation project.</p></div><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>
  </div>;
}

export function ExpertiseSubcategoryPage({ subcategory, item }: { subcategory: ExpertiseSubcategory; item?: ExpertiseSubcategory["items"][number] }) {
  const title = item?.title ?? subcategory.title;
  const description = item
    ? `${item.title} details can be added here when approved project information is available.`
    : subcategory.description;
  return <div className="expertise-page expertise-detail-page">
    <section className="expertise-detail-hero" aria-labelledby="expertise-detail-title">
      <div className="expertise-detail-visual" aria-hidden="true"><div className="expertise-blueprint-lines" /></div><div className="expertise-detail-overlay" />
      <div className="wrap expertise-detail-content">
        <nav className="expertise-breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/expertise">Our Expertise</a><span aria-hidden="true">/</span><a href="/expertise/automated-machines">Industrial Automation</a><span aria-hidden="true">/</span>{item && <><a href={`/expertise/automated-machines/${subcategory.slug}`}>{subcategory.title}</a><span aria-hidden="true">/</span></>}<span aria-current="page">{title}</span></nav>
        <p className="expertise-eyebrow">Industrial Automation</p><h1 id="expertise-detail-title">{title}</h1><p>{description}</p><a className="expertise-button" href="/contact">Enquire About This Solution <ArrowRight aria-hidden="true" /></a>
      </div>
    </section>
    <section className="expertise-category-intro section"><div className="wrap expertise-category-intro-grid"><div><p className="expertise-kicker">Overview</p><h2>{item ? `About ${title}` : `Explore ${title}`}</h2><p>{description}</p><p>Project overview, intended use, and application details can be added here when approved content is supplied.</p></div><div className="expertise-category-intro-note"><span>01</span><p>Project information and technical details are available from the team when confirmed for the specific requirement.</p></div></div></section>
    {item ? <section className="expertise-service-content section"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Applications & Key Features</p><h2>{title}</h2></div><p>Application information can be added when verified project content is available.</p></header><div className="expertise-service"><ExpertiseImagePlaceholder label={`${title} project image`} /><div className="expertise-service-copy"><p className="expertise-kicker">Project Showcase</p><h3>{title}</h3><p>Approved machine and application images can be added here.</p><a className="expertise-text-link" href="/contact">Enquire about {title} <ArrowRight aria-hidden="true" /></a></div></div></div></section> : <section className="expertise-service-content section"><div className="wrap"><header className="expertise-section-heading"><div><p className="expertise-kicker">Applications</p><h2>Explore {subcategory.title}</h2></div><p>Choose an application to view its dedicated page.</p></header><div className="expertise-related-grid">{subcategory.items.map((entry) => <a className="expertise-related-link" href={`/expertise/automated-machines/${subcategory.slug}/${entry.slug}`} key={entry.slug}><span>{entry.title}</span><ArrowRight aria-hidden="true" /></a>)}</div></div></section>}
    <section className="expertise-final-cta"><div className="wrap expertise-final-cta-inner"><div><p className="expertise-kicker">Start a Conversation</p><h2>Discuss your automation requirement</h2><p>Contact the team to discuss this system or application.</p></div><a className="expertise-button" href="/contact">Request a Quote <ArrowRight aria-hidden="true" /></a></div></section>
  </div>;
}

export function getExpertiseCategory(slug: string) { return expertiseCategories.find((category) => category.slug === slug); }
