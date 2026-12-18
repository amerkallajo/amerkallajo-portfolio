import WorkflowShelf from './WorkflowShelf.jsx';
import HotelJourney from './HotelJourney.jsx';
import VanteraFinish from './VanteraFinish.jsx';
import KernStride from './KernStride.jsx';
import OvelaModel from './OvelaModel.jsx';
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { PROFILE, REPOSITORY_URL } from '../../data/humanApi.js';
import { localizeProjects } from '../../i18n/localize.js';
import { useLang } from '../../i18n/useLang.js';
import { CapabilitySection, EvidenceSection, RecommendationSection } from '../HumanApiPage/HumanApiPage.jsx';
import FitEvaluator from '../HumanApiPage/FitEvaluator.jsx';
import WorkSection from '../HumanApiPage/WorkSection.jsx';
import { casePath, cases } from './cases.js';
import { editorial } from './editorial.js';
import { copyText } from '../../utils/copyText.js';
import CreativeRain, { RainFrame, RainButton } from './CreativeRain.jsx';
import LightTrails from './LightTrails.jsx';
import { useScrollMotion } from './useScrollMotion.js';
import './Portfolio.css';
import './Motion.css';
import './CreativeRain.css';
import { CasePreview, DemoShelf, SampleNav, SimilarInquiry } from './Showroom.jsx';

const resources = ['/human-api.json', '/evidence.json', '/ai-profile.json', '/llms.txt', '/.well-known/human-api.json', '/openapi.json'];
const photos = ['bink-1', 'perfume-1', 'orka-1'];

