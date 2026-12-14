import CareerApplicationForm from "@/components/CareerApplicationForm";

export default function CareerPage() {
  return (
    <section className="career-page contact-page section alt" aria-labelledby="career-title">
      <div className="wrap">
        <header className="contact-heading">
          <p className="contact-eyebrow">Careers</p>
          <h1 id="career-title">Apply to Join Our Team</h1>
          <p className="contact-intro">Submit your application using the form below.</p>
        </header>
        <CareerApplicationForm />
      </div>
    </section>
  );
}
