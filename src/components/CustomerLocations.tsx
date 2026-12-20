"use client";

import { useState } from "react";
import { approvedCustomerLogos } from "@/config/site";

function CustomerLogoCard({ logo }: { logo: (typeof approvedCustomerLogos)[number] }) {
  const [imageFailed, setImageFailed] = useState(false);
  const companyName = logo.name.trim() || "Customer";

  return (
    <article className="customer-logo-card" role="listitem">
      <div className="customer-logo-image">
        {imageFailed ? (
          <span className="customer-logo-fallback" role="img" aria-label={`${companyName} logo unavailable`}>
            Logo unavailable
          </span>
        ) : (
          <img
            src={logo.src}
            alt={`${companyName} logo`}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
      {/* <span className="customer-logo-name">{companyName}</span> */}
    </article>
  );
}

export default function CustomerLocations() {
  return (
    <section className="valued-customers section" aria-labelledby="valued-customers-title">
      <div className="wrap">
        <header className="customer-section-heading">
          <h2 id="valued-customers-title">OUR VALUED <span>CUSTOMERS</span></h2>
          <p>Trusted by leading companies across automotive, manufacturing, engineering and industrial sectors.</p>
        </header>
        <div className="customer-logo-grid" role="list" aria-label="Our valued customers">
          {approvedCustomerLogos.map((logo) => (
            <CustomerLogoCard logo={logo} key={logo.src} />
          ))}
        </div>
        <p className="customer-section-closing">Building partnerships through engineering excellence and manufacturing capabilities.</p>
      </div>
    </section>
  );
}
