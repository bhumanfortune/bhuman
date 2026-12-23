import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, ChartNoAxesCombined, ChevronDown, Cog, Gauge, Lightbulb, Menu, Moon, Network, Sun, Users, X } from 'lucide-react';
import { contactEmail, industries, isPage, pages, services, solutions } from './content';
import { core, coreIds, faq, offers, principles, proofItems, setu, workSteps, articles, type CoreId } from './positioning';
import { ChecklistSignup, ContactLink, CoreCards, LegalCopy, ServiceDetail, Steps, TextList, Topics, serviceHighlights } from './SiteSections';
import { Readiness } from './Readiness';
import { ServiceVisual } from './ServiceVisual';
import { languages, loadCatalogue, translator, type AssessmentLanguage, type Catalogue, type Translate } from './readinessLanguage';

const navigation = [['Services','/services'],['Offers','/offers'],['How We Work','/how-we-work'],['Insights','/insights'],['About','/about']];
const servicePath = '/services/';
const additionalServices = services
  .filter(service => service.id === 'digital-launch' || service.id === 'creative-studio')
  .map(service => ({...service, label: service.name.replace(/^Bhuman /, '')}));
const serviceMenu = [
  ...coreIds.map(id => ({id, label: core[id].name, href: servicePath + id})),
  ...additionalServices.map(({id, label}) => ({id, label, href: servicePath + '#' + id})),
];
const heroBenefits = [
  [Lightbulb, 'Solve', 'Challenges'],
  [Cog, 'Provide', 'Purposeful Services'],
  [Gauge, 'Enhance', 'Productivity'],
  [Users, 'Empower', 'Your Business'],
  [ChartNoAxesCombined, 'Deliver', 'Happiness to Customers'],
] as const;

function Brand({t}: {t: Translate}) {
  return <a className="brand" href="/" aria-label={'Bhuman Fortune — ' + t('Home')}>
    <img src="/bft-logo-no-outline.png" alt="" width="48" height="48"/>
    <span className="brand-name">
      <span lang="en">Bhuman <b>Fortune</b></span>
      <span className="brand-marathi" lang="mr">भूमन् <b>फॉर्च्यून</b></span>
    </span>
  </a>;
}

function ServiceNavigation({path, t}: {path: string; t: Translate}) {
  const [menu, setMenu] = useState<'closed' | 'hover' | 'open'>('closed');
  const expanded = menu !== 'closed';
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!expanded) return;
    function closeOutside(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setMenu('closed');
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [expanded]);

  return <div className="services-navigation" ref={container}
    onPointerEnter={event => { if (!expanded && event.pointerType === 'mouse' && window.matchMedia('(min-width: 1121px)').matches) setMenu('hover'); }}
    onPointerLeave={event => { if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) setMenu('closed'); }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMenu('closed'); }}
    onKeyDown={event => {
      if (event.key === 'Escape' && expanded) {
        event.preventDefault();
        event.stopPropagation();
        trigger.current?.focus();
        setMenu('closed');
      }
    }}>
    <div className="services-controls">
      <a className="services-link" href="/services" aria-current={path === '/services' ? 'page' : undefined}>{t('Services')}</a>
      <button className="services-trigger" ref={trigger}
        type="button" aria-label={t('Service pages')} aria-expanded={expanded} aria-controls="services-dropdown"
        onClick={() => setMenu(value => value === 'open' ? 'closed' : 'open')}><ChevronDown size={16} aria-hidden="true"/></button>
    </div>
    <ul className="services-dropdown" id="services-dropdown" hidden={!expanded}
      onClick={event => { if (event.target instanceof Element && event.target.closest('a')) setMenu('closed'); }}>
      {serviceMenu.map(({id, label, href}) => {
        const {icon: Icon, outcome} = serviceHighlights[id];
        return <li key={id}><a className="service-menu-link" href={href} aria-current={path === href ? 'page' : undefined}>
          <span className="service-menu-icon"><Icon size={19} aria-hidden="true"/></span>
          <span className="service-menu-copy"><strong>{t(label)}</strong><span>{t(outcome)}</span></span>
          <ArrowRight size={16} className="service-menu-arrow" aria-hidden="true"/>
        </a></li>;
      })}
      <li className="services-overview"><a href="/services" aria-current={path === '/services' ? 'page' : undefined}>{t('View all services')}<ArrowRight size={16} aria-hidden="true"/></a></li>
    </ul>
  </div>;
}

