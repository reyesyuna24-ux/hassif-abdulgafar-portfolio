export default function SiteFooter() {
  return (
    <>
  <footer className="site-footer">
    <div className="container">
      <div className="footer-top">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label="Hassif Abdulgafar — back to top">abdul<span>.</span></a>
          <p>I build websites that look expensive and sell like crazy. Based online, working worldwide.</p>
          <p className="footer-availability"><span className="pulse-dot" aria-hidden="true"></span> Available for new projects</p>
        </div>

        <nav className="footer-col" aria-label="Footer navigation">
          <h3>Explore</h3>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#stack">Stack</a>
          <a href="#process">Process</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="footer-col">
          <h3>Say hello</h3>
          <div className="social-list">
            <a href="https://wa.me/2349162113468" target="_blank" rel="noopener" aria-label="WhatsApp Abdul on +234 916 211 3468"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l2-5a8.3 8.3 0 0 1-1-4 8.4 8.4 0 0 1 8.5-8.4 8.4 8.4 0 0 1 8.5 7.9z"/></svg> WhatsApp · +234 916 211 3468 <span aria-hidden="true">↗</span></a>
            <a href="mailto:hassifyinka@gmail.com" aria-label="Email Abdul at hassifyinka@gmail.com"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.8 7.2 8.2 5.8 8.2-5.8"/></svg> hassifyinka@gmail.com <span aria-hidden="true">↗</span></a>
            <a href="https://github.com/Emperor07-cyber" target="_blank" rel="noopener" aria-label="Abdul on GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22"/></svg> GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© <span id="year">2026</span> Abdul. All rights reserved.</p>
        <p>Designed &amp; built by Abdul. Fueled by iced coffee.</p>
        <a className="back-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </div>
    <p className="footer-giant" aria-hidden="true">abdul.</p>
  </footer>
    </>
  );
}
