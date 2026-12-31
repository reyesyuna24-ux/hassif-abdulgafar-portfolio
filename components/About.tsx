export default function About() {
  return (
    <>
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker"><span>01</span> About Abdul</p>
          <div className="heading-row">
            <h2 id="about-title">Honest, fast, and <em>obsessed</em> with the details.</h2>
            <p className="section-intro">I’m the developer and designer behind every project you see here — no agency, no middleman, no “that’s not my job”.</p>
          </div>
        </header>

        <div className="about-grid">
          <div className="about-visual reveal">
            <div className="about-glow" aria-hidden="true"></div>
            <figure className="about-frame">
              <div className="about-poster" role="img" aria-label="Abdul: Hassif Abdulgafar, software developer and website designer. Design that sells, fast code, one person for the full build.">
                <span className="poster-glow" aria-hidden="true"></span>
                <span className="poster-rings" aria-hidden="true"></span>
                <span className="poster-kicker" aria-hidden="true">Designer · Developer</span>
                <span className="poster-mark" aria-hidden="true">A<span>.</span></span>
                <span className="poster-name" aria-hidden="true">Hassif Abdulgafar</span>
                <ul className="poster-list" aria-hidden="true">
                  <li><i>01</i> Design that sells</li>
                  <li><i>02</i> Code that is fast</li>
                  <li><i>03</i> One person, full build</li>
                </ul>
              </div>
              <figcaption className="sr-only">Abdul, software developer and website designer.</figcaption>
            </figure>
            <div className="about-tag glass">
              <strong>24h</strong>
              <span>average reply time<br />design + code, one person</span>
            </div>
            <span className="about-sticker" aria-hidden="true">Open to good ideas <i>✦</i></span>
          </div>

          <div className="about-copy">
            <p className="about-bio reveal">Software developer &amp; designer — I build things &amp; break them first. Powered by iced coffee. Posting the process, not just the wins.</p>
            <p className="reveal" style={{"--delay": "80ms"}}>I’m Abdul. I help businesses stop looking small online and start winning customers who judge them in seconds.</p>
            <p className="reveal" style={{"--delay": "140ms"}}>I don’t start with a template. I start with your goals — more bookings, more enquiries, more sales — then design the fastest path to them and build it in clean, fast code that works on every screen.</p>
            <p className="reveal" style={{"--delay": "200ms"}}>I build it, test it, break it, fix it. Then I show you how to run it. That’s the part most designers skip. I don’t.</p>

            <ul className="about-points reveal" style={{"--delay": "260ms"}}>
              <li><span aria-hidden="true">✓</span> Design + development under one roof</li>
              <li><span aria-hidden="true">✓</span> Built to convert, not just to look good</li>
              <li><span aria-hidden="true">✓</span> Clear updates and a 24-hour reply promise</li>
            </ul>

            <dl className="stats reveal" style={{"--delay": "320ms"}}>
              <div className="stat">
                <dt>Website designs</dt>
                <dd><span className="stat-num" data-count="12">12</span><span className="stat-suffix">+</span></dd>
              </div>
              <div className="stat">
                <dt>Industries served</dt>
                <dd><span className="stat-num" data-count="8">8</span></dd>
              </div>
              <div className="stat">
                <dt>Average reply time</dt>
                <dd><span className="stat-num" data-count="24">24</span><span className="stat-suffix">h</span></dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