function Header({path, t}: {path: string; t: Translate}) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem('bhuman-theme') === 'dark') {
        document.documentElement.dataset.theme = 'dark';
        setDark(true);
      }
    } catch {
      // The theme switch also works without browser storage.
    }
  }, []);

  function toggleTheme() {
    const nextTheme = dark ? 'light' : 'dark';
    setDark(!dark);
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem('bhuman-theme', nextTheme);
    } catch {
      // The current page still uses the selected theme.
    }
  }

  return <header className="site-header"><div className="shell header-inner">
    <Brand t={t}/>
    <button className="menu" type="button" aria-label={t(open ? 'Close navigation' : 'Open navigation')} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav id="main-nav" aria-label={t('Main navigation')} className={open ? 'nav open' : 'nav'}
      onClick={event => { if (event.target instanceof Element && event.target.closest('a')) setOpen(false); }}>
      {navigation.map(([label,href]) => href === '/services'
        ? <ServiceNavigation key={href} path={path} t={t}/>
        : <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{t(label)}</a>)}
    </nav>
      <button type="button" className="theme-switch" aria-label={t('Dark mode')} aria-pressed={dark} onClick={toggleTheme}>
        {dark ? <Sun size={18} aria-hidden="true"/> : <Moon size={18} aria-hidden="true"/>}
        <span aria-hidden="true">{t(dark ? 'Light mode' : 'Dark mode')}</span>
      </button>
  </div></header>;
}

function AlsoAvailable() {
  return <section className="also-services" aria-labelledby="also-available">
    <h2 id="also-available">Websites, branding, and creative support</h2>
    <div className="cards">{additionalServices.map(service => {
      const {outcome, examples} = serviceHighlights[service.id];
      return <article className="card core-card service-card-with-visual" id={service.id} key={service.id} tabIndex={-1}>
        <div>
          <h3>{service.label}</h3>
          <p className="service-outcome">{outcome}.</p>
          <details className="service-examples"><summary>What we offer</summary><TextList items={examples}/></details>
          <ContactLink className="text-link" label={'Discuss ' + service.label} serviceId={service.id}/>
        </div>
        <ServiceVisual id={service.id}/>
      </article>;
    })}</div>
  </section>;
}

function Initiative() {
  return <section className="initiative"><div className="shell initiative-grid"><div>
    <p className="eyebrow"><span/>In development</p>
    <p>{setu}</p>
    <a className="button primary" href="/contact/?interest=setu#contact-form">Join the pilot</a>
  </div><div className="initiative-art" aria-hidden="true"><Network size={105} strokeWidth={0.7}/></div></div></section>;
}

function ContactBanner({home = false, serviceId}: {home?: boolean; serviceId?: CoreId}) {
  return <section className="contact-banner"><div className="shell banner-inner">
    <div><h2>{home ? 'Not sure where to start?' : 'Let’s talk about your next project.'}</h2>
    {home && <p>Tell us about one task. We’ll help you decide whether automation or AI is worth it.</p>}</div>
    <ContactLink label={serviceId ? 'Discuss ' + core[serviceId].name : undefined} serviceId={serviceId}/>
  </div></section>;
}

function Home() {
  return <>
    <section className="hero"><div className="shell hero-inner">
      <div>
        <h1 className="positioning-headline">Your Problems. Our Solutions.<br/><span>A Happier You.</span></h1>
        <p className="hero-copy">We help teams automate routine work, use AI and keep projects on track.</p>
        <ul className="hero-benefits" aria-label="SPEED">{heroBenefits.map(([Icon, title, description]) =>
          <li key={title}>
            <Icon size={30} aria-hidden="true"/>
            <span><strong>{title}</strong>{' '}<span>{description}</span></span>
          </li>
        )}</ul>
        <div className="actions">
          <ContactLink label="Let’s Build a Brighter Tomorrow"/>
          <a className="button secondary" href="/offers">See our offers</a>
          <a className="button assessment-button" href="/assessment">Assessment</a>
        </div>
      </div>
      <a className="hero-visual" href="/assessment">
        <strong>Business Readiness Assessment <ArrowRight size={20} aria-hidden="true"/></strong>
        <span><small>Sample question</small>How do you track customer enquiries?</span>
        <span><small>Your readiness scorecard</small>Improvement priorities and a 90-day roadmap</span>
      </a>
    </div></section>
    <div className="shell home-summary">
      <section className="homepage-problem">
        <h2>Why automation and AI projects stall</h2>
        <p>Requests get lost in email, pilots go unused and tools lack clear owners.
          <strong> We fix the process first, define responsibilities and use AI where it adds value.</strong></p>
      </section>
      <section className="home-values"><h2>Why Bhuman Fortune</h2><Steps items={principles}/></section>
    </div>
    {proofItems.length > 0 && <section className="shell section"><h2>Case studies and credentials</h2><TextList items={proofItems}/></section>}
    <ContactBanner home/>
  </>;
}

