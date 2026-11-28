import { CAPABILITY_ROUTES, EVIDENCE, FIT_SIGNALS, RISK_SIGNALS } from '../data/humanApi.js';
import { PROJECTS } from '../data/projects.js';
import ar from './ar.js';

export function localizeProjects(lang) {
  if (lang !== 'ar') return PROJECTS;
  return PROJECTS.map((project) => {
    const [title, summary, note] = ar.projects[project.id];
    return {
      ...project,
      title,
      summary,
      note,
      stack: project.stack.map((item) => ar.stack[item] ?? item),
      languages: project.languages.split(' / ').map((code) => ar.languages[code]).join('، '),
      domainLabel: project.domainLabel && ar.domainLabels[project.domainLabel],
    };
  });
}

export function localizeRoutes(lang) {
  if (lang !== 'ar') return CAPABILITY_ROUTES;
  return CAPABILITY_ROUTES.map((item) => {
    const [combination, input, output, boundary] = ar.routes[item.route];
    return { ...item, combination, input, output, boundary };
  });
}

export function localizeEvidence(lang) {
  if (lang !== 'ar') return EVIDENCE;
  return EVIDENCE.map((item) => {
    const [type, status, title, description, alt] = ar.evidence[item.id];
    return { ...item, type, status, title, description, alt };
  });
}

export const localizeSignals = (lang) => (lang === 'ar'
  ? { fit: ar.fitSignals, risk: ar.riskSignals }
  : { fit: FIT_SIGNALS, risk: RISK_SIGNALS });
