import React, { useEffect, useRef, useState } from 'react';

const LINKEDIN = 'https://www.linkedin.com/in/kamnoahephrem';
const GITHUB = 'https://github.com/kamcode1';
const TELEGRAM = 'https://t.me/Kam_Noah';
const EMAIL = 'kamnoah88@gmail.com';
const AWS_CERT = 'https://www.credly.com/badges/453f8057-8b77-4d70-9bda-feb71c9cb16b';
const AWS_CCP_CERT = 'https://www.credly.com/badges/3bc6b5cb-7436-4f19-a1ab-a8e09e22930f';
const GCP_BADGE = 'https://www.credly.com/badges/ec06c1f0-3f7f-4f99-b443-7207c91d4683';
const CFI_CERT = 'https://credentials.corporatefinanceinstitute.com/74c272af-0529-4284-82d1-002370f0bb67';

const nav = [
  ['work', 'Work'],
  ['expertise', 'Expertise'],
  ['experience', 'Experience'],
  ['credentials', 'Credentials'],
  ['contact', 'Contact'],
];

const stats = [
  { value: 30, suffix: '%+', label: 'Lower cloud costs' },
  { value: 35, suffix: '%', label: 'Faster deployments' },
  { value: 20, suffix: '%', label: 'More frequent releases' },
];

const skills = ['AWS', 'Cloud infrastructure', 'Release automation', 'Monitoring', 'Python', 'Django REST Framework', 'MySQL', 'Financial modelling', 'Budgeting & forecasting', 'Excel', 'Team leadership', 'Project delivery'];

const Icon = ({ name, className = '' }) => {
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
    telegram: <path d="M21 4 3 11l6 2.2M21 4l-3 15.5-9-6.3M21 4 9 13.2v5.3l3.1-3.1" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.6 7.6 8.4 6 8.4-6" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></>,
    moon: <path d="M20.2 14.3A8.4 8.4 0 0 1 9.7 3.8a8.4 8.4 0 1 0 10.5 10.5Z" />,
  };
  return <svg className={`icon${className ? ` ${className}` : ''}`} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
};

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll reveals are an enhancement: the prerendered page is fully visible, and
// only content still below the fold when the script starts gets hidden and
// faded in. If the script never runs, nothing stays hidden.
function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || reducedMotion()) return;
    const els = [...document.querySelectorAll('[data-reveal]')];
    const fold = window.innerHeight * 0.92;
    els.forEach(el => { if (el.getBoundingClientRect().top < fold) el.classList.add('is-visible'); });
    document.documentElement.classList.add('reveal-on');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    els.filter(el => !el.classList.contains('is-visible')).forEach(el => io.observe(el));
    return () => { io.disconnect(); document.documentElement.classList.remove('reveal-on'); };
  }, []);
}