function Contact() {
  const interest = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    const requestedInterest = new URLSearchParams(location.search).get('interest');
    const selectedService = services.find(service => service.id === requestedInterest);
    if (interest.current) {
      if (requestedInterest === 'setu') interest.current.value = 'Other';
      else if (selectedService) interest.current.value = selectedService.name;
    }
    if (location.hash === '#contact-form') document.getElementById('contact-form')?.scrollIntoView();
  }, []);
  const [state, setState] = useState({busy:false, message:'', error:false});
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (state.busy) return;
    setState({busy:true,message:'',error:false});
    try {
      const fields = new FormData(form);
      if (fields.get('interest') === 'Other' && new URLSearchParams(location.search).get('interest') === 'setu') {
        fields.set('interest', 'Bhuman Setu');
      }
      const response = await fetch('/api/contact', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(fields))});
      const result = await response.json().catch(() => null);
      if (!result || typeof result.message !== 'string') throw new Error('Email delivery is temporarily unavailable. Please email ' + contactEmail + ' or try again later.');
      if (!response.ok) throw new Error(result.message || 'Could not send your inquiry.');
      form.reset();
      setState({busy:false,message:'Thank you for your inquiry. We reply within one working day.',error:false});
    } catch (error) {
      const fallback = 'The form is temporarily unavailable. Your message is still in the form.';
      setState({busy:false,message:error instanceof Error && error.name === 'Error' ? error.message : fallback,error:true});
    }
  }
  return <form id="contact-form" className="contact-form card" action="/api/contact" method="post" onSubmit={submit}>
    <div className="form-grid"><label>Name <input name="name" required maxLength={120} autoComplete="name"/></label><label>Work email <input name="email" type="email" required maxLength={254} autoComplete="email"/></label></div>
    <div className="form-grid"><label>Organization <span>(optional)</span><input name="organization" maxLength={150} autoComplete="organization"/></label>
    <label>Area of interest
      <select ref={interest} name="interest" required defaultValue="">
        <option value="" disabled>Select an area</option>
        {coreIds.map(id => <option key={id} value={'Bhuman ' + core[id].name}>{core[id].name}</option>)}
        {additionalServices.map(service => <option key={service.id} value={service.name}>{service.label}</option>)}
        <option>Other</option>
      </select>
    </label></div>
    <label>How can we help?<textarea rows={3} name="message" minLength={10} maxLength={3000} required/></label>
    <div hidden><label>Website<input name="website" autoComplete="off" tabIndex={-1}/></label></div>
    <p className="form-note">Share only the information needed for your inquiry. See our <a href="/privacy">privacy notice</a>.</p>
    <button className="button primary" disabled={state.busy}>{state.busy ? 'Sending…' : 'Send inquiry'}</button>
    <p className={'form-status' + (state.error ? ' error' : '')} role="status">{state.message}</p>
  </form>;
}

