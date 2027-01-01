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
          <h2 id="valued-customers-title">Trusted by Industry Leaders</h2>
          <p>Engineering and manufacturing partnerships across automotive and industrial sectors.</p>
        </header>
        <div className="customer-logo-grid" role="list" aria-label="Our valued customers">
        {approvedCustomerLogos.map((customer) => (
  <div className="customer-logo" key={customer.src}>
    <img
      src={customer.src}
      alt={customer.name || "Customer logo"}
      loading="lazy"
    />
  </div>
))}
        </div>
        <p className="customer-section-closing">Building partnerships through engineering excellence and manufacturing capabilities.</p>
      </div>
    </section>
  );
}
