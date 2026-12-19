import { site, nav, whatWeDo } from "@/config/site";
import { industries } from "@/config/industries";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLocationDot,
  faUserTie,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        {/* <div className="footer-brand">
          <strong>{site.name}</strong>
          <p>{site.description}</p>
        </div> */}

        <div className="footer-grid footer-grid-industries">
          <nav className="footer-column" aria-label="Footer quick links">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    <FontAwesomeIcon icon={faChevronRight} className="footer-link-arrow" aria-hidden="true" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-column">
            <h3 className="footer-title">Services</h3>
            <ul className="footer-links">
              {whatWeDo.services.map((service) => (
                <li key={service.title}>
                  <a href={service.href}>
                    <FontAwesomeIcon icon={faChevronRight} className="footer-link-arrow" aria-hidden="true" />
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="footer-column footer-industries" aria-label="Industries served">
            <h3 className="footer-title">Industries</h3>
            <ul className="footer-links">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <a href={`/industries#industry-${industry.slug}`}>
                    <FontAwesomeIcon icon={faChevronRight} className="footer-link-arrow" aria-hidden="true" />
                    {industry.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <address className="footer-column footer-contact">
            <h3 className="footer-title">Contact Details</h3>
            <div className="footer-contact-row">
              <FontAwesomeIcon icon={faUserTie} className="footer-contact-icon" aria-hidden="true" />
              <div>
                <span className="footer-detail-label">Contact Person</span>
                <span>{site.directorName}</span>
              </div>
            </div>
            <div className="footer-contact-row">
              <FontAwesomeIcon icon={faPhone} className="footer-contact-icon" aria-hidden="true" />
              <div>
                <span className="footer-detail-label">Phone</span>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a>
              </div>
            </div>
            <div className="footer-contact-row">
              <FontAwesomeIcon icon={faEnvelope} className="footer-contact-icon" aria-hidden="true" />
              <div>
                <span className="footer-detail-label">Email</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </div>
            <div className="footer-contact-row">
              <FontAwesomeIcon icon={faLocationDot} className="footer-contact-icon" aria-hidden="true" />
              <div>
                <span className="footer-detail-label">Address</span>
                <span>{site.location}</span>
              </div>
            </div>
          </address>

          <div className="footer-column footer-location">
            <h3 className="footer-title">Location Map</h3>
            <div className="footer-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30274.990642099896!2d73.77560085476603!3d18.46671855265749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc295aab9fa9d2b%3A0xd789c8d498571728!2sNextgen%20Tech%20Solution!5e0!3m2!1sen!2sin!4v1796899949710!5m2!1sen!2sin"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Location map"
              />
            </div>
          </div>
        </div>
      </div>

   <div className="footer-copyright">
  <div className="wrap footer-copyright-inner">
    <p className="copy">
      &copy; {new Date().getFullYear()}{" "}
      <span className="copyright-brand">{site.name}</span>. All rights reserved.
    </p>

    <div
      className="media-credit"
      dangerouslySetInnerHTML={{
        __html: `<a href="https://www.vecteezy.com/free-videos/factory">Factory Stock Videos by Vecteezy</a>`,
      }}
    />
  </div>
</div>
    </footer>
  );
}
