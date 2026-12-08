import { site, isPlaceholder } from "@/config/site";
import ContactForm from "@/components/ContactForm";
import { Hero, Intro, Solutions, Capabilities, Industries, Quality } from "@/components/Sections";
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
      <Hero /><Intro /><Solutions /><Capabilities /><Industries /><Quality />
      <section id="contact" className="section alt" aria-labelledby="h-c"><div className="wrap">
        <h3 id="h-c">Consultation Request</h3>
        <h2 id="h-c">Request a Custom Proposal</h2>
        <p className="note">Sample fields. The final list is set in src/config/site.ts.</p><br />
        <ContactForm />
      </div></section>
    </>
  );
}
