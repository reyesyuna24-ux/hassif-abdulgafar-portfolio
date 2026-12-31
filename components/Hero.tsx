export default function Hero() {
  return (
    <>
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-glow g1"></span>
        <span className="hero-glow g2"></span>
        <span className="hero-grid"></span>
        <span className="hero-spot"></span>
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-badge reveal">
            <span className="pulse-dot" aria-hidden="true"></span>
            Available for new projects
          </p>

          <h1 id="hero-title" className="reveal" style={{"--delay": "80ms"}}>
            <span className="h1-line">I Build Websites</span>
            <span className="h1-line">That <em>Sell.</em></span>
          </h1>

          <p className="hero-lead reveal" style={{"--delay": "160ms"}}>
            I’m Hassif Abdulgafar — a software developer &amp; website designer. I build
            <strong>websites that look expensive and sell like crazy.</strong>
          </p>

          <div className="hero-actions reveal" style={{"--delay": "240ms"}}>
            <a className="btn btn-primary magnetic" href="#work">
              View My Work
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>
            </a>
            <a className="btn btn-ghost magnetic" href="https://wa.me/2349162113468" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l2-5a8.3 8.3 0 0 1-1-4 8.4 8.4 0 0 1 8.5-8.4 8.4 8.4 0 0 1 8.5 7.9z"/></svg>
              Book Free Consultation
            </a>
          </div>

          <ul className="hero-trust reveal" style={{"--delay": "320ms"}}>
            <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> Design + development in one</li>
            <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> Replies within 24 hours</li>
          </ul>
        </div>

        <div className="hero-visual reveal" style={{"--delay": "180ms"}}>
          <div className="hero-orbit orbit-1" aria-hidden="true"></div>
          <div className="hero-orbit orbit-2" aria-hidden="true"></div>
          <div className="hero-photo">
            <div className="hero-mock" role="img" aria-label="Brand card for Abdul: software developer and website designer. I design and build websites that sell.">
              <span className="mock-glow" aria-hidden="true"></span>
              <span className="mock-grid" aria-hidden="true"></span>
              <div className="mock-top" aria-hidden="true">
                <span className="mock-word">abdul<span className="mock-dot">.</span></span>
              </div>
              <p className="mock-line" aria-hidden="true">I design &amp; build websites that <em>sell.</em></p>
            </div>
          </div>

          <div className="float-chip chip-1">
            <span className="chip-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
            </span>
            <span><strong>12+</strong> Website Concepts</span>
          </div>
          <div className="float-chip chip-2">
            <span className="chip-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><rect x="2" y="4" width="14" height="10" rx="2"/><rect x="16" y="8" width="6" height="12" rx="2"/><path d="M6 18h6"/></svg>
            </span>
            <span><strong>100%</strong> Responsive</span>
          </div>
          <div className="float-chip chip-3">
            <span className="chip-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg>
            </span>
            <span><strong>Fast</strong> Delivery</span>
          </div>

          <div className="hero-stamp" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs><path id="stamp-circle" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"/></defs>
              <text><textPath href="#stamp-circle" startOffset="0%">LET’S BUILD SOMETHING THAT SELLS • </textPath></text>
            </svg>
            <span className="stamp-arrow">
              <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>
            </span>
          </div>

          <p className="hero-vertical" aria-hidden="true">Software Developer · Website Designer · Since day one</p>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true"><span></span> Scroll to explore</div>
    </section>
    </>
  );
}
