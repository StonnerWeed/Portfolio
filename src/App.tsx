const pricingPlans = [
  {
    name: "Starter",
    price: "₹500–₹1,000",
    description: "A focused one-page website for individuals and new businesses.",
    features: ["1-page custom design", "Mobile responsive", "Contact section", "7-day delivery"],
  },
  {
    name: "Business",
    price: "₹2,000–₹5,000",
    description: "A complete, professional website designed to help your business grow.",
    features: ["Up to 5 pages", "Custom UI/UX design", "Basic SEO setup", "14-day delivery"],
    featured: true,
  },
  {
    name: "Custom",
    price: "Let’s talk",
    description: "A flexible package for redesigns, larger websites, and unique ideas.",
    features: ["Custom page count", "Advanced interactions", "Priority support", "Flexible timeline"],
  },
];

const services = [
  {
    number: "01",
    title: "UI/UX Design",
    description:
      "Clear, intuitive interfaces shaped around real people and measurable business goals.",
  },
  {
    number: "02",
    title: "Landing Pages",
    description:
      "Focused, high-converting pages that turn attention into meaningful action.",
  },
  {
    number: "03",
    title: "Website Redesigns",
    description:
      "Strategic visual and structural upgrades that make existing websites feel new again.",
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "arrow diagonal" : "arrow"}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ProjectMockup({ theme }: { theme: string }) {
  if (theme === "kinetiq") {
    return (
      <div className="mockup mockup-kinetiq">
        <div className="mock-nav">
          <b>KINETIQ</b>
          <span>MENU +</span>
        </div>
        <p className="mock-kicker">INDEPENDENT CREATIVE STUDIO</p>
        <div className="kinetiq-word">MOVE</div>
        <div className="kinetiq-orb" />
        <div className="kinetiq-meta">BRAND / DIGITAL / MOTION</div>
      </div>
    );
  }

  if (theme === "aster") {
    return (
      <div className="mockup mockup-aster">
        <div className="mock-nav">
          <b>aster°</b>
          <span>Overview&nbsp;&nbsp; Card&nbsp;&nbsp; Insights</span>
          <i>Open account</i>
        </div>
        <div className="aster-copy">
          <p>MONEY, MADE CLEAR.</p>
          <h3>Build your future,<br />one move at a time.</h3>
          <button tabIndex={-1}>Start building</button>
        </div>
        <div className="aster-phone">
          <div className="phone-bar" />
          <p>TOTAL BALANCE</p>
          <strong>$24,860.00</strong>
          <div className="mini-chart">
            <span /><span /><span /><span /><span /><span /><span />
          </div>
        </div>
      </div>
    );
  }

  if (theme === "noma") {
    return (
      <div className="mockup mockup-noma">
        <div className="mock-nav">
          <span>SHOP</span>
          <b>NŌMA</b>
          <span>CART (0)</span>
        </div>
        <div className="noma-copy">
          <p>FORM, FUNCTION, FEELING.</p>
          <h3>Objects for<br />quiet living.</h3>
        </div>
        <div className="noma-object">
          <div className="vase-neck" />
          <div className="vase-body" />
        </div>
        <span className="noma-price">CERAMIC 04<br />$148</span>
      </div>
    );
  }

  return (
    <div className="mockup mockup-vanta">
      <div className="vanta-photo">
        <div className="building building-one" />
        <div className="building building-two" />
      </div>
      <div className="mock-nav">
        <b>VANTA</b>
        <span>PROPERTIES&nbsp;&nbsp; JOURNAL&nbsp;&nbsp; CONTACT</span>
      </div>
      <div className="vanta-copy">
        <p>LOS ANGELES / CA</p>
        <h3>Spaces that<br />speak softly.</h3>
      </div>
      <div className="vanta-count">01 <span>—</span> 05</div>
    </div>
  );
}

function DiscordPage() {
  return (
    <main className="discord-page">
      <div className="discord-glow" />
      <a className="logo discord-logo" href="./" aria-label="Back to portfolio">
        Gyananjay<span>.</span>
      </a>
      <section className="discord-card">
        <span className="section-index">LET’S CONNECT</span>
        <h1>Find me on Discord</h1>
        <p>Send me a friend request or message me using my Discord ID:</p>
        <div className="discord-id">
          <span>Discord ID</span>
          <strong>Official_rajput21</strong>
        </div>
        <p className="discord-note">
          Mention your project when you message me, and I’ll get back to you as
          soon as I can.
        </p>
        <a className="discord-back" href="./">
          <Arrow /> Back to portfolio
        </a>
      </section>
    </main>
  );
}

export default function App() {
  const showDiscordPage =
    new URLSearchParams(window.location.search).get("contact") === "discord";

  if (showDiscordPage) {
    return <DiscordPage />;
  }

  return (
    <div className="site-shell">
      <div className="ambient-glow" />

      <header className="nav-wrap">
        <nav className="navbar" aria-label="Main navigation">
          <a className="logo" href="#top" aria-label="Gyananjay Singh, home">
            Gyananjay<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#pricing">Pricing</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-status" href="#contact">
            <span />
            Available for work
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-pad" id="top">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            <span>Freelance web designer</span>
            <span className="eyebrow-place">Uttar Pradesh · India</span>
          </div>
          <div className="hero-title">
            <h1>
              I design digital
              <span>experiences that <em>hit different.</em></span>
            </h1>
            <div className="hero-marker" aria-hidden="true">✳</div>
          </div>
          <div className="hero-bottom">
            <p>
              I’m Gyananjay — a freelance designer crafting bold, precise
              websites for ambitious brands ready to stand apart.
            </p>
            <a className="primary-cta" href="#pricing">
              View affordable plans
              <Arrow diagonal />
            </a>
            <a className="scroll-note" href="#pricing">
              <span>Scroll to explore</span>
              <span className="scroll-line" />
            </a>
          </div>
        </section>

        <section className="work pricing section-pad" id="pricing">
          <div className="section-heading">
            <div>
              <span className="section-index">01 / SIMPLE PRICING</span>
              <h2>Affordable by design</h2>
            </div>
            <p>
              Quality web design shouldn’t be out of reach. Choose a clear,
              honest package with no hidden costs.
            </p>
          </div>
          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <article
                className={`pricing-card${plan.featured ? " featured" : ""}`}
                key={plan.name}
              >
                {plan.featured && <span className="popular-label">Most popular</span>}
                <div className="pricing-card-top">
                  <span className="plan-name">{plan.name}</span>
                  <h3>{plan.price}</h3>
                  <p>{plan.description}</p>
                </div>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a href="#contact">
                  Choose {plan.name}
                  <Arrow diagonal />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about section-pad" id="about">
          <span className="section-index">02 / APPROACH</span>
          <div className="about-grid">
            <h2>
              Good design looks sharp.
              <span>Great design moves people.</span>
            </h2>
            <div className="about-copy">
              <p>
                I blend strategy, visual craft, and interaction to create
                websites that don’t just look good — they work hard.
              </p>
              <a href="#contact">More about me <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-heading services-heading">
            <div>
              <span className="section-index">03 / WHAT I DO</span>
              <h2>Ways I can help</h2>
            </div>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <span>{service.number}</span>
                <div className="service-icon" aria-hidden="true">
                  {service.number === "01" && <><i /><i /></>}
                  {service.number === "02" && <><i /><b /></>}
                  {service.number === "03" && <><i /><i /><i /></>}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-orbit" aria-hidden="true">
            <span />
          </div>
          <span className="section-index">04 / LET’S WORK TOGETHER</span>
          <h2>Have a project in mind?</h2>
          <a
            href="?contact=discord"
            aria-label="View my Discord contact details"
          >
            Let’s make it happen <Arrow diagonal />
          </a>
          <div className="contact-footer">
            <span>© 2025 Gyananjay Singh</span>
            <div>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
              <a
                href="?contact=discord"
                title="Official_rajput21"
              >
                Discord
              </a>
              <a
                href="https://www.instagram.com/official_rajput_002100/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </div>
            <a href="#top">Back to top ↑</a>
          </div>
        </section>
      </main>
    </div>
  );
}
