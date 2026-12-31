export default function Process() {
  return (
    <>
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker"><span>05</span> How It Works</p>
          <div className="heading-row">
            <h2 id="process-title">From first DM to <em>launch day.</em></h2>
            <p className="section-intro">No mystery. No endless email chains. Four clear steps, with you in the loop the whole way — and a typical timeline of one to three weeks.</p>
          </div>
        </header>

        <ol className="process-list">
          <li className="process-step reveal">
            <div className="step-marker" aria-hidden="true"><span>01</span></div>
            <div className="step-card">
              <p className="step-meta">Day 1–2 · Scope &amp; timeline</p>
              <h3>Discover</h3>
              <p>A relaxed call or DM chat about your business, your customers and what “winning” looks like. You get a clear scope, timeline and fixed quote — no surprises.</p>
            </div>
          </li>
          <li className="process-step reveal" style={{"--delay": "90ms"}}>
            <div className="step-marker" aria-hidden="true"><span>02</span></div>
            <div className="step-card">
              <p className="step-meta">Day 3–7 · Direction &amp; design</p>
              <h3>Design</h3>
              <p>I map the pages, shape the story and design the look. You review a clickable direction and tell me what feels right. We refine until it’s unmistakably yours.</p>
            </div>
          </li>
          <li className="process-step reveal" style={{"--delay": "180ms"}}>
            <div className="step-marker" aria-hidden="true"><span>03</span></div>
            <div className="step-card">
              <p className="step-meta">Week 2 · Build &amp; test</p>
              <h3>Build</h3>
              <p>I turn the design into clean, fast, responsive code. Payments, forms, CMS and SEO are wired in, then I test on real phones and browsers and fix what most people miss.</p>
            </div>
          </li>
          <li className="process-step reveal" style={{"--delay": "270ms"}}>
            <div className="step-marker" aria-hidden="true"><span>04</span></div>
            <div className="step-card">
              <p className="step-meta">Launch day + 14 days · Support</p>
              <h3>Launch &amp; Support</h3>
              <p>We go live. I hand over a short walkthrough so you can update things yourself, and I stay close for 14 days after launch to make sure everything runs smoothly.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
    </>
  );
}
