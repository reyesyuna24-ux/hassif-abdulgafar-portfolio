export default function Testimonials() {
  return (
    <>
    <section className="section testimonials" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker"><span>06</span> Kind Words</p>
          <div className="heading-row">
            <h2 id="testimonials-title">They came for a website. They stayed for the <em>results.</em></h2>
          </div>
        </header>

        <div className="testimonial-grid">
          <figure className="testimonial-card reveal">
            <div className="stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div>
            <blockquote>“Abdul took our store from ‘nice’ to ‘sold out’. The site finally feels like our brand, and checkout is so easy that customers stopped messaging us to ask how to pay.”</blockquote>
            <figcaption>
              <span className="avatar" aria-hidden="true">AM</span>
              <span><strong>Ashley Miller</strong><small>Founder, Lumière Skin</small></span>
            </figcaption>
          </figure>

          <figure className="testimonial-card is-featured reveal" style={{"--delay": "90ms"}}>
            <div className="stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div>
            <blockquote>“She understood my restaurant in one call. Two weeks later I had a site people screenshot and a reservation form that actually gets used every day.”</blockquote>
            <figcaption>
              <span className="avatar" aria-hidden="true">DC</span>
              <span><strong>Daniel Carter</strong><small>Owner, Ember &amp; Oak</small></span>
            </figcaption>
          </figure>

          <figure className="testimonial-card reveal" style={{"--delay": "180ms"}}>
            <div className="stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div>
            <blockquote>“Fast, sharp and honest. Abdul told me what to cut, what to keep, and built something that brings real enquiries every week. Worth every penny — and then some.”</blockquote>
            <figcaption>
              <span className="avatar" aria-hidden="true">CB</span>
              <span><strong>Chloe Bennett</strong><small>Director, Haven Estates</small></span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
    </>
  );
}
