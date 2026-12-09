// import { site, nav } from "@/config/site";
// export default function Footer() {
//   return (
//     <footer className="ftr"><div className="wrap">
//       <div className="grid">
//         <div><strong>{site.name}</strong><p>{site.description}</p></div>
//         <nav aria-label="Footer"><ul>{nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}</ul></nav>
       
//         <address style={{ fontStyle: "normal" }}> <p><strong>CONTACT US </strong></p><p><strong>EMAIL ADRDESS </strong><br />{site.email}<br /><p><strong>
// HR Phone Number </strong></p></p>{site.phone}<p><strong>CONTACT US </strong></p>{site.location}</address>
//       </div>
//       <p className="copy">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
//     </div></footer>
//   );
// }
import { site, nav } from "@/config/site";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAddressBook,
  faEnvelope,
  faPhone,
  faLocationDot,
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
    <FontAwesomeIcon icon={faEnvelope} className="contact-icon" aria-hidden="true" />
    <div>
      <strong>Email Address:</strong> {site.email}
    </div>
  </div>

  <div className="contact-row">
    <FontAwesomeIcon icon={faPhone} className="contact-icon" aria-hidden="true" />
    <div>
      <strong>HR Phone Number:</strong> {site.phone}
    </div>
  </div>

  <div className="contact-row">
    <FontAwesomeIcon icon={faLocationDot} className="contact-icon" aria-hidden="true" />
    <div>
      <strong>Location:</strong> {site.location}
    </div>
  </div>
</address>
        </div>

        <p className="copy">
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}