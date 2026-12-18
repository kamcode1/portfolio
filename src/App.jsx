import React, { useEffect, useRef, useState } from 'react';

const LINKEDIN = 'https://www.linkedin.com/in/kamnoahephrem';
const GITHUB = 'https://github.com/kamcode1';
const CFI_CERT = 'https://credentials.corporatefinanceinstitute.com/9a7a8fb7-1c8f-4276-b402-6459090e12f7';

const nav = [
  ['work', 'Work'],
  ['expertise', 'Expertise'],
  ['experience', 'Experience'],
  ['credentials', 'Credentials'],
  ['contact', 'Contact'],
];

const stats = [
  { value: 30, suffix: '%+', label: 'Lower cloud costs', note: 'L-ift BV' },
  { value: 35, suffix: '%', label: 'Faster deployments', note: 'L-ift BV' },
  { value: 20, suffix: '%', label: 'More frequent releases', note: 'L-ift BV' },
];

const skills = ['AWS', 'Cloud infrastructure', 'Release automation', 'Monitoring', 'Python', 'Django REST Framework', 'MySQL', 'Financial modelling', 'Budgeting & forecasting', 'Excel', 'Team leadership', 'Project delivery'];

const Icon = ({ name }) => {
  const paths = {
    lead: <><circle cx="12" cy="7" r="3.2" /><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6" /><path d="M19 4.5l1.5-1.5M5 4.5 3.5 3" /></>,
    cloud: <><path d="M7 18h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.1 4.5 4.5 0 0 0 7 18Z" /><path d="m10 14 2-2 2 2M12 12v5" /></>,
    cost: <><path d="M4 19V5M4 19h16" /><path d="m7 15 4-4 3 3 5-6" /><path d="M15 8h4v4" /></>,
    deliver: <><rect x="3.5" y="4.5" width="17" height="15" rx="2.5" /><path d="M3.5 9h17M8 13.5l2 2 4-4" /></>,
    arrow: <path d="M7 17 17 7M8 7h9v9" />,
    pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></>,
    linkedin: <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5V16M8 7.8v.1M11.5 16v-3.2c0-1.4 1-2.3 2.2-2.3s2 .9 2 2.3V16M11.5 10.5V16" /></>,
    github: <path d="M9 19c-4 1.3-4-2-5.6-2.5M14.6 21v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.4 5.6-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.6 2.4 5.6 2.7 5.6 2.7a4.4 4.4 0 0 0-.1 3.3A4.7 4.7 0 0 0 4.2 9.3c0 4.6 2.9 5.7 5.6 6a3 3 0 0 0-.8 2.3V21" />,
    menu: <path d="M4 8h16M4 16h16" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
  };
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
};

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('is-visible')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = nav.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);
  return active;
}

function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = t => {
        const p = Math.min((t - start) / 1400, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{n}<em>{suffix}</em></span>;
}

const spotlight = e => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

function Header() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const h = document.documentElement;
      h.style.setProperty('--progress', `${(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100}%`);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { document.body.classList.toggle('menu-open', open); }, [open]);
  return <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
    <div className="progress" aria-hidden="true" />
    <div className="shell header-inner">
      <a className="brand" href="#top" onClick={() => setOpen(false)}><span className="monogram">KE</span><span className="brand-name">Kam Ephrem</span></a>
      <nav aria-label="Main navigation" id="site-nav">
        {nav.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="btn btn-small header-cta" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Let&apos;s talk<span className="sr-only"> (opens LinkedIn in a new tab)</span></a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(o => !o)}><Icon name={open ? 'close' : 'menu'} /><span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span></button>
    </div>
  </header>;
}

