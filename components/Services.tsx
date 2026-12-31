export default function Services() {
  return (
    <>
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker"><span>03</span> What I Do</p>
          <div className="heading-row">
            <h2 id="services-title">Everything your site needs to <em>sell.</em></h2>
            <p className="section-intro">Strategy, design and code under one roof. No broken hand-offs. No “that’s not my job”. Just a site that looks like you and works like your best salesperson.</p>
          </div>
        </header>

        <div className="services-grid">
          <article className="service-card reveal" style={{"--accent": "139, 92, 246"}}>
            <div className="service-top">
              <span className="service-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M9 9v11"/></svg></span>
              <span className="service-num">01</span>
            </div>
            <h3>Website Design</h3>
            <p>A custom website that makes your business look like the obvious choice. Clear story, sharp design and a path to enquiry on every page.</p>
            <ul className="tag-list" aria-label="Includes">
              <li>Custom design</li><li>Copy direction</li><li>CMS setup</li><li>Launch</li>
            </ul>
            <a className="card-link" href="#contact" aria-label="Start a website design project">Start a project <span aria-hidden="true">→</span></a>
          </article>

          <article className="service-card is-featured reveal" style={{"--accent": "34, 211, 238", "--delay": "90ms"}}>
            <div className="service-top">
              <span className="service-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg></span>
              <span className="service-badge">Most requested</span>
              <span className="service-num">02</span>
            </div>
            <h3>E-commerce Stores</h3>
            <p>Shopify or WooCommerce stores with Paystack &amp; Stripe checkout, built so browsing feels effortless and paying takes seconds.</p>
            <ul className="tag-list" aria-label="Includes">
              <li>Shopify</li><li>WooCommerce</li><li>Paystack</li><li>Stripe</li><li>Product setup</li>
            </ul>
            <a className="card-link" href="#contact" aria-label="Start an e-commerce store project">Start a project <span aria-hidden="true">→</span></a>
          </article>

          <article className="service-card reveal" style={{"--accent": "245, 239, 230"}}>
            <div className="service-top">
              <span className="service-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v2M22 12h-2M12 22v-2M2 12h2"/></svg></span>
              <span className="service-num">03</span>
            </div>
            <h3>Landing Pages That Convert</h3>
            <p>One page. One message. One action. Built to turn social visitors and ad clicks into booked calls, chats and sales.</p>
            <ul className="tag-list" aria-label="Includes">
              <li>Offer strategy</li><li>Copy direction</li><li>Lead capture</li><li>Analytics</li>
            </ul>
            <a className="card-link" href="#contact" aria-label="Start a landing page project">Start a project <span aria-hidden="true">→</span></a>
          </article>

          <article className="service-card reveal" style={{"--accent": "167, 139, 250", "--delay": "90ms"}}>
            <div className="service-top">
              <span className="service-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 14l4-4"/><circle cx="12" cy="14" r="1.5"/><path d="M4 21h16"/></svg></span>
              <span className="service-num">04</span>
            </div>
            <h3>Redesign &amp; Speed Optimisation</h3>
            <p>Your site works — it’s just slow, dated or hard to use. I find what’s leaking sales and rebuild it for speed, trust and conversions.</p>
            <ul className="tag-list" aria-label="Includes">
              <li>UX audit</li><li>Core Web Vitals</li><li>Mobile fixes</li><li>SEO cleanup</li>
            </ul>
            <a className="card-link" href="#contact" aria-label="Start a website redesign project">Start a project <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
