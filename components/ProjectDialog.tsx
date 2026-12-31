export default function ProjectDialog() {
  return (
    <>
<dialog className="project-dialog" id="project-dialog" aria-labelledby="dialog-title">
    <div className="dialog-shell">
      <button className="dialog-close" type="button" aria-label="Close project preview" data-close-dialog>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
      <div className="dialog-grid">
        <div className="dialog-visual">
          <div id="dialog-visual-slot"></div>
          <p className="dialog-note"><span aria-hidden="true">✦</span> Concept preview · Original design created for this portfolio</p>
        </div>
        <div className="dialog-content">
          <p className="dialog-kicker"><span>Concept build</span><span id="dialog-category"></span></p>
          <h2 id="dialog-title"></h2>
          <p className="dialog-tagline" id="dialog-tagline"></p>
          <p className="dialog-summary" id="dialog-summary"></p>
          <h3>What it does</h3>
          <ul className="dialog-points" id="dialog-points"></ul>
          <div className="dialog-stack" id="dialog-stack" aria-label="Suggested tools"></div>
          <div className="dialog-actions">
            <a className="btn btn-primary magnetic" href="https://wa.me/2349162113468" target="_blank" rel="noopener">Build something like this <span aria-hidden="true">→</span></a>
            <button className="btn btn-ghost" type="button" data-close-dialog>Keep browsing</button>
          </div>
        </div>
      </div>
    </div>
  </dialog>
  
    </>
  );
}