export function Arrow({ direction = 'out' }) {
  const shape = direction === 'out' ? 'M4 13 13 4M5 4h8v8' : 'M3 9h12m-5-5 5 5-5 5';
  return <svg className={`folio-arrow folio-arrow--${direction}`} width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d={shape} stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function StudioMark() {
  return (
    <svg width="64" height="36" viewBox="0 0 64 36" fill="currentColor" aria-hidden="true">
      <path d="M0 33 14 3h8l13 30h-9l-2.7-6.7H12L9 33H0Zm14.5-13H21l-3.1-8.3L14.5 20ZM29 3h8v12L47 3h10L44.3 17.2 56 33H46L39 23l-2 2.2V33h-1L29 17Z" />
      <circle cx="60" cy="29.5" r="3.7" fill="var(--acid)" />
    </svg>
  );
}

function useEditorial() {
  const language = useLang();
  return { ...language, copy: editorial[language.lang] };
}

export function Header() {
  const { t, home, copy, lang, languageHref } = useEditorial();
  const { hash, pathname } = useLocation();
  const [expanded, setExpanded] = useState(false);
  const menuButton = useRef(null);
  const header = useRef(null);
  useScrollMotion(header);
  const isHome = /^\/(?:portfolio\/)?(?:en|de)?\/?$/.test(pathname);
  const section = (id) => isHome ? `#${id}` : `${home}#${id}`;
  const navigation = [
    ['work', copy.links[1]],
    ['capabilities', copy.links[2]],
    ['profile', copy.links[3]],
  ];
  const closeMenu = () => setExpanded(false);

  useEffect(() => {
    const element = header.current;
    const update = () => element.toggleAttribute('data-scrolled', window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  function handleKey(event) {
    if (event.key === 'Escape' && expanded) {
      closeMenu();
      menuButton.current.focus();
    }
  }

  return (
    <header className="folio-header" ref={header} onKeyDown={handleKey} onBlur={(event) => {
      if (!header.current.contains(event.relatedTarget)) closeMenu();
    }}>
      <div className="folio-frame folio-header__inner">
        <a className="folio-brand" href={section('top')} onClick={closeMenu}><StudioMark /><span className="visually-hidden">{copy.brand}</span></a>
        <button ref={menuButton} className="folio-menu" type="button" aria-controls="folio-navigation" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? copy.close : copy.menu}<span className="folio-menu-icon" aria-hidden="true" />
        </button>
        <nav className="folio-nav" id="folio-navigation" aria-label={t.header.nav} data-open={expanded}>
          <a href={section('selected-work')} onClick={closeMenu}>{copy.links[0]}</a>
          <SampleNav section={section} closeMenu={closeMenu} />
          {navigation.map(([id, label]) => <a href={section(id)} key={id} onClick={closeMenu}>{label}</a>)}
          <a className="folio-mobile-contact" href="#contact" onClick={closeMenu}>{copy.sayHello}</a>
        </nav>
        <div className="folio-header__actions">
          <div className="folio-languages" role="group" aria-label={lang === 'ar' ? 'اللغة' : lang === 'de' ? 'Sprache' : 'Language'} dir="ltr">
            {Object.entries({ ar: 'العربية', en: 'English', de: 'Deutsch' }).map(([code, label]) =>
              <a className="folio-language" key={code} href={`${languageHref(code)}${hash}`} lang={code} hrefLang={code} title={label} aria-label={label} aria-current={code === lang ? 'page' : undefined}>{code.toUpperCase()}</a>)}
          </div>
          <RainButton />
          <a className="folio-header__contact" href="#contact">{copy.sayHello}<Arrow /></a>
        </div>
      </div>
    </header>
  );
}

export function Hero({ artwork, workHref = '#selected-work' }) {
  const { copy, lang } = useEditorial();
  const email = `mailto:${PROFILE.email}?subject=${encodeURIComponent(copy.projectSubject)}`;

  return (
    <section className="folio-hero folio-frame" id="top" aria-labelledby="hero-title">
      <div className="folio-hero__copy">
        <p className="folio-hero__role">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="currentColor" aria-hidden="true">
            <path d="M13 0C15.2 10.4 15.6 10.8 26 13 15.6 15.2 15.2 15.6 13 26 10.8 15.6 10.4 15.2 0 13 10.4 10.8 10.8 10.4 13 0Z" />
          </svg>{copy.role}
        </p>
        <h1 id="hero-title" className="folio-display folio-hero__title">
          <span>{copy.name[0]}</span>{' '}<span>{copy.name[1]}<i aria-hidden="true" /></span>
        </h1>
        <div className="folio-hero__foot">
          <p>{copy.intro}</p>
          <div className="folio-hero__actions">
            <a href={workHref} className="folio-button folio-inline folio-button--dark">
              {copy.view}
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M10 2v15m-6-6 6 6 6-6"/></svg>
            </a>
            <a href={email} className="folio-button folio-button--outline">{copy.projectInquiry}<Arrow /></a>
          </div>
        </div>
      </div>
      {artwork ?? <CreativeRain />}
      {!artwork && <a className="folio-scroll" href={workHref}>
        <span aria-hidden="true" />
        {{ ar: 'مرّر للاستكشاف', en: 'Scroll to explore', de: 'Weiter scrollen' }[lang]}
      </a>}
      {!artwork && <div className="folio-social">
        <a href="https://github.com/amerkallajo" aria-label="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.52-1.34-1.29-1.7-1.29-1.7-1.06-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.04 1.77 2.72 1.26 3.38.96.1-.75.4-1.26.74-1.56-2.58-.29-5.29-1.29-5.29-5.73 0-1.27.45-2.3 1.19-3.12-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.82 0c2.22-1.5 3.2-1.19 3.2-1.19.63 1.6.23 2.78.11 3.07.74.82 1.19 1.85 1.19 3.12 0 4.45-2.71 5.43-5.3 5.72.42.36.79 1.07.79 2.15v3.21c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg>
        </a>
        <a href="https://de.linkedin.com/in/amer-kallajo-2a040419a" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm3.2 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm-1.7 1.4h3.4V20H4.5ZM10 20V9.4h3.3v1.45c.45-.8 1.5-1.7 3.18-1.7 3.42 0 4.02 2.18 4.02 5.05V20h-3.4v-5.16c0-1.23-.04-2.81-1.75-2.81-1.75 0-1.99 1.34-1.99 2.73V20Z"/></svg>
        </a>
        <a href={email} aria-label={copy.contactAction}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="1.7" y="4.3" width="20.6" height="15.4" rx="3"/><path d="m2 6 10 7L22 6"/></svg>
        </a>
      </div>}
    </section>
  );
}

function StudioRibbon() {
  const { lang, copy } = useEditorial();
  const words = copy.capabilities.map(([title]) => title);
  return (
    <div className="folio-ribbon" aria-hidden="true">
      <div className="folio-ribbon__track" lang={lang}>
        {[0, 1].map(n => (
          <div className="folio-ribbon__group" key={n}>
            {words.map(word => <span key={word}>{word}<i>✳</i></span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectVisual({ item, copy }) {
  const title = copy.screenshot(item.title);
  return (
    <div data-reveal="device" data-scroll className={`folio-plate folio-plate--${item.theme}`}>
      <div className="folio-plate__canvas" aria-hidden="true" />
      <div className="folio-plate__browser">
        <div className="folio-plate__toolbar" aria-hidden="true"><i /><i /><i /><span>{item.hostname}</span></div>
        <img src={item.image} alt={title} width="1200" height="750" loading="lazy" decoding="async" />
      </div>
      <img className="folio-plate__phone" src={item.image.replace('.webp', '-mobile.webp')} alt="" width="360" height="650" loading="lazy" decoding="async" />
    </div>
  );
}

function useCaseStudies() {
  const { lang, home } = useEditorial();
  const projects = localizeProjects(lang);
  return cases.map(({ id, theme, sample, [lang]: text }) => {
    const project = projects.find(entry => entry.id === id);
    return {
      ...project, ...text, theme, href: casePath(home, id),
      sample: sample && !project.preview ? sample + '?lang=' + lang : null,
      hostname: new URL(project.url, 'https://amerkallajo.github.io').hostname.replace(/^www\./, ''),
    };
  });
}

function SelectedWork() {
  const { copy } = useEditorial();
  const [garden, ...projects] = useCaseStudies();
  return (
    <section className="folio-selected" data-rain="work" id="selected-work" aria-labelledby="selected-title">
      <div className="folio-frame">
        <div data-reveal="heading" className="folio-selected__head">
          <div>
            <h2 className="folio-display" id="selected-title">{copy.selectedTitle[0]} <em>{copy.selectedTitle[1]}</em></h2>
            <p>{copy.selectedIntro}</p>
          </div>
          <a href="#work" className="folio-inline">{copy.all}<Arrow direction="inline" /></a>
        </div>
        <div className="folio-showcases folio-proof">
          <article className="folio-showcase folio-showcase--lead" id={garden.id}>
            <div className="folio-showcase__link">
              <a href={garden.url} aria-label={garden.action}>
                <ProjectVisual item={garden} copy={copy} />
              </a>
              <div data-reveal="caption" className="folio-showcase__caption">
                <p className="folio-label">{garden.field}</p>
                <h3 id="selected-victory-garden">{garden.title}</h3>
                <p>{garden.lead}</p>
                <div className="garden-actions">
                  <a className="folio-button" href={garden.url}>{garden.action}<Arrow /></a>
                  <Link className="folio-inline" to={garden.href}>{copy.caseStudy}<Arrow direction="inline" /></Link>
                </div>
              </div>
            </div>
          </article>
          {projects.map(item => (
            <article key={item.id} className={item.id === 'vantera' ? 'folio-showcase folio-showcase--vantera' : 'folio-showcase'}>
              <Link to={item.href} className="folio-showcase__link" aria-labelledby={`selected-${item.id}`}>
                <ProjectVisual item={item} copy={copy} />
                <div data-reveal="caption" className="folio-showcase__caption">
                  <p className="folio-label">{item.field}</p>
                  <h3 id={`selected-${item.id}`}>{item.title}</h3>
                  <p>{item.lead}</p>
                  <span className="folio-showcase__action">{copy.caseStudy}<Arrow /></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Photography() {
  const { copy, photos: gallery, lang } = useEditorial();
  return (
    <section className="folio-photography" data-rain="design" aria-labelledby="photography-title">
      <div className="folio-frame folio-photography__inner">
        <div data-reveal="caption" className="folio-photography__copy">
          <p className="folio-label">{copy.photosLabel}</p>
          <h2 id="photography-title" className="folio-display">{copy.photosTitle}</h2>
          <p>{copy.photosIntro}</p>
          <Link className="folio-button folio-button--outline" to={gallery}>{copy.photosLink}<Arrow direction="inline" /></Link>
          <a id="fc-adler" className="folio-inline campaign-link" href={'/fc-adler/?lang=' + lang}>
            <img src="/fc-adler/nine.webp" width="50" height="50" loading="lazy" alt="" />
            {{ de: 'FC Adler · Freies Konzept', en: 'FC Adler · Independent concept', ar: 'نادي آدلر · مشروع مستقل' }[lang]} <Arrow />
          </a>
          <a id="kraftwerk" className="folio-inline campaign-link" href={'/kraftwerk/?lang=' + lang}>
            <img src="/kraftwerk/wheel.webp" width="50" height="50" loading="lazy" alt="" />
            {{ de: 'Kraftwerk Automotive · Freies Konzept', en: 'Kraftwerk Automotive · Independent concept', ar: 'كرافت فيرك للسيارات · مشروع مستقل' }[lang]} <Arrow />
          </a>
          <a id="brutal-burger" className="folio-inline campaign-link" href={'/brutal-burger/?lang=' + lang}>
            <img src="/brutal-burger/main.webp" width="50" height="50" loading="lazy" alt="" />
            {{ de: 'Brutal Burger · Freies Konzept', en: 'Brutal Burger · Independent concept', ar: 'بروتال برغر · مشروع مستقل' }[lang]} <Arrow />
          </a>
          <a className="folio-inline campaign-link rillo-link" href={'https://amerkallajo.github.io/work/rillo/?lang=' + lang}>
            <img src="/images/work/rillo-pack.webp" width="50" height="50" loading="lazy" alt="" />
            {copy.brandLink} <Arrow />
          </a>
        </div>
        <Link to={gallery} data-scroll className="folio-photography__plates" aria-label={copy.photosLink} tabIndex={-1} aria-hidden="true">
          {photos.map((id) => <img key={id} src={`/images/portfolio/${id}.webp`} alt="" loading="lazy" decoding="async" width="420" height="580" />)}
        </Link>
      </div>
    </section>
  );
}

const serviceSymbols = [
  'M4 13 24 3l20 10-20 10L4 13Zm0 10 20 10 20-10M4 33l20 10 20-10',
  'M24 6Q26 23 43 25 26 27 24 44 22 27 5 25 22 23 24 6ZM39 3v10M34 8h10',
  'M44 24a20 20 0 1 1-40 0 20 20 0 1 1 40 0ZM24 15h18M32 20l-9-16M32 29l9-15M24 33H6M16 28l9 16M16 19 7 34',
  'm15 13-12 11 12 11m18-22 12 11-12 11M29 5 19 43',
];

function lightCard(event) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
  card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
}

function Services() {
  const { copy, photos: gallery, home } = useEditorial();
  return (
    <section className="folio-services folio-frame" data-rain="services" id="capabilities" aria-labelledby="capabilities-title">
      <div data-reveal="heading" className="folio-section-head">
        <h2 id="capabilities-title" className="folio-display">{copy.capabilitiesTitle[0]}<br /> <em>{copy.capabilitiesTitle[1]}</em></h2>
        <p>{copy.capabilitiesIntro}</p>
      </div>
      <div className="folio-services__list">
        {copy.capabilities.map(([title, description, label], index) => {
          const href = [casePath(home, 'afandi-group'), '#automation', gallery, casePath(home, 'taxi-fuel')][index];
          return (
            <article key={title} onPointerMove={lightCard} data-reveal="service" className="folio-service">
              <div className="folio-service__mark">
                <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                  <path pathLength="1" d={serviceSymbols[index]} />
                </svg>
                <span dir="ltr">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <div><p>{description}</p><Link className="folio-inline" to={href}>{label}<Arrow direction="inline" /></Link></div>
            </article>
          );
        })}
      </div>
      <Link className="folio-inline folio-services__technical" to="#technical-capabilities">{copy.details}<Arrow direction="inline" /></Link>
    </section>
  );
}

function About() {
  const { copy, lang } = useEditorial();
  return (
    <section className="folio-about" data-rain="about" id="profile" aria-labelledby="profile-title">
      <div className="folio-frame folio-about__inner">
        <div data-scroll data-reveal="portrait" className="folio-portrait">
          <img src="/images/studio/portrait.webp" alt={copy.aboutPhoto} width="640" height="640" loading="lazy" decoding="async" />
        </div>
        <div data-reveal="caption">
          <p className="folio-label">{copy.aboutLabel}</p>
          <h2 id="profile-title" className="folio-display">{copy.aboutTitle}</h2>
          <p className="folio-about__lead">{copy.aboutIntro}</p>
          <p>{copy.aboutBody}</p>
          <div className="folio-about__links">
            <a className="folio-inline" href={lang === 'ar' ? '/ar/' : lang === 'de' ? '/de/' : '/profile.html'}>{copy.aboutProfile}<Arrow /></a>
            {lang !== 'de' && <a className="folio-inline" href="/de/" lang="de" hrefLang="de">{copy.german}<Arrow /></a>}
            <a className="folio-inline" href="#human-api">{copy.humanTitle}<Arrow direction="inline" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function HumanApi() {
  const { copy, t } = useEditorial();
  const [copyStatus, setCopyStatus] = useState('');
  async function copyApi() {
    const url = new URL('/human-api.json', document.baseURI).href;
    try {
      await copyText(url);
      setCopyStatus(t.header.copied);
    } catch {
      setCopyStatus(`${t.header.copyManually} ${url}`);
    }
  }
  return (
    <section className="folio-api" data-rain="api" id="human-api" aria-labelledby="human-api-title">
      <div className="folio-frame">
        <div data-reveal="heading" className="folio-api__intro">
          <div>
            <h2 className="folio-display" id="human-api-title" dir="ltr">{copy.humanTitle}<i aria-hidden="true">.</i></h2>
          </div>
          <div>
            <p>{copy.humanIntro}</p>
            <div className="folio-api__actions">
              <Link className="folio-button folio-button--outline" to="#evaluate">{copy.humanAction}<Arrow direction="inline" /></Link>
              <Link className="folio-inline" to="#proof">{copy.humanProof}<Arrow direction="inline" /></Link>
            </div>
          </div>
        </div>
        <details className="folio-api__tools">
          <summary>{copy.humanTools}</summary>
          <div className="folio-technical human-api-page">
            <FitEvaluator />
            <EvidenceSection />
            <details id="technical-capabilities">
              <summary>{copy.humanRoutes}</summary>
              <CapabilitySection />
            </details>
            <details id="recommendation">
              <summary>{copy.humanRecommendation}</summary>
              <RecommendationSection />
            </details>
            <div className="folio-api__docs">
              <a href={`${REPOSITORY_URL}/blob/master/HUMAN_API_SPEC.md`}>Human API v0.1 <Arrow /></a>
              <a href={`${REPOSITORY_URL}/fork`}>{'GitHub · Fork'} <Arrow /></a>
            </div>
          </div>
          <ul className="folio-endpoints" aria-label={copy.humanFiles}>
            {resources.map((path) => <li key={path}><a href={path} dir="ltr"><code>{path}</code><Arrow /></a></li>)}
          </ul>
          <button type="button" className="folio-api__copy folio-inline" onClick={copyApi}>{t.header.copy}</button>
          <p className="folio-api__status" role="status">{copyStatus}</p>
        </details>
      </div>
    </section>
  );
}

export function Contact() {
  const { copy, lang, home } = useEditorial();
  return (
    <footer className="folio-footer" data-rain="contact" id="contact" data-scroll>
      <LightTrails />
      <div className="folio-frame">
        <p className="folio-label">{copy.contactLabel}</p>
        <div data-reveal="heading" className="folio-footer__main">
          <h2 className="folio-display">{copy.contactTitle[0]}<br /><em>{copy.contactTitle[1]}</em></h2>
          <div>
            <p>{copy.contactBody}</p>
            <a className="folio-button folio-button--dark" href={`mailto:${PROFILE.email}`}>{copy.contactAction}<Arrow /></a>
            <a className="folio-footer__email" href={`mailto:${PROFILE.email}`} dir="ltr">{PROFILE.email}</a>
          </div>
        </div>
        <div className="folio-footer__bottom">
          <a className="folio-brand" href={`${home}#top`}><StudioMark />{copy.brand}</a>
          <div className="folio-footer__links">
            <a href={PROFILE.whatsapp}>WhatsApp <bdi dir="ltr">+49 172 3773552</bdi></a>
            <a href="https://github.com/amerkallajo">GitHub</a>
            <a href="https://de.linkedin.com/in/amer-kallajo-2a040419a">LinkedIn</a>
            <a href={REPOSITORY_URL} lang={lang}>{copy.source}</a>
          </div>
          <a className="folio-inline" href="#top">{copy.top}<span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}

export function Portfolio() {
  return (
    <RainFrame home>
      <Header />
      <main>
        <Hero />
        <StudioRibbon />
        <SelectedWork />
        <DemoShelf />
        <WorkflowShelf />
        <Photography />
        <WorkSection />
        <Services />
        <About />
        <HumanApi />
      </main>
      <Contact />
    </RainFrame>
  );
}

function CaseArticle({ item, next }) {
  const { copy, lang, home } = useEditorial();
  useEffect(() => {
    document.title = `${item.title} | ${copy.brand}`;
  }, [item.title, copy.brand]);

  return (
    <RainFrame>
      <Header />
      <main className="folio-case" data-rain="work" id="top">
        <div className="folio-frame">
          <Link className="folio-inline folio-case__back" to={`${home}#selected-work`}>{copy.explore}<Arrow direction="inline" /></Link>
          <CasePreview key={item.id} item={item} copy={copy} />
          <dl data-reveal="caption" className="folio-case__facts">
            {[item.year, item.languages, item.stack.join(' / ')].map((value, index) => <div key={value}><dt className="folio-label">{copy.projectFacts[index]}</dt><dd><bdi>{value}</bdi></dd></div>)}
          </dl>
          {item.id === 'vantera' && <VanteraFinish url={item.url} lang={lang} />}
          {item.id === 'kern' && <KernStride url={item.url} lang={lang} />}
          {item.id === 'ovela' && <OvelaModel key={lang} url={item.url} lang={lang} />}
          {item.id === 'cima-lera' && <HotelJourney item={item} lang={lang} />}
          <div className="folio-case__story">
            {[[copy.challenge, item.brief], [copy.approach, item.approach], [item.outcomeLabel ?? copy.outcome, item.outcome]].map(([heading, paragraph], index) => (
              <section key={heading} data-reveal="caption"><h2>{heading}</h2><p>{paragraph}</p>
                {index === 2 && item.sample && <a className="folio-inline" href={item.sample}>{lang === 'ar' ? 'جرّب نموذج التقييم' : lang === 'de' ? 'Beispielbewertung testen' : 'Try the sample assessment'}<Arrow /></a>}
              </section>
            ))}
          </div>
          <SimilarInquiry title={item.title} />
          <Link data-reveal="heading" className="folio-case__next" to={next.href}>
            <span className="folio-label">{copy.next}</span>
            <strong>{next.title}</strong><Arrow />
          </Link>
        </div>
      </main>
      <Contact />
    </RainFrame>
  );
}

export function CaseStudy() {
  const { id } = useParams();
  const { home } = useEditorial();
  const studies = useCaseStudies();
  const index = studies.findIndex((entry) => entry.id === id);
  if (index < 0) return <Navigate to={`${home}#selected-work`} replace />;
  return <CaseArticle item={studies[index]} next={studies[(index + 1) % studies.length]} />;
}
