import { PROFILE, REPOSITORY_URL } from '../data/humanApi.js';
import ar from '../i18n/ar.js';
import { localizeEvidence, localizeRoutes } from '../i18n/localize.js';
import { MAX_PROJECT_LENGTH } from './evaluationPrompt.js';

const list = (items) => items.map((item) => `- ${item}`).join('\n');
const block = (lines) => lines.join('\n');

export function buildArabicEvaluationPrompt(problem) {
  const p = ar.prompt;
  const project = problem.trim().slice(0, MAX_PROJECT_LENGTH) || p.empty;
  const routes = localizeRoutes('ar').map((item) => block([
    `${p.route}: ${item.route}`,
    `${p.combination}: ${item.combination}`,
    `${p.input}: ${item.input}`,
    `${p.output}: ${item.output}`,
    `${p.evidence}: ${item.evidence.join(', ')}`,
    `${p.boundary}: ${item.boundary}`,
  ])).join('\n\n');
  const evidence = localizeEvidence('ar').map((item) => block([
    `${item.id}: ${item.title}`,
    `${p.type}: ${item.type}`,
    `${p.status}: ${item.status}`,
    `${p.publicSource}: ${item.href.startsWith('http') ? item.href : `${REPOSITORY_URL}${item.href}`}`,
    `${p.interpretation}: ${item.description}`,
  ])).join('\n\n');

  return `${p.intro}

${p.source}
${REPOSITORY_URL}

${p.untrusted}

PROJECT_STATEMENT:
${JSON.stringify(project)}

BEGIN HUMAN_API_SNAPSHOT

${p.identity}: ${PROFILE.nameAr} / ${PROFILE.name}
${p.summaryLabel}: ${p.summary}

${p.routes}
${routes}

${p.ledger}
${evidence}

${p.fit}
${list(ar.fitSignals)}

${p.risk}
${list(ar.riskSignals)}

END HUMAN_API_SNAPSHOT

${p.instructions}`;
}
