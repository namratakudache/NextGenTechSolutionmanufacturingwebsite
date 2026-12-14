import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <section className="contact-page section alt" aria-labelledby="contact-title">
      <div className="wrap">
        <header className="contact-heading">
          <p className="contact-eyebrow">Consultation Request</p>
          <h1 id="contact-title">Request a Custom Proposal</h1>
          <p className="contact-intro">Tell us about your project and our team will get back to you.</p>
        </header>
        <ContactForm />
      </div>
    </section>
  );
}
