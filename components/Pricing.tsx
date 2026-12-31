export default function Pricing() {
  return (
    <>
    <section className="section pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker"><span>07</span> Pricing</p>
          <div className="heading-row">
            <h2 id="pricing-title">Pick your starting point. <em>I’ll shape the rest.</em></h2>
            <p className="section-intro">Every business is different, so every quote is too. Tell me what you need and you’ll get a clear price, scope and timeline within 24 hours.</p>
          </div>
        </header>

        <div className="pricing-grid">
          <article className="price-card reveal">
            <div className="price-top">
              <p className="plan-for">For launches, ads &amp; personal brands</p>
              <h3>Landing Page</h3>
              <p className="plan-line">One clear offer, one audience and one big first impression.</p>
            </div>
            <div className="price-quote">
              <strong>Tailored quote</strong>
              <span>DM for exact quote</span>
            </div>
            <ul className="plan-features">
              <li>1 custom high-converting page</li>
              <li>Copy direction &amp; visual design</li>
              <li>Mobile-first, fast-loading build</li>
              <li>Lead form or DM button</li>
              <li>Basic SEO + analytics</li>
              <li>5–7 day turnaround</li>
            </ul>
            <a className="btn btn-ghost" href="#contact" aria-label="Get a quote for a landing page">Get a quote <span aria-hidden="true">→</span></a>
          </article>

          <article className="price-card is-popular reveal" style={{"--delay": "90ms"}}>
            <span className="popular-badge">★ Most Popular</span>
            <div className="price-top">
              <p className="plan-for">For service businesses ready to grow</p>
              <h3>Business Website</h3>
              <p className="plan-line">Your full digital home — built to win trust and enquiries while you sleep.</p>
            </div>
            <div className="price-quote">
              <strong>Tailored quote</strong>
              <span>DM for exact quote</span>
            </div>
            <ul className="plan-features">
              <li>Up to 6 custom pages</li>
              <li>Design + development included</li>
              <li>CMS so you can edit it yourself</li>
              <li>Speed &amp; SEO setup</li>
              <li>Google Analytics + Search Console</li>
              <li>2 rounds of revisions</li>
              <li>1–2 week turnaround</li>
            </ul>
            <a className="btn btn-primary" href="https://wa.me/2349162113468" target="_blank" rel="noopener">Book a free consultation <span aria-hidden="true">→</span></a>
          </article>

          <article className="price-card reveal" style={{"--delay": "180ms"}}>
            <div className="price-top">
              <p className="plan-for">For fashion, beauty, food &amp; home brands</p>
              <h3>E-commerce Store</h3>
              <p className="plan-line">A store that makes browsing addictive and paying effortless.</p>
            </div>
            <div className="price-quote">
              <strong>Tailored quote</strong>
              <span>DM for exact quote</span>
            </div>
            <ul className="plan-features">
              <li>Shopify or WooCommerce setup</li>
              <li>Paystack &amp; Stripe checkout</li>
              <li>Product upload &amp; collections</li>
              <li>Cart, shipping &amp; tax setup</li>
              <li>Store training + walkthrough</li>
              <li>2–3 week turnaround</li>
            </ul>
            <a className="btn btn-ghost" href="#contact" aria-label="Get a quote for an e-commerce store">Get a quote <span aria-hidden="true">→</span></a>
          </article>
        </div>

        <p className="pricing-note reveal">Not sure which fits? Send me a voice note on WhatsApp and I’ll point you to the right one — even if that means a smaller package. <a href="https://wa.me/2349162113468" target="_blank" rel="noopener">Message Abdul <span aria-hidden="true">→</span></a></p>
      </div>
    </section>
    </>
  );
}
