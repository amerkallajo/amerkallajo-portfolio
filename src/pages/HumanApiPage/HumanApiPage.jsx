import { Link } from 'react-router-dom';
import { REPOSITORY_URL } from '../../data/humanApi.js';
import { localizeEvidence, localizeRoutes, localizeSignals } from '../../i18n/localize.js';
import { useLang } from '../../i18n/useLang.js';
import './HumanApiPage.css';

function TwoLines({ lines }) {
  return <>{lines[0]}<br />{lines[1]}</>;
}

export function CapabilitySection() {
  const { t, lang } = useLang();
  const text = t.capabilities;
  return (
    <section className="section-shell routes-section" aria-labelledby="technical-capabilities-title">
      <div className="section-index" aria-hidden="true">{text.index}</div>
      <div className="section-heading">
        <p className="eyebrow">{text.eyebrow}</p>
        <h2 id="technical-capabilities-title">{text.title}</h2>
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

export function EvidenceSection() {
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

export function RecommendationSection() {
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
