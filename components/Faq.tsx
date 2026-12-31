export default function Faq() {
  return (
    <>
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker"><span>08</span> FAQ</p>
          <div className="heading-row">
            <h2 id="faq-title">Questions? <em>I’ve got answers.</em></h2>
            <p className="section-intro">The things business owners ask me most — answered straight, with no fine print.</p>
          </div>
        </header>

        <div className="faq-grid">
          <aside className="faq-aside reveal">
            <div className="faq-aside-card">
              <span className="faq-aside-mark" aria-hidden="true">✦</span>
              <p className="faq-aside-quote">Still deciding? <em>Let’s talk it through.</em></p>
              <p>Message me <strong>“HI ABDUL”</strong> on WhatsApp or email <a href="mailto:hassifyinka@gmail.com">hassifyinka@gmail.com</a>. I answer every message myself, usually within 24 hours.</p>
              <a className="btn btn-hire magnetic" href="https://wa.me/2349162113468" target="_blank" rel="noopener">Ask me anything <span aria-hidden="true">→</span></a>
            </div>
          </aside>

          <div className="faq-list reveal" style={{"--delay": "100ms"}}>
            <details className="faq-item" open>
              <summary><span>How long will my website take?</span><i aria-hidden="true"></i></summary>
              <div className="faq-answer"><p>Most landing pages go live in 5–7 days. Business websites take 1–2 weeks, and online stores 2–3 weeks. You get a clear timeline before we start, and I keep you posted at every stage.</p></div>
            </details>
            <details className="faq-item">
              <summary><span>Can customers pay on my online store?</span><i aria-hidden="true"></i></summary>
              <div className="faq-answer"><p>Yes. I set up secure checkout with Paystack and Stripe, so local and international customers can pay by card, transfer or wallet. I test every payment flow before launch, including failed payments and refunds.</p></div>
            </details>
            <details className="faq-item">
              <summary><span>Can I update products and pages myself?</span><i aria-hidden="true"></i></summary>
              <div className="faq-answer"><p>Absolutely. I build on Shopify or WordPress and record a short walkthrough video just for you. Adding products, changing prices or editing text will be simple — no code needed. If you get stuck later, message me.</p></div>
            </details>
            <details className="faq-item">
              <summary><span>Do you work with clients outside your country?</span><i aria-hidden="true"></i></summary>
              <div className="faq-answer"><p>All the time. Most of my work happens online. We can chat on WhatsApp, by email or on a video call, and I schedule calls in your time zone. Different country, same smooth process.</p></div>
            </details>
            <details className="faq-item">
              <summary><span>What do you need from me to get started?</span><i aria-hidden="true"></i></summary>
              <div className="faq-answer"><p>Your logo (if you have one), a short description of your business, a few websites you like and your main goal. If you don’t have everything ready, don’t worry — I’ll guide you through it in our first chat.</p></div>
            </details>
            <details className="faq-item">
              <summary><span>How do payments work?</span><i aria-hidden="true"></i></summary>
              <div className="faq-answer"><p>Projects start with a 50% deposit to book your slot, and the balance is due before launch. For bigger builds, we can split payments into milestones. You get a simple invoice and receipt for every payment.</p></div>
            </details>
            <details className="faq-item">
              <summary><span>What if I need changes after launch?</span><i aria-hidden="true"></i></summary>
              <div className="faq-answer"><p>Every project includes 14 days of post-launch support for fixes and small tweaks. After that, I offer affordable hourly support or a monthly care plan for updates, new pages and ongoing improvements.</p></div>
            </details>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