export default function App() {
  useReveal();
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <section className="hero" id="top">
        <div className="hero-glow" aria-hidden="true" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="status" data-reveal><span className="dot" aria-hidden="true" />CTO at Ella Tech · DevOps at L-ift BV</p>
            <h1 data-reveal style={{ '--d': '80ms' }}>Technology leadership that turns <em>infrastructure, teams and cost</em> into delivery.</h1>
            <p className="lede" data-reveal style={{ '--d': '160ms' }}>I&apos;m Kam Ephrem, a CTO and technology leader. I connect people, cloud platforms and practical decisions so the work actually ships, and costs less to run.</p>
            <div className="hero-actions" data-reveal style={{ '--d': '240ms' }}>
              <a className="btn btn-primary" href="#work">View selected work <Icon name="arrow" /></a>
              <a className="btn btn-ghost" href="#contact">Get in touch</a>
            </div>
            <p className="location" data-reveal style={{ '--d': '320ms' }}><Icon name="pin" />Based in Addis Ababa</p>
          </div>
          <figure className="portrait" data-reveal style={{ '--d': '200ms' }}>
            <div className="portrait-frame">
              <img src="/kam-ephrem-1000.jpg" srcSet="/kam-ephrem-600.jpg 600w, /kam-ephrem-1000.jpg 1000w" sizes="(max-width: 900px) 88vw, 440px" width="1000" height="1500" alt="Portrait of Kam Ephrem, smiling with arms crossed in a navy blazer" fetchPriority="high" />
            </div>
            <a className="chip chip-a" href="#cred-aws"><strong>AWS <Icon name="arrow" /></strong>Solutions Architect – Associate<span className="sr-only"> (see credentials)</span></a>
            <a className="chip chip-b" href={CFI_CERT} target="_blank" rel="noopener noreferrer"><strong>FMVA <Icon name="arrow" /></strong>Corporate Finance Institute<span className="sr-only"> certificate (opens in a new tab)</span></a>
          </figure>
        </div>
        <div className="shell">
          <dl className="stats" data-reveal>
            {stats.map(s => <div key={s.label}><dt>{s.label}<small>{s.note}</small></dt><dd><CountUp value={s.value} suffix={s.suffix} /></dd></div>)}
          </dl>
        </div>
      </section>

      <div className="marquee" aria-label="Skills">
        <div className="marquee-track">
          {[0, 1].map(k => <ul key={k} aria-hidden={k === 1 ? 'true' : undefined}>{skills.map(s => <li key={s}>{s}</li>)}</ul>)}
        </div>
      </div>

      <section className="section" id="work">
        <div className="shell">
          <header className="section-head" data-reveal>
            <p className="kicker"><span>01</span>Selected work</p>
            <h2>Leadership in practice.</h2>
            <p>Three examples of how I combine strategy, infrastructure and hands-on engineering.</p>
          </header>
          <div className="cases">
            <article className="case case-feature" data-reveal onMouseMove={spotlight}>
              <div className="case-meta"><span className="tag">Technology leadership</span><span className="case-org">Ella Tech · CTO</span></div>
              <h3>Building delivery capability from the ground up</h3>
              <p>I work alongside the CEO on company setup and oversee delivery across web, mobile and backend services.</p>
              <ul className="case-points">
                <li><strong>Azeb Baltina</strong><span>Delivered</span></li>
                <li><strong>Ella IT</strong><span>In development</span></li>
              </ul>
              <div className="case-art art-ella" aria-hidden="true"><span>ELLA</span><span>TECH</span></div>
            </article>
            <article className="case" data-reveal style={{ '--d': '100ms' }} onMouseMove={spotlight}>
              <div className="case-meta"><span className="tag">Cloud &amp; DevOps</span><span className="case-org">L-ift BV</span></div>
              <h3>Leaner, faster cloud operations</h3>
              <p>Right-sizing, pricing changes and automation made cloud operations cheaper and more reliable.</p>
              <div className="metric-bars" aria-label="Results">
                <div><span>Cloud cost</span><b style={{ '--w': '30%' }} /><strong>−30%+</strong></div>
                <div><span>Deploy time</span><b style={{ '--w': '35%' }} /><strong>−35%</strong></div>
                <div><span>Release freq.</span><b style={{ '--w': '20%' }} /><strong>+20%</strong></div>
              </div>
            </article>
            <article className="case" data-reveal style={{ '--d': '200ms' }} onMouseMove={spotlight}>
              <div className="case-meta"><span className="tag">Backend engineering</span><span className="case-org">ALX capstone</span></div>
              <h3>E-commerce product API</h3>
              <p>Product CRUD, user management and cart features with token-based authentication.</p>
              <pre className="code" aria-hidden="true"><code><i>GET</i>  /api/products/{'\n'}<i>POST</i> /api/cart/items/{'\n'}<i>AUTH</i> Bearer &lt;jwt&gt;</code></pre>
              <ul className="stack"><li>Django</li><li>DRF</li><li>MySQL</li><li>JWT</li></ul>
              <a className="link-arrow" href="https://github.com/kamcode1/CapstoneProject" target="_blank" rel="noopener noreferrer">View repository <Icon name="arrow" /><span className="sr-only"> (opens in a new tab)</span></a>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="expertise">
        <div className="shell">
          <header className="section-head" data-reveal>
            <p className="kicker"><span>02</span>Expertise</p>
            <h2>Where I add the most value.</h2>
          </header>
          <div className="bento">
            {[
              ['lead', 'Technology leadership', 'Connecting teams, delivery and the decisions behind the work, from recruitment to direct work with leadership.'],
              ['cloud', 'Cloud & DevOps', 'Infrastructure, monitoring and release automation that the applications and teams depend on.'],
              ['cost', 'Operations & cost', 'Reviewing usage, subscriptions and operating costs so decisions stay connected to the resources they consume.'],
              ['deliver', 'Project delivery', 'Coordinating work across disciplines and platforms, shaped by a background in civil engineering.'],
            ].map(([icon, title, text], i) => <article key={title} className="bento-card" data-reveal style={{ '--d': `${i * 80}ms` }} onMouseMove={spotlight}>
              <span className="bento-icon"><Icon name={icon} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="shell exp-grid">
          <header className="section-head sticky" data-reveal>
            <p className="kicker"><span>03</span>Experience &amp; education</p>
            <h2>A cross-disciplinary path.</h2>
            <p>Technology, civil engineering and general management. I bring an engineer&apos;s rigour and an operator&apos;s eye for cost to every team I lead.</p>
            <a className="link-arrow" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Full history on LinkedIn <Icon name="arrow" /><span className="sr-only"> (opens in a new tab)</span></a>
          </header>
          <ol className="timeline">
            {[
              ['Now', 'Chief Technology Officer', 'Ella Tech', 'Company setup with the CEO; delivery across web, mobile and backend services.'],
              ['Now', 'DevOps', 'L-ift BV', 'Cloud infrastructure, monitoring and release automation; over 30% lower cloud costs.'],
              ['MSc', 'Computer Science', 'HiLCoE', 'Postgraduate study in computer science.'],
              ['BSc', 'Civil Engineering', 'Addis Ababa University', 'An engineering foundation in planning, structure and delivery.'],
            ].map(([when, role, org, text], i) => <li key={role} data-reveal style={{ '--d': `${i * 80}ms` }}>
              <span className="when">{when}</span>
              <div><h3>{role}</h3><p className="org">{org}</p><p>{text}</p></div>
            </li>)}
          </ol>
        </div>
      </section>

      <section className="section section-alt" id="credentials">
        <div className="shell">
          <header className="section-head" data-reveal>
            <p className="kicker"><span>04</span>Credentials</p>
            <h2>Certified across cloud and finance.</h2>
          </header>
          <div className="creds">
            <article className="cred" id="cred-aws" data-reveal onMouseMove={spotlight}>
              <div className="cred-badge aws" aria-hidden="true">AWS</div>
              <div>
                <p className="tag">Cloud architecture</p>
                <h3>AWS Certified Solutions Architect – Associate</h3>
                <p className="issuer">Amazon Web Services · Active until February 2027</p>
                <p>Designing resilient, cost-optimised architectures on AWS, applied directly to infrastructure and cost work.</p>
              </div>
            </article>
            <article className="cred" id="cred-fmva" data-reveal style={{ '--d': '100ms' }} onMouseMove={spotlight}>
              <div className="cred-badge fmva" aria-hidden="true">FMVA</div>
              <div>
                <p className="tag">Finance &amp; analysis</p>
                <h3>Financial Modeling &amp; Valuation Analyst</h3>
                <p className="issuer">Corporate Finance Institute · Awarded July 2022</p>
                <ul className="stack"><li>Budgeting &amp; forecasting</li><li>3-statement modelling</li><li>Excel dashboards</li><li>PowerPoint reporting</li></ul>
                <a className="link-arrow" href={CFI_CERT} target="_blank" rel="noopener noreferrer">View CFI course certificate: Business Valuation Modeling Part II <Icon name="arrow" /><span className="sr-only"> (opens in a new tab)</span></a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="approach">
        <div className="shell">
          <header className="section-head" data-reveal>
            <p className="kicker"><span>05</span>Approach</p>
            <h2>Connecting the decisions to delivery.</h2>
          </header>
          <div className="principles">
            {[
              ['People & ownership', 'Recruitment, team coordination and direct work with leadership connect the work to the people responsible for it.'],
              ['Platforms & delivery', 'Cloud infrastructure, monitoring and release automation support the applications and teams that depend on them.'],
              ['Resources & decisions', 'Reviewing usage, subscriptions and costs keeps operational decisions tied to the resources they consume.'],
            ].map(([title, text], i) => <article key={title} data-reveal style={{ '--d': `${i * 90}ms` }}>
              <span className="num">0{i + 1}</span><h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="shell contact-inner" data-reveal>
          <p className="kicker"><span>06</span>Let&apos;s connect</p>
          <h2>Have a challenge in mind?<br /><em>Let&apos;s talk about it.</em></h2>
          <p>Open to conversations about technology leadership, cloud and DevOps, and operational challenges.</p>
          <div className="contact-actions">
            <a className="btn btn-primary btn-lg" href={LINKEDIN} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />Message me on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
            <a className="btn btn-ghost btn-lg" href={GITHUB} target="_blank" rel="noopener noreferrer"><Icon name="github" />Explore my GitHub<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer">
      <div className="shell footer-inner">
        <p>© {new Date().getFullYear()} Kam Ephrem · Technology &amp; Operations</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  </>;
}
