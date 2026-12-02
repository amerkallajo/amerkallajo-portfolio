import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FitEvaluator from './FitEvaluator';
import WorkSection from './WorkSection';
import { PROFILE, REPOSITORY_URL } from '../../data/humanApi.js';
import { PROJECTS } from '../../data/projects.js';
import { localizeEvidence, localizeRoutes, localizeSignals } from '../../i18n/localize.js';
import { useLang } from '../../i18n/useLang.js';
import './HumanApiPage.css';
import './rtl.css';
import './Studio.css';

const API_URL = 'https://raw.githubusercontent.com/amerkallajo/amerkallajo-portfolio/master/public/human-api.json';
const ENDPOINTS = ['/human-api.json', '/evidence.json', '/ai-profile.json', '/llms.txt', '/.well-known/human-api.json', '/openapi.json'];

function TwoLines({ lines }) {
  return <>{lines[0]}<br />{lines[1]}</>;
}

function SiteHeader({ onCopy, copyStatus }) {
  const { t, switchHref, lang } = useLang();
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label={t.header.home}>
        <span>{lang === 'ar' ? 'عامر قلاجو' : 'AMER KALLAJO'}<i aria-hidden="true">.</i></span>
        <small>HUMAN API / 0001</small>
      </a>
      <nav aria-label={t.header.nav}>
        <a href="#work">{t.header.work}</a>
        <a href="#capabilities">{t.header.capabilities}</a>
        <a href="#proof">{t.header.proof}</a>
        <a href="#profile">{t.header.profile}</a>
        <a href="#contact">{t.header.contact}</a>
      </nav>
      <div className="header-actions">
        <a className="header-lang" href={switchHref} lang={t.switchTo.lang} hrefLang={t.switchTo.lang}>{t.switchTo.label}</a>
        <button className="header-copy" type="button" onClick={onCopy}>{t.header.copy}</button>
      </div>
      <span className="visually-hidden" role="status" aria-live="polite">{copyStatus}</span>
    </header>
  );
}

const HERO_PROJECTS = ['afandi-group', 'uae-tax', 'easy-food', 'riwaq-medical'].map((id) =>
  PROJECTS.find((project) => project.id === id)
).filter(Boolean);

function Hero() {
  const { t, lang } = useLang();
  const { hero } = t;
  const ar = lang === 'ar';
  return (
    <section className="hero-v2 studio-hero" id="top" aria-labelledby="hero-title">
      <div className="hero-v2__meta">
        <span className="status-dot">{ar ? 'هندسة · تصميم · إبداع' : 'ENGINEERING · DESIGN · CREATIVE'}</span>
        <span>AR / DE / EN</span>
      </div>
      <div className="hero-v2__copy h-card">
        <p className="hero-kicker p-role"><span className="p-name">{hero.name}</span> / <bdi lang={ar ? 'en' : 'ar'}>{hero.otherName}</bdi></p>
        <h1 id="hero-title">
          <span>{ar ? 'أفكار جريئة.' : 'Bold ideas.'}</span>
          <em>{ar ? 'هندسة دقيقة.' : 'Built to work.'}</em>
        </h1>
        <p className="hero-deck p-note">{ar ? 'أصمّم وأطوّر مواقع ومنتجات رقمية وتجارب بصرية تجمع بين الإبداع والهندسة، من الفكرة الأولى إلى التنفيذ.' : 'I design and build websites, digital products and visual experiences where creative ambition meets real engineering.'}</p>
        <div className="hero-actions">
          <a className="button button--signal" href="#work">{hero.seeAll(PROJECTS.length)} <span aria-hidden="true">↗</span></a>
          <a className="button button--ghost" href="#contact">{ar ? 'لنعمل معاً' : 'Let’s work together'} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="studio-showcase">
        {HERO_PROJECTS.map((project, index) => (
          <a className={'studio-shot studio-shot--' + (index + 1)} key={project.id} href={'#project-' + project.id} aria-label={project.title}>
            <img src={project.image} alt="" width="960" height="600" loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : undefined} />
            <span className="studio-shot__label" dir="auto">{project.title}<span aria-hidden="true">↗</span></span>
          </a>
        ))}
      </div>
      <div className="studio-interface">
        <div>
          <p className="eyebrow">HUMAN API / 0001</p>
          <h2>{hero.line1} {hero.line2}</h2>
          <p>{hero.deck}</p>
        </div>
        <div className="studio-interface__links">
          <a className="text-link" href="#evaluate">{hero.ask} <span aria-hidden="true">↗</span></a>
          <a className="text-link" href={hero.profileUrl}>{hero.profile} <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="/human-api.json" dir="ltr">GET /human-api.json ↗</a>
        </div>
      </div>
    </section>
  );
}

