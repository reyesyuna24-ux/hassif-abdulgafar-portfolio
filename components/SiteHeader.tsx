export default function SiteHeader() {
  return (
    <>
  <header className="site-header">
    <nav className="nav container" aria-label="Primary navigation">
      <a className="brand" href="#top" aria-label="Hassif Abdulgafar — back to top">abdul<span>.</span></a>

      <div className="nav-panel" id="nav-menu">
        <a className="nav-link" href="#work">Work</a>
        <a className="nav-link" href="#services">Services</a>
        <a className="nav-link" href="#stack">Stack</a>
        <a className="nav-link" href="#process">Process</a>
        <a className="nav-link" href="#contact">Contact</a>
        <a className="btn btn-hire nav-cta magnetic" href="https://wa.me/2349162113468" target="_blank" rel="noopener">
          Hire Me
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </a>
      </div>

      <button className="theme-toggle" type="button" id="theme-toggle" aria-label="Switch to light mode">
        <svg className="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>
        <svg className="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>
      </button>

      <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">
        <span></span><span></span><span></span>
      </button>
    </nav>
  </header>

    </>
  );
}