function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    // The hero is observed too, so the highlight clears when back at the top.
    const sections = ['top', ...nav.map(([id]) => id)].map(id => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) setActive(e.target.id === 'top' ? '' : e.target.id);
    }), { rootMargin: '-45% 0px -50% 0px' });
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
    // Only count up for numbers the visitor has not seen yet; resetting one
    // that is already on screen would make it flicker.
    if (reducedMotion() || !('IntersectionObserver' in window) || el.getBoundingClientRect().top < window.innerHeight) return;
    setN(0);
    let frame;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = t => {
        const p = Math.min((t - start) / 1400, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <span ref={ref}><span className="sr-only">{value}{suffix}</span><span aria-hidden="true">{n}<em>{suffix}</em></span></span>;
}

const THEME_COLORS = { dark: '#0a0c0f', light: '#fbfbf9' };
const systemTheme = () => (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
const applyTheme = theme => {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
};

// The theme is first set by a small inline script in index.html, before the
// page paints: a saved choice wins, otherwise the visitor's system setting.
function useTheme() {
  const [theme, setTheme] = useState(null);
  useEffect(() => {
    const current = document.documentElement.dataset.theme || systemTheme();
    applyTheme(current);
    setTheme(current);
    // Follow the system setting until the visitor picks a theme by hand.
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = () => {
      let saved = null;
      try { saved = localStorage.getItem('theme'); } catch {}
      if (saved !== 'light' && saved !== 'dark') { applyTheme(systemTheme()); setTheme(systemTheme()); }
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);
  const toggle = () => {
    const next = (theme || systemTheme()) === 'light' ? 'dark' : 'light';
    const root = document.documentElement;
    root.classList.add('theme-anim');
    window.setTimeout(() => root.classList.remove('theme-anim'), 450);
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch {}
    setTheme(next);
  };
  return [theme, toggle];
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
  const toggle = useRef(null);
  const [theme, toggleTheme] = useTheme();
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const h = document.documentElement;
      h.style.setProperty('--progress', `${(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100}%`);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);
  // While the mobile menu is open: lock scrolling, keep focus out of the page
  // behind it, close on Escape, and close if the layout switches to desktop.
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const behind = [document.getElementById('main'), document.querySelector('.footer')].filter(Boolean);
    behind.forEach(el => { el.inert = open; });
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const desktop = window.matchMedia('(min-width: 901px)');
    const onDesktop = e => { if (e.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onDesktop);
    return () => { document.removeEventListener('keydown', onKey); desktop.removeEventListener('change', onDesktop); };
  }, [open]);
  const close = () => setOpen(false);
  return <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
    <div className="progress" aria-hidden="true" />
    <div className="shell header-inner">
      <a className="brand" href="#top" onClick={close}><span className="monogram" aria-hidden="true">KE</span><span className="brand-name">Kam Ephrem</span></a>
      <button className="theme-toggle" type="button" onClick={toggleTheme} title={theme ? `Switch to ${theme === 'light' ? 'dark' : 'light'} mode` : 'Switch colour theme'}><Icon name="sun" className="icon-sun" /><Icon name="moon" className="icon-moon" /><span className="sr-only">{theme ? `Switch to ${theme === 'light' ? 'dark' : 'light'} mode` : 'Switch colour theme'}</span></button>
      <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(o => !o)}><Icon name={open ? 'close' : 'menu'} /><span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span></button>
      <nav aria-label="Main navigation" id="site-nav">
        {nav.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'location' : undefined} onClick={close}>{label}</a>)}
        <a className="btn btn-primary nav-cta" href={LINKEDIN} target="_blank" rel="noopener noreferrer" onClick={close}><Icon name="linkedin" />Message me on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
      </nav>
      <a className="btn btn-small header-cta" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Let&apos;s talk<span className="sr-only"> (opens LinkedIn in a new tab)</span></a>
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
            <div className="hero-top rise">
              <p className="status"><span className="dot" aria-hidden="true" />CTO at Ella Tech · DevOps at L-ift BV</p>
              <p className="location"><Icon name="pin" />Based in Addis Ababa</p>
            </div>
            <h1 className="rise" style={{ '--d': '80ms' }}>Technology leadership that turns <em>infrastructure, teams and cost</em> into delivery.</h1>
            <p className="lede rise" style={{ '--d': '160ms' }}>I&apos;m Kam Ephrem, a CTO and technology leader. I connect people, cloud platforms and practical decisions so the work actually ships, and costs less to run.</p>
            <div className="hero-actions rise" style={{ '--d': '240ms' }}>
              <a className="btn btn-primary" href="#work">View selected work <Icon name="arrow" /></a>
              <a className="btn btn-ghost" href="#contact">Get in touch</a>
              <ul className="socials" aria-label="Profiles">
                <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer me" title="LinkedIn"><Icon name="linkedin" /><span className="sr-only">LinkedIn (opens in a new tab)</span></a></li>
                <li><a href={GITHUB} target="_blank" rel="noopener noreferrer me" title="GitHub"><Icon name="github" /><span className="sr-only">GitHub (opens in a new tab)</span></a></li>
                <li><a href={TELEGRAM} target="_blank" rel="noopener noreferrer me" title="Telegram"><Icon name="telegram" /><span className="sr-only">Telegram (opens in a new tab)</span></a></li>
                <li><a href={`mailto:${EMAIL}`} title={`Email ${EMAIL}`}><Icon name="mail" /><span className="sr-only">Email {EMAIL}</span></a></li>
              </ul>
            </div>
            <div className="hero-stats rise" style={{ '--d': '400ms' }}>
              <p className="hero-stats-label" id="stats-label">Results at L-ift BV</p>
              <dl className="stats" aria-labelledby="stats-label">
                {stats.map(s => <div key={s.label}><dt>{s.label}</dt><dd><CountUp value={s.value} suffix={s.suffix} /></dd></div>)}
              </dl>
            </div>
          </div>
          <figure className="portrait rise" style={{ '--d': '200ms' }}>
            <div className="portrait-frame">
              <picture>
                <source type="image/avif" srcSet="/kam-ephrem-600.avif 600w, /kam-ephrem-800.avif 800w, /kam-ephrem-1000.avif 1000w" sizes="(max-width: 900px) min(88vw, 400px), 440px" />
                <img src="/kam-ephrem-1000.jpg" srcSet="/kam-ephrem-600.jpg 600w, /kam-ephrem-800.jpg 800w, /kam-ephrem-1000.jpg 1000w" sizes="(max-width: 900px) min(88vw, 400px), 440px" width="1000" height="1500" alt="Portrait of Kam Ephrem, smiling with arms crossed in a navy blazer" fetchPriority="high" decoding="async" />
              </picture>
            </div>
            <a className="chip chip-a" href={AWS_CERT} target="_blank" rel="noopener noreferrer"><strong>AWS <Icon name="arrow" /></strong>Solutions Architect – Associate<span className="sr-only"> certificate (opens in a new tab)</span></a>
            <a className="chip chip-b" href={CFI_CERT} target="_blank" rel="noopener noreferrer"><strong>FMVA <Icon name="arrow" /></strong>Corporate Finance Institute<span className="sr-only"> certificate (opens in a new tab)</span></a>
          </figure>
        </div>
      </section>

      <div className="marquee" role="group" aria-label="Skills">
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
              <ul className="metric-bars" aria-label="Results at L-ift BV">
                <li><span>Cloud cost</span><b style={{ '--w': '30%' }} /><strong>−30%+</strong></li>
                <li><span>Deploy time</span><b style={{ '--w': '35%' }} /><strong>−35%</strong></li>
                <li><span>Release freq.</span><b style={{ '--w': '20%' }} /><strong>+20%</strong></li>
              </ul>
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
                <p className="issuer">Amazon Web Services · Issued February 2024 · Active until February 2027</p>
                <p>Designing resilient, cost-optimised architectures on AWS, applied directly to infrastructure and cost work.</p>
                <a className="link-arrow" href={AWS_CERT} target="_blank" rel="noopener noreferrer">Verify on Credly <Icon name="arrow" /><span className="sr-only"> (opens in a new tab)</span></a>
              </div>
            </article>
            <article className="cred" id="cred-fmva" data-reveal style={{ '--d': '100ms' }} onMouseMove={spotlight}>
              <div className="cred-badge fmva" aria-hidden="true">FMVA</div>
              <div>
                <p className="tag">Finance &amp; analysis</p>
                <h3>Financial Modeling &amp; Valuation Analyst</h3>
                <p className="issuer">Corporate Finance Institute · Awarded July 2022</p>
                <ul className="stack"><li>Budgeting &amp; forecasting</li><li>3-statement modelling</li><li>Excel dashboards</li><li>PowerPoint reporting</li></ul>
                <a className="link-arrow" href={CFI_CERT} target="_blank" rel="noopener noreferrer">Verify on CFI <Icon name="arrow" /><span className="sr-only"> (opens in a new tab)</span></a>
              </div>
            </article>
            <article className="cred" id="cred-aws-ccp" data-reveal onMouseMove={spotlight}>
              <div className="cred-badge aws" aria-hidden="true">AWS</div>
              <div>
                <p className="tag">Cloud foundations</p>
                <h3>AWS Certified Cloud Practitioner</h3>
                <p className="issuer">Amazon Web Services · Issued October 2023 · Renewed October 2026 · Active until October 2029</p>
                <p>Foundational AWS knowledge: the core services and how they fit together when setting up AWS-based projects.</p>
                <a className="link-arrow" href={AWS_CCP_CERT} target="_blank" rel="noopener noreferrer">Verify on Credly <Icon name="arrow" /><span className="sr-only"> (opens in a new tab)</span></a>
              </div>
            </article>
            <article className="cred" id="cred-gcp" data-reveal style={{ '--d': '100ms' }} onMouseMove={spotlight}>
              <div className="cred-badge gcp" aria-hidden="true">GCP</div>
              <div>
                <p className="tag">Google Cloud skill badge</p>
                <h3>Implement Load Balancing on Compute Engine</h3>
                <p className="issuer">Google Cloud · Issued October 2025</p>
                <ul className="stack"><li>Compute Engine</li><li>Load balancing</li><li>GKE</li><li>Networking</li></ul>
                <a className="link-arrow" href={GCP_BADGE} target="_blank" rel="noopener noreferrer">Verify on Credly <Icon name="arrow" /><span className="sr-only"> (opens in a new tab)</span></a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="shell contact-inner" data-reveal>
          <p className="kicker"><span>05</span>Let&apos;s connect</p>
          <h2>Have a challenge in mind?<br /><em>Let&apos;s talk about it.</em></h2>
          <p>Open to conversations about technology leadership, cloud and DevOps, and operational challenges.</p>
          <div className="contact-actions">
            <a className="btn btn-primary btn-lg" href={LINKEDIN} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />Message me on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
            <a className="btn btn-ghost btn-lg" href={`mailto:${EMAIL}`}><Icon name="mail" />Email me</a>
            <a className="btn btn-ghost btn-lg" href={TELEGRAM} target="_blank" rel="noopener noreferrer"><Icon name="telegram" />Telegram<span className="sr-only"> (opens in a new tab)</span></a>
            <a className="btn btn-ghost btn-lg" href={GITHUB} target="_blank" rel="noopener noreferrer"><Icon name="github" />GitHub<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
          <p className="contact-email">Or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
      </section>
    </main>
    <footer className="footer">
      <div className="shell footer-inner">
        <p>© {__BUILD_YEAR__} Kam Ephrem · Technology &amp; Operations</p>
        <ul>
          <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer me">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
          <li><a href={GITHUB} target="_blank" rel="noopener noreferrer me">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
          <li><a href={TELEGRAM} target="_blank" rel="noopener noreferrer me">Telegram<span className="sr-only"> (opens in a new tab)</span></a></li>
          <li><a href={`mailto:${EMAIL}`}>Email</a></li>
          <li><a href="#top">Back to top <span aria-hidden="true">↑</span></a></li>
        </ul>
      </div>
    </footer>
  </>;
}
