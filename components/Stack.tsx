export default function Stack() {
  return (
    <>
    <section className="section stack" id="stack" aria-labelledby="stack-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker"><span>04</span> My Stack</p>
          <div className="heading-row">
            <h2 id="stack-title">The tools behind the <em>magic.</em></h2>
            <p className="section-intro">I choose tools for one reason: what ships fastest and lasts longest for your business. Here’s what I work with every day.</p>
          </div>
        </header>

        <div className="stack-grid">
          <article className="stack-card span-7 reveal" style={{"--accent": "139, 92, 246"}}>
            <div className="stack-head">
              <span className="stack-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/></svg></span>
              <span className="stack-num">01</span>
            </div>
            <h3>Frontend</h3>
            <p>Fast, accessible interfaces that feel effortless on every screen.</p>
            <ul className="tech-list" aria-label="Frontend technologies">
              <li>JavaScript</li><li>TypeScript</li><li>React</li><li>Next.js</li><li>Vue.js</li><li>Svelte</li><li>Astro</li><li>Tailwind CSS</li><li>Framer Motion</li><li>Vite</li>
            </ul>
          </article>

          <article className="stack-card span-5 reveal" style={{"--accent": "34, 211, 238", "--delay": "80ms"}}>
            <div className="stack-head">
              <span className="stack-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/></svg></span>
              <span className="stack-num">02</span>
            </div>
            <h3>Backend</h3>
            <p>Clean logic and APIs that keep everything connected.</p>
            <ul className="tech-list" aria-label="Backend technologies">
              <li>Node.js</li><li>Express</li><li>NestJS</li><li>REST APIs</li><li>GraphQL</li><li>Python</li><li>FastAPI</li><li>Django</li><li>Serverless</li>
            </ul>
          </article>

          <article className="stack-card span-5 reveal" style={{"--accent": "183, 155, 255"}}>
            <div className="stack-head">
              <span className="stack-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/></svg></span>
              <span className="stack-num">03</span>
            </div>
            <h3>Database &amp; Auth</h3>
            <p>Secure data and logins your customers can trust.</p>
            <ul className="tech-list" aria-label="Database and authentication technologies">
              <li>PostgreSQL</li><li>MongoDB</li><li>Supabase</li><li>Firebase</li><li>MySQL</li><li>Redis</li><li>Prisma</li><li>Auth0</li><li>Clerk</li>
            </ul>
          </article>

          <article className="stack-card span-7 reveal" style={{"--accent": "34, 211, 238", "--delay": "80ms"}}>
            <div className="stack-head">
              <span className="stack-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg></span>
              <span className="stack-num">04</span>
            </div>
            <h3>E-commerce &amp; CMS</h3>
            <p>Stores that take payments and content you can edit yourself.</p>
            <ul className="tech-list" aria-label="E-commerce and CMS technologies">
              <li>Shopify</li><li>WooCommerce</li><li>WordPress</li><li>Webflow</li><li>Sanity</li><li>Contentful</li><li>Paystack</li><li>Stripe</li><li>Klaviyo</li>
            </ul>
          </article>

          <article className="stack-card span-7 reveal" style={{"--accent": "245, 239, 230"}}>
            <div className="stack-head">
              <span className="stack-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/></svg></span>
              <span className="stack-num">05</span>
            </div>
            <h3>Tools</h3>
            <p>A tight workflow from first sketch to live launch.</p>
            <ul className="tech-list" aria-label="Design and development tools">
              <li>Figma</li><li>Framer</li><li>Git</li><li>GitHub</li><li>VS Code</li><li>Cursor</li><li>Vercel</li><li>Netlify</li><li>Cloudflare</li><li>Notion</li><li>Linear</li><li>Postman</li>
            </ul>
          </article>

          <article className="stack-card span-5 reveal" style={{"--accent": "139, 92, 246", "--delay": "80ms"}}>
            <div className="stack-head">
              <span className="stack-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l1.9 4.9L19 9.8l-4.1 3 1.1 5.2L12 15.3 8 18l1.1-5.2L5 9.8l5.1-1.9L12 3z"/></svg></span>
              <span className="stack-num">06</span>
            </div>
            <h3>Extra</h3>
            <p>The details that turn a good site into a growth channel.</p>
            <ul className="tech-list" aria-label="Extra skills">
              <li>SEO</li><li>Google Analytics</li><li>Core Web Vitals</li><li>Accessibility</li><li>Responsive Design</li><li>UI/UX</li><li>Email Marketing</li><li>A/B Testing</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
