export default function Work() {
  return (
    <>
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker"><span>02</span> Selected Work</p>
          <div className="heading-row">
            <h2 id="work-title">Work that <em>works.</em></h2>
            <p className="section-intro">Twelve concept builds across e-commerce, business and lifestyle. Different industries, same obsession: make it beautiful, make it fast, make it sell.</p>
          </div>
        </header>

        <div className="work-toolbar reveal">
          <div className="filters" role="group" aria-label="Filter projects by type">
            <button className="filter-btn is-active" type="button" data-filter="all" aria-pressed="true">All <span>12</span></button>
            <button className="filter-btn" type="button" data-filter="ecommerce" aria-pressed="false">E-commerce <span>4</span></button>
            <button className="filter-btn" type="button" data-filter="business" aria-pressed="false">Business <span>4</span></button>
            <button className="filter-btn" type="button" data-filter="lifestyle" aria-pressed="false">Lifestyle <span>4</span></button>
          </div>
          <p className="work-hint"><span aria-hidden="true">↗</span> Tap any project to peek inside</p>
        </div>
        <p className="sr-only" id="work-status" aria-live="polite">Showing 12 projects</p>

        <div className="work-grid" id="work-grid">

          {/*01 Noir Atelier */}
          <article className="project-card reveal" data-category="ecommerce" data-project="noir" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Noir Atelier, luxury fashion e-commerce concept">
            <div className="project-preview theme-noir" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">NOIR ATELIER</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Shop</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">AW / 26 — After Dark</span><h4>Dressed in <em>shadow.</em></h4><p>Luxury pieces for people who refuse to blend in.</p><span className="mock-btn">Shop the drop</span></div>
                  <div className="mock-art art-noir"><span className="halo"></span><span className="spot"></span><span className="arch"></span><span className="head"></span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>Midnight Coat</strong><small>$420</small></span><span className="mock-card"><strong>Silk Slip Dress</strong><small>$260</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">01</span><div><h3>Noir Atelier</h3><p>Luxury fashion storefront</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>

          {/*02 Ember & Oak */}
          <article className="project-card reveal" data-category="ecommerce" data-project="ember" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Ember and Oak, restaurant e-commerce concept" style={{"--delay": "90ms"}}>
            <div className="project-preview theme-ember" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">EMBER &amp; OAK</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Book a table</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">Fire-grill kitchen · Est. 2019</span><h4>Cooked by fire. <em>Craved</em> by all.</h4><p>Slow-smoked plates, bold wine and a room that hums.</p><span className="mock-btn">Order or reserve</span></div>
                  <div className="mock-art art-ember"><span className="glow"></span><span className="ember e1"></span><span className="ember e2"></span><span className="ember e3"></span><span className="plate"><i className="steak"></i><i className="herb h1"></i><i className="herb h2"></i><i className="herb h3"></i></span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>Wood-Fired Menu</strong><small>View</small></span><span className="mock-card"><strong>Chef’s Table</strong><small>3 slots left</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">02</span><div><h3>Ember &amp; Oak</h3><p>Restaurant &amp; online ordering</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>

          {/*03 Lumière Skin */}
          <article className="project-card reveal" data-category="ecommerce" data-project="lumiere" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Lumière Skin, beauty e-commerce concept">
            <div className="project-preview theme-lumiere" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">LUMIÈRE SKIN</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Bag (2)</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">Skin, but make it simple</span><h4>Your glow, <em>bottled.</em></h4><p>Barrier-first skincare that behaves as good as it looks.</p><span className="mock-btn">Shop the ritual</span></div>
                  <div className="mock-art art-lumiere"><span className="sun"></span><span className="leaf l1"></span><span className="leaf l2"></span><span className="drop d1"></span><span className="drop d2"></span><span className="pedestal"></span><span className="bottle"><i className="cap"></i><span className="label">Lumière</span></span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>Nº 04 Serum</strong><small>$48</small></span><span className="mock-card"><strong>The Glow Set</strong><small>$86</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">03</span><div><h3>Lumière Skin</h3><p>Beauty &amp; skincare store</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>

          {/*04 Golden Crust */}
          <article className="project-card reveal" data-category="ecommerce" data-project="crust" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Golden Crust, bakery e-commerce concept" style={{"--delay": "90ms"}}>
            <div className="project-preview theme-crust" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">GOLDEN CRUST</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Order pickup</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">Baked before sunrise</span><h4>Warm from the <em>oven.</em></h4><p>Small-batch pastries and sourdough, made fresh every morning.</p><span className="mock-btn">See today’s batch</span></div>
                  <div className="mock-art art-crust"><span className="sun"></span><span className="board"></span><span className="croissant"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span className="crumb c1"></span><span className="crumb c2"></span><span className="crumb c3"></span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>Butter Croissant</strong><small>$4.50</small></span><span className="mock-card"><strong>Sourdough Loaf</strong><small>$9</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">04</span><div><h3>Golden Crust</h3><p>Artisan bakery &amp; pickup</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>

          {/*05 Vitalis */}
          <article className="project-card reveal" data-category="lifestyle" data-project="vitalis" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Vitalis, health and wellness concept">
            <div className="project-preview theme-vitalis" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">VITALIS</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Book a visit</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">Modern care, human first</span><h4>Feel better, <em>sooner.</em></h4><p>Calm, expert care designed around your life — not a waiting room.</p><span className="mock-btn">Find your care</span></div>
                  <div className="mock-art art-vitalis"><span className="orb"></span><span className="ring"></span><span className="leaf v1"></span><span className="leaf v2"></span><span className="cross"></span><span className="pulse"><svg viewBox="0 0 120 30" fill="none"><path d="M0 17h22l6-11 8 22 8-17 6 6h16l5-9 7 18 7-13 5 4h30" stroke="#d7efc1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><strong>98%</strong><small>of patients feel calmer in week one</small></span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>Same-week visits</strong><small>Book</small></span><span className="mock-card"><strong>Meet the team</strong><small>6 experts</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">05</span><div><h3>Vitalis</h3><p>Health &amp; wellness platform</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>

          {/*06 Northline */}
          <article className="project-card reveal" data-category="business" data-project="northline" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Northline, business consulting concept" style={{"--delay": "90ms"}}>
            <div className="project-preview theme-northline" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">NORTHLINE</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Let’s talk</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">Strategy that moves</span><h4>Built for the <em>next</em> level.</h4><p>Clear thinking and sharper systems for ambitious companies.</p><span className="mock-btn">Start a conversation</span></div>
                  <div className="mock-art art-northline"><span className="sky"></span><span className="tower t1"></span><span className="tower t2"></span><span className="tower t3"></span><span className="tower t4"></span><span className="tower t5"></span><span className="growth"><small>YoY growth</small><strong>+38%</strong></span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>Strategy</strong><small>01</small></span><span className="mock-card"><strong>Growth</strong><small>02</small></span><span className="mock-card"><strong>Digital</strong><small>03</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">06</span><div><h3>Northline</h3><p>Consulting firm website</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>

          {/*07 Haven Estates */}
          <article className="project-card reveal" data-category="lifestyle" data-project="haven" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Haven Estates, real estate concept">
            <div className="project-preview theme-haven" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">HAVEN ESTATES</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Saved (3)</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">Homes with a point of view</span><h4>Find your <em>forever</em> address.</h4><p>Rare homes, honest advice and a search that feels effortless.</p><span className="mock-btn">Explore homes</span></div>
                  <div className="mock-art art-haven"><span className="sun"></span><span className="hill"></span><span className="villa"><i className="roof"></i><i className="roof2"></i><i className="wall"></i><i className="glass g1"></i><i className="glass g2"></i><i className="lower"></i><i className="pool"></i></span><span className="tag"><strong>Villa Solene</strong><small>4 bed · 3 bath · $1.2M</small></span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>Villa Solene</strong><small>$1.2M</small></span><span className="mock-card"><strong>Casa Lumen</strong><small>$860K</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">07</span><div><h3>Haven Estates</h3><p>Luxury real estate listings</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>

          {/*08 Forge Fitness */}
          <article className="project-card reveal" data-category="lifestyle" data-project="forge" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Forge Fitness, gym concept" style={{"--delay": "90ms"}}>
            <div className="project-preview theme-forge" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">FORGE</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Free first class</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">Strength · Cardio · Community</span><h4>Show up. <em>Level up.</em></h4><p>Coaching that meets you where you are and pushes you further.</p><span className="mock-btn">Claim a free pass</span></div>
                  <div className="mock-art art-forge"><span className="stripe"></span><span className="ring"></span><span className="ring-label">6AM</span><span className="db"><i className="bar"></i><i className="w w1"></i><i className="w w2"></i><i className="w w3"></i><i className="w w4"></i></span><span className="stat"><strong>500+</strong><small>members strong</small></span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>Day Pass</strong><small>$15</small></span><span className="mock-card"><strong>Monthly</strong><small>$39</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">08</span><div><h3>Forge Fitness</h3><p>Gym &amp; membership site</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>

          {/*09 Wander */}
          <article className="project-card reveal" data-category="lifestyle" data-project="wander" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Wander, travel booking concept">
            <div className="project-preview theme-wander" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">WANDER</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Trips</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">Small group escapes</span><h4>Go some<em>where</em> real.</h4><p>Curated trips for people who want stories, not souvenirs.</p><span className="mock-btn">Find a trip</span></div>
                  <div className="mock-art art-wander"><span className="sun"></span><span className="mt m1"></span><span className="mt m2"></span><span className="mt m3"></span><span className="lake"></span><span className="search">Where to next? <b>Explore</b></span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>Kyoto</strong><small>7 days · $1,290</small></span><span className="mock-card"><strong>Amalfi</strong><small>5 days · $980</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">09</span><div><h3>Wander</h3><p>Travel booking experience</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>

          {/*10 Sterling & Co. */}
          <article className="project-card reveal" data-category="business" data-project="sterling" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Sterling and Co, law firm concept" style={{"--delay": "90ms"}}>
            <div className="project-preview theme-sterling" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">STERLING &amp; CO.</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Consultation</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">Counsel you can count on</span><h4>Clarity in every <em>clause.</em></h4><p>Measured advice and fierce representation for life’s big decisions.</p><span className="mock-btn">Book a consultation</span></div>
                  <div className="mock-art art-sterling"><span className="glow"></span><span className="arch"></span><span className="cap"></span><span className="col c1"></span><span className="col c2"></span><span className="col c3"></span><span className="base"></span><span className="seal">S</span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>Corporate Law</strong><small>01</small></span><span className="mock-card"><strong>Property</strong><small>02</small></span><span className="mock-card"><strong>Disputes</strong><small>03</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">10</span><div><h3>Sterling &amp; Co.</h3><p>Law firm brand &amp; website</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>

          {/*11 Nova Flow */}
          <article className="project-card reveal" data-category="business" data-project="nova" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Nova Flow, SaaS concept">
            <div className="project-preview theme-nova" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">NOVA FLOW</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Start free</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">Work, finally in flow</span><h4>Busywork, <em>cancelled.</em></h4><p>One calm workspace for tasks, clients and the numbers that matter.</p><span className="mock-btn">Start free trial</span></div>
                  <div className="mock-art art-nova"><span className="orb"></span><span className="float">Live in 5 min</span><span className="dash"><span className="dash-head"><i></i><i></i><i></i><span></span></span><span className="dash-main"><span className="dash-stat"><small>Conversions</small><strong>+64%</strong></span><span className="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></span></span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>No code needed</strong><small>Setup</small></span><span className="mock-card"><strong>14-day trial</strong><small>Free</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">11</span><div><h3>Nova Flow</h3><p>SaaS landing page</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>

          {/*12 Atelier Noor */}
          <article className="project-card reveal" data-category="business" data-project="noor" tabIndex={0} role="button" aria-haspopup="dialog" aria-label="Preview Atelier Noor, interior design studio concept" style={{"--delay": "90ms"}}>
            <div className="project-preview theme-noor" aria-hidden="true">
              <div className="mock">
                <div className="mock-nav"><span className="mock-logo">ATELIER NOOR</span><span className="mock-links"><i></i><i></i><i></i></span><span className="mock-pill">Enquire</span></div>
                <div className="mock-stage">
                  <div className="mock-copy"><span className="mock-eyebrow">Interiors with soul</span><h4>Rooms that feel like <em>you.</em></h4><p>Warm, layered spaces designed for real life and slow mornings.</p><span className="mock-btn">View our work</span></div>
                  <div className="mock-art art-noor"><span className="frame"></span><span className="niche"></span><span className="stem"></span><span className="leaf n1"></span><span className="leaf n2"></span><span className="leaf n3"></span><span className="plinth"></span><span className="vase"></span><span className="ball"></span></div>
                </div>
                <div className="mock-foot"><span className="mock-card"><strong>Residential</strong><small>01</small></span><span className="mock-card"><strong>Hospitality</strong><small>02</small></span><span className="mock-card"><strong>Retail</strong><small>03</small></span></div>
              </div>
              <span className="project-peek">Peek inside <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
            </div>
            <div className="project-meta">
              <div className="project-title"><span className="project-num">12</span><div><h3>Atelier Noor</h3><p>Interior design studio</p></div></div>
              <span className="project-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </div>
          </article>
        </div>

        <p className="work-note reveal">Your business could be next. <a href="https://wa.me/2349162113468" target="_blank" rel="noopener">Tell me which style you love <span aria-hidden="true">→</span></a></p>
      </div>
    </section>
    </>
  );
}
