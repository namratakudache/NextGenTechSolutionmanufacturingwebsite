export default function NotFound() {
  return (
    <section className="not-found-page section" aria-labelledby="not-found-title">
      <div className="wrap">
        <p className="contact-eyebrow">Page not found</p>
        <h1 id="not-found-title">This page isn’t available</h1>
        <p>Use the links below to return to the site or contact our team.</p>
        <div className="not-found-actions">
          <a className="btn" href="/">Back to Home</a>
          <a className="btn" href="/contact">Contact Us</a>
        </div>
      </div>
    </section>
  );
}