function StudioServices() {
  const { lang } = useLang();
  const ar = lang === 'ar';
  const services = ar ? [
    ['01', 'المواقع والتجارب الرقمية', 'تصميم واجهات وتطوير مواقع متعددة اللغات وتجارب تفاعلية.', '#work'],
    ['02', 'المنتجات والبرمجيات', 'منصات وتطبيقات ولوحات تحكم وأدوات رقمية.', '#work'],
    ['03', 'الذكاء الاصطناعي والأتمتة', 'حلول تربط البرمجيات بالعمليات وتختصر العمل المتكرر.', '#capabilities'],
    ['04', 'الهوية والتصميم البصري', 'تصوير المنتجات والتصميم الجرافيكي والتواصل البصري.', '#work'],
  ] : [
    ['01', 'Web & digital experiences', 'Multilingual websites, interactive experiences and thoughtful interfaces.', '#work'],
    ['02', 'Products & software', 'Platforms, applications, dashboards and digital tools.', '#work'],
    ['03', 'AI & automation', 'Software that connects workflows and reduces repetitive work.', '#capabilities'],
    ['04', 'Visual design & identity', 'Product photography, graphic design and visual communication.', '#work'],
  ];
  return (
    <section className="studio-services" aria-labelledby="studio-services-title">
      <div className="studio-services__heading">
        <p className="eyebrow">{ar ? 'مجالات العمل' : 'WHAT I DO / 01—04'}</p>
        <h2 id="studio-services-title">{ar ? 'إبداع يلتقي بالتقنية.' : 'Creative thinking. Technical depth.'}</h2>
      </div>
      <div className="studio-services__list">
        {services.map(([number, title, description, href]) => (
          <a key={number} href={href} className="studio-service">
            <span className="studio-service__number" dir="ltr">{number}</span>
            <div><h3>{title}</h3><p>{description}</p></div>
            <span className="studio-service__arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function CapabilitySection() {
  const { t, lang } = useLang();
  const text = t.capabilities;
  return (
    <section className="section-shell routes-section" id="capabilities" aria-labelledby="capabilities-title">
      <div className="section-index" aria-hidden="true">{text.index}</div>
      <div className="section-heading">
        <p className="eyebrow">{text.eyebrow}</p>
        <h2 id="capabilities-title">{text.title}</h2>
        <p>{text.intro}</p>
      </div>
      <div className="route-list">
        {localizeRoutes(lang).map((item, index) => (
          <article className="route-row" key={item.route}>
            <div className="route-row__number">0{index + 1}</div>
            <div>
              <code dir="ltr">POST {item.route}</code>
              <h3>{item.combination}</h3>
            </div>
            <dl>
              <div><dt>{text.input}</dt><dd>{item.input}</dd></div>
              <div><dt>{text.output}</dt><dd>{item.output}</dd></div>
              <div><dt>{text.evidence}</dt><dd><bdi dir="ltr">{item.evidence.join(' · ')}</bdi></dd></div>
              <div className="boundary"><dt>{text.boundary}</dt><dd>{item.boundary}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

function EvidenceSection() {
  const { t, lang, photos } = useLang();
  const text = t.proof;
  return (
    <section className="section-shell evidence-section" id="proof" aria-labelledby="proof-title">
      <div className="section-index" aria-hidden="true">{text.index}</div>
      <div className="section-heading section-heading--split">
        <div>
          <p className="eyebrow">{text.eyebrow}</p>
          <h2 id="proof-title"><TwoLines lines={text.title} /></h2>
        </div>
        <p>{text.intro}</p>
      </div>
      <div className="evidence-grid">
        {localizeEvidence(lang).map((item) => {
          const external = item.href.startsWith('http');
          const href = external ? item.href : photos;
          return (
            <article className="evidence-card" id={item.id} key={item.id}>
              <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
                <img src={item.image} alt={item.alt} loading="lazy" width="640" height="400" />
              </a>
              <div className="evidence-card__meta"><bdi dir="ltr">{item.id}</bdi><span>{item.type}</span></div>
              <h3><a href={href}>{item.title}</a></h3>
              <p>{item.description}</p>
              <div className="evidence-status"><span aria-hidden="true">●</span>{item.status}</div>
            </article>
          );
        })}
      </div>
      <div className="evidence-links">
        <a href={`${REPOSITORY_URL}/blob/master/PROOF_OF_WORK.md`}>{text.ledger}</a>
        <a href={`${REPOSITORY_URL}/blob/master/VERIFY_ME.md`}>{text.rules}</a>
        <a href="#work">{text.projects}</a>
        <Link to={photos}>{text.photos}</Link>
      </div>
    </section>
  );
}

function ProfileSection() {
  const { profile } = useLang().t;
  return (
    <section className="section-shell profile-section" id="profile" aria-labelledby="profile-title">
      <div className="section-index" aria-hidden="true">{profile.index}</div>
      <div className="section-heading">
        <p className="eyebrow">{profile.eyebrow}</p>
        <h2 id="profile-title">{profile.title}</h2>
        <p>{profile.intro}</p>
      </div>
      <div className="thinking-grid">
        {profile.strengths.map(([title, body]) => (
          <article key={title}><h3>{title}</h3><p>{body}</p></article>
        ))}
      </div>
      <div className="tradeoff-panel">
        <div>
          <p className="eyebrow">{profile.tradeEyebrow}</p>
          <h3>{profile.tradeTitle}</h3>
        </div>
        <div className="tradeoff-list">
          {profile.trades.map(([strength, cost]) => (
            <p key={strength}><span>{strength}</span><span>{profile.arrow}</span><span>{cost}</span></p>
          ))}
        </div>
      </div>
      <div className="resilience-note">
        <span>{profile.contextLabel}</span>
        <p>{profile.context}</p>
      </div>
    </section>
  );
}

function RecommendationSection() {
  const { t, lang } = useLang();
  const { decide } = t;
  const signals = localizeSignals(lang);
  return (
    <section className="section-shell recommendation-section" aria-labelledby="recommend-title">
      <div className="section-index" aria-hidden="true">{decide.index}</div>
      <div className="section-heading">
        <p className="eyebrow">{decide.eyebrow}</p>
        <h2 id="recommend-title"><TwoLines lines={decide.title} /></h2>
      </div>
      <div className="signal-grid">
        <div className="signal-list signal-list--fit">
          <h3>{decide.fit}</h3>
          <ul>{signals.fit.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="signal-list signal-list--risk">
          <h3>{decide.risk}</h3>
          <ul>{signals.risk.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
      <blockquote>{decide.quote}</blockquote>
    </section>
  );
}

function ProtocolSection() {
  const { protocol } = useLang().t;
  return (
    <section className="protocol-section" aria-labelledby="protocol-title">
      <div className="protocol-section__copy">
        <p className="eyebrow">{protocol.eyebrow}</p>
        <h2 id="protocol-title"><TwoLines lines={protocol.title} /></h2>
        <p>{protocol.intro}</p>
        <div className="protocol-actions">
          <a className="button button--paper" href={`${REPOSITORY_URL}/fork`}>{protocol.fork}</a>
          <a className="text-link text-link--paper" href={`${REPOSITORY_URL}/blob/master/HUMAN_API_SPEC.md`}>{protocol.spec}</a>
        </div>
      </div>
      <div className="endpoint-list">
        {ENDPOINTS.map((path, index) => <p key={path}><code dir="ltr">GET {path}</code><span>{protocol.endpoints[index]}</span></p>)}
      </div>
    </section>
  );
}

function ContactFooter() {
  const { t, lang } = useLang();
  const { contact } = t;
  return (
    <footer className="contact-footer" id="contact">
      <div>
        <p className="eyebrow">{contact.eyebrow}</p>
        <h2><TwoLines lines={contact.title} /></h2>
      </div>
      <div className="contact-footer__links">
        <a className="contact-link u-email" href={`mailto:${PROFILE.email}`}><bdi dir="ltr">{PROFILE.email}</bdi><span>{contact.email}</span></a>
        <a className="contact-link" href={PROFILE.whatsapp}><bdi dir="ltr">{'+49 172 3773552'}</bdi><span>{contact.whatsapp}</span></a>
        <a className="contact-link" href={REPOSITORY_URL}><bdi dir="ltr">github.com/amerkallajo</bdi><span>{contact.source}</span></a>
      </div>
      <div className="footer-meta">
        <span>{t.hero.name} / <bdi lang={lang === 'ar' ? 'en' : 'ar'}>{t.hero.otherName}</bdi></span>
        <span>العربية · English · Deutsch</span>
        <span>{contact.privacy}</span>
        <a href="#top">{contact.top}</a>
      </div>
    </footer>
  );
}

function HumanApiPage() {
  const { t } = useLang();
  const [copyStatus, setCopyStatus] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(API_URL);
      setCopyStatus(t.header.copied);
    } catch {
      setCopyStatus(`${t.header.copyManually} ${API_URL}`);
    }
  };

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return undefined;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <main className="human-api-page h-resume">
      <SiteHeader onCopy={handleCopy} copyStatus={copyStatus} />
      <Hero />
      <WorkSection />
      <StudioServices />
      <FitEvaluator />
      <CapabilitySection />
      <EvidenceSection />
      <ProfileSection />
      <RecommendationSection />
      <ProtocolSection />
      <ContactFooter />
    </main>
  );
}

export default HumanApiPage;
