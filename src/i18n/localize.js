import { CAPABILITY_ROUTES, EVIDENCE, FIT_SIGNALS, RISK_SIGNALS } from '../data/humanApi.js';
import { PROJECTS } from '../data/projects.js';
import { previewLinks } from '../data/showcase.js';
import ar from './ar.js';
import de from './de.js';
const dictionaries = { ar, de };

export function localizeProjects(lang) {
  return PROJECTS.map((project) => {
    const links = previewLinks(project, lang);
    if (lang === 'en') return { ...project, ...links };
    const [title, summary, note] = dictionaries[lang].projects[project.id];
    return {
      ...project,
      ...links,
      title,
      summary,
      note,
      stack: project.stack.map((item) => dictionaries[lang].stack[item] ?? item),
      languages: project.languages.split(' / ').map((code) => dictionaries[lang].languages[code]).join(lang === 'ar' ? '، ' : ', '),
      domainLabel: project.domainLabel && dictionaries[lang].domainLabels[project.domainLabel],
    };
  });
}

export function localizeRoutes(lang) {
  if (lang === 'en') return CAPABILITY_ROUTES;
  return CAPABILITY_ROUTES.map((item) => {
    const [combination, input, output, boundary] = dictionaries[lang].routes[item.route];
    return { ...item, combination, input, output, boundary };
  });
}

export function localizeEvidence(lang) {
  if (lang === 'en') return EVIDENCE;
  return EVIDENCE.map((item) => {
    const [type, status, title, description, alt] = dictionaries[lang].evidence[item.id];
    const translated = { ...item, type, status, title, description, alt };
    if (item.id === 'E-UAE-TAX') {
      translated.href = item.href.replace('/portfolio/en/', lang === 'ar' ? '/' : '/portfolio/de/');
      translated.image = item.image.replace('.webp', '-' + lang + '.webp');
    }
    return translated;
  });
}

export const localizeSignals = (lang) => (lang !== 'en'
  ? { fit: dictionaries[lang].fitSignals, risk: dictionaries[lang].riskSignals }
  : { fit: FIT_SIGNALS, risk: RISK_SIGNALS });