function ContactDetails() {
  return <>
    <div className="contact-layout"><div className="article">
      <p>We reply within one working day.</p>
      <p><a className="text-link" href={'mailto:' + contactEmail}>{contactEmail}</a></p>
    </div><Contact/></div>
    <details className="faq"><summary>Frequently asked questions</summary>
      {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    </details>
  </>;
}

function Inner({path}: {path:string}) {
  if (!isPage(path)) return <section className="shell section"><h1>Page not found</h1><a className="text-link" href="/">Back to home</a></section>;
  const [title, description] = pages[path];
  const coreServiceId = coreIds.find(id => path === servicePath + id);
  if (path === '/about') return <section className="page-hero"><div className="shell"><h1>About</h1></div></section>;
  return <>
    <section className="page-hero"><div className="shell"><h1>{title}{path !== '/contact' && <span>.</span>}</h1><p>{description}</p></div></section>
    {path === '/initiatives' ? <Initiative/> : <section className="shell section">
      {path === '/services' && <>
        <div className="article services-intro">
          <h2>What would you like to improve?</h2>
          <p>Tell us where work gets stuck. We can help you automate routine tasks, put AI to work, or give a complex project a clear delivery plan.</p>
        </div>
        <CoreCards/><AlsoAvailable/>
        <div className="card services-next-step">
          <div><h2>Not sure where to start?</h2><p>Tell us about a workflow or project you want to improve, or take the free assessment to identify your priorities.</p></div>
          <div className="actions"><ContactLink label="Discuss your project"/><a className="button secondary" href="/assessment">Take the Assessment</a></div>
        </div>
      </>}
      {coreServiceId && <ServiceDetail id={coreServiceId}/>}
      {path === '/offers' && <Topics label="Choose an offer" items={offers.map(([title,note,items]) => ({
        title, note, body:<><h3>Deliverables</h3><TextList items={items}/></>
      }))}/>}
      {path === '/how-we-work' && <><section className="content-section cares-section" aria-labelledby="cares-heading"><h2 id="cares-heading">The CARES approach</h2><Topics horizontal label="CARES" items={workSteps.map(([title,text]) => ({title,body:<p>{text}</p>}))}/></section><div className="article commitments"><h2>Our commitments</h2>
        <TextList items={['We agree on the scope and price with you before work starts.', 'We report progress in plain language.', 'We tell you which changes are worth pursuing and why.', 'Your data stays yours.']}/>
      </div></>}
      {path === '/solutions' && <div className="cards">{solutions.map(([name, body, href]) => <article className="card" key={name}><h3>{name}</h3><p>{body}</p><a className="text-link" href={href}>Explore service</a></article>)}</div>}
      {path === '/industries' && <Steps items={industries}/>}
      {path === '/insights' && <div className="insights-layout"><div><ChecklistSignup/><p className="readiness-insights"><a className="text-link" href="/assessment">Take the Business &amp; Digital Readiness Assessment</a></p></div><section className="insights-list"><h2>Articles coming soon</h2><TextList items={articles}/></section></div>}
      {path === '/contact' && <ContactDetails/>}
      {(path === '/privacy' || path === '/terms') && <LegalCopy privacy={path === '/privacy'}/>}
    </section>}
    {!['/contact','/privacy','/terms','/services'].includes(path) && <ContactBanner serviceId={coreServiceId}/>}
  </>;
}

export function App({path}: {path:string}) {
  const assessment = path === '/assessment';
  const [requested, setRequested] = useState<AssessmentLanguage>('en');
  const [locale, setLocale] = useState<{language: AssessmentLanguage; catalogue: Catalogue}>({language: 'en', catalogue: {}});
  const [languageError, setLanguageError] = useState(false);
  const t = assessment ? translator(locale.language, locale.catalogue) : translator();

  useEffect(() => {
    if (!assessment) return;
    try {
      const saved = localStorage.getItem('assessment-language');
      if (saved === 'hi' || saved === 'mr') setRequested(saved);
    } catch {
      // The switcher still works when browser storage is unavailable.
    }
  }, [assessment]);

  useEffect(() => {
    if (!assessment || requested === locale.language) return;
    let active = true;
    loadCatalogue(requested).then(catalogue => {
      if (!active) return;
      setLocale({language: requested, catalogue});
      try {
        localStorage.setItem('assessment-language', requested);
      } catch {
        // The selected language remains available for this visit.
      }
    }).catch(() => {
      if (!active) return;
      setLanguageError(true);
      setRequested(locale.language);
    });
    return () => { active = false; };
  }, [assessment, requested, locale.language]);

  useEffect(() => {
    if (!assessment) return;
    const [title] = pages['/assessment'];
    document.documentElement.lang = locale.language;
    document.title = translator(locale.language, locale.catalogue)(title) + ' | Bhuman Fortune';
  }, [assessment, locale]);

  useEffect(() => {
    if (path !== '/services') return;
    const anchor = location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [path]);
  return <>
    <a className="skip-link" href="#main">{t('Skip to content')}</a><Header path={path} t={t}/>
    <main id="main" className={path === '/' ? 'home' : 'inner'} data-page={path}>{assessment ? <>
      <section className="page-hero"><div className="shell">
        <div className="assessment-languages" role="group" aria-label={t('Assessment language')} aria-busy={requested !== locale.language}>
          {(Object.keys(languages) as AssessmentLanguage[]).map(language =>
            <button key={language} type="button" lang={language} aria-pressed={language === locale.language}
              onClick={() => { setLanguageError(false); setRequested(language); }}>{languages[language]}</button>)}
        </div>
        {languageError && <p role="status">{t('That language couldn’t load. Please try again.')}</p>}
        <h1>{t(pages['/assessment'][0])}</h1><p>{t(pages['/assessment'][1])}</p>
      </div></section>
      <section className="shell section"><Readiness t={t}/></section>
    </> : path === '/' ? <Home/> : <Inner path={path}/>}</main>
    <footer className="footer"><div className="shell footer-inner">
      <p lang="en">© {new Date().getUTCFullYear()} BHUMAN FORTUNE</p>
      <nav aria-label={t('Footer navigation')}>{['/about','/assessment','/privacy','/terms'].includes(path) && <a href="/contact/#contact-form">{t('Contact us')}</a>}<a href="/privacy">{t('Privacy Policy')}</a><a href="/terms">{t('Terms')}</a></nav>
    </div></footer>
  </>;
}
