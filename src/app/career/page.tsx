import CareerApplicationForm from "@/components/CareerApplicationForm";
import { createPageMetadata } from "@/config/metadata";

export const metadata = createPageMetadata({
  title: "Careers at Nextgen Tech Solution",
  description: "Submit a job application to Nextgen Tech Solution using the careers form.",
  path: "/career",
});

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
