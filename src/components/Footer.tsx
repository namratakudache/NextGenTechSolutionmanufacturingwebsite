import { site, nav } from "@/config/site";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAddressBook,
  faEnvelope,
  faPhone,
  faLocationDot,
  faUserTie,
} from "@fortawesome/free-solid-svg-icons";



export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="grid">
          <div>
            <strong>{site.name}</strong>
            <p>{site.description}</p>
          </div>

          <nav aria-label="Footer">
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

<address className="footer-contact">
  <div className="contact-row">
    <FontAwesomeIcon icon={faAddressBook} className="contact-icon" aria-hidden="true" />
    <strong>Contact Us</strong>
  </div>
<div className="contact-row">
  <FontAwesomeIcon icon={faUserTie} className="contact-icon" aria-hidden="true" />
  <div>
    <strong>Contact Person</strong>
    <br />
    {site.directorName}
  </div>
</div>
  <div className="contact-row">
    <FontAwesomeIcon icon={faEnvelope} className="contact-icon" aria-hidden="true" />
    <div>
      <strong>Email Address</strong><br/> {site.email}
    </div>
  </div>

  <div className="contact-row">
    <FontAwesomeIcon icon={faPhone} className="contact-icon" aria-hidden="true" />
    <div>
      <strong>Contact Number:</strong><br/> {site.phone}
    </div>
  </div>

  <div className="contact-row">
    <FontAwesomeIcon icon={faLocationDot} className="contact-icon" aria-hidden="true" />
    <div>
      <strong>Location:</strong><br/> {site.location}
    </div>
  </div>
</address>
<div className="footer-location">
  <h3>Location Map</h3>
  <div className="map-accent" aria-hidden="true" />

  <div className="footer-map">
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30274.990642099896!2d73.77560085476603!3d18.46671855265749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc295aab9fa9d2b%3A0xd789c8d498571728!2sNextgen%20Tech%20Solution!5e0!3m2!1sen!2sin!4v1796899949710!5m2!1sen!2sin"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
  title="Location map"
/>
</div>
</div>
        </div>

        <p className="copy">
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}