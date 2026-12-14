import ContactForm from "@/components/ContactForm";
import { createPageMetadata } from "@/config/metadata";

export const metadata = createPageMetadata({
  title: "Request a Custom Proposal",
  description: "Tell Nextgen Tech Solution about your project and request a custom proposal for precision manufacturing or industrial automation.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="contact-page section alt" aria-labelledby="contact-title">
      <div className="wrap">
        <header className="contact-heading">
          <p className="contact-eyebrow">Consultation Request</p>
          <h1 id="contact-title">Request a Custom Proposal</h1>
          <p className="contact-intro">Describe your project and the outcome you need. Our team will review your enquiry and get back to you.</p>
        </header>
        <p className="contact-prep"><strong>For a faster project review:</strong> share a drawing or specification, estimated quantity, material, and target timeline when available.</p>
        <ContactForm />
      </div>
    </section>
  );
}
