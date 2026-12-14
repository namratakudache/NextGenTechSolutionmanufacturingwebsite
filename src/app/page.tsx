import { site, isPlaceholder } from "@/config/site";
import { Hero, HomeIntroduction } from "@/components/Sections";
import VisionMission from "@/components/VisionMission";
import WhatWeDo from "@/components/WhatWeDo";
import WhyChooseUs from "@/components/WhyChooseUs";
import CustomerLocations from "@/components/CustomerLocations";
import ProcessTimeline from "@/components/ProcessTimeline";
export default function Home() {
  // JSON-LD only from supplied (non-placeholder) facts
  const ld: Record<string, unknown> = { "@context": "https://schema.org", "@type": "LocalBusiness", url: site.url };
  if (!isPlaceholder(site.name)) ld.name = site.name;
  if (!isPlaceholder(site.phone)) ld.telephone = site.phone;
  if (!isPlaceholder(site.email)) ld.email = site.email;
  if (site.address) ld.address = site.address;
  return (
    <>
      {ld.name ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /> : null}
      <Hero />
      <HomeIntroduction />
      <VisionMission />
      <WhatWeDo />
      <WhyChooseUs />
      <ProcessTimeline />
      <CustomerLocations />
      <section className="home-cta section" aria-labelledby="home-cta-title">
        <div className="home-cta-panel">
          <div className="wrap home-cta-inner">
            <div className="home-cta-copy">
              <h2 id="home-cta-title">Ready to discuss your manufacturing project?</h2>
              <p>Tell us about your precision machining or industrial automation requirements.</p>
            </div>
            <a className="btn btn-quote home-cta-button" href="/contact">
              Request a Quote
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
