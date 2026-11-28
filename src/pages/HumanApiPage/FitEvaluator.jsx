import { useState } from 'react';
import { useLang } from '../../i18n/useLang.js';
import { buildEvaluationPrompt, MAX_PROJECT_LENGTH } from '../../utils/evaluationPrompt.js';
import { buildArabicEvaluationPrompt } from '../../utils/evaluationPromptAr.js';

const AI_LABELS = ['ChatGPT', 'Claude', 'Gemini', 'Perplexity'];

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  textarea.remove();
}

function FitEvaluator() {
  const { t: { evaluator: t }, lang } = useLang();
  const build = lang === 'ar' ? buildArabicEvaluationPrompt : buildEvaluationPrompt;
  const [problem, setProblem] = useState('');
  const [prompt, setPrompt] = useState('');
  const [status, setStatus] = useState('');

  const generate = () => {
    setPrompt(build(problem));
    setStatus(t.generated);
  };

  const copy = async () => {
    const nextPrompt = prompt || build(problem);
    setPrompt(nextPrompt);

    try {
      await copyText(nextPrompt);
      setStatus(t.copied);
    } catch {
      setStatus(t.copyFailed);
    }
  };

  return (
    <section className="fit-evaluator section-shell" id="evaluate" aria-labelledby="evaluate-title">
      <div className="section-index" aria-hidden="true">{t.index}</div>
      <div className="section-heading">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 id="evaluate-title">{t.title[0]}<br />{t.title[1]}</h2>
        <p>
          {t.intro}
        </p>
      </div>

      <div className="evaluator-panel">
        <label htmlFor="project-problem">{t.label}</label>
        <p className="evaluator-help" id="project-problem-help">
          {t.help}
        </p>
        <textarea
          id="project-problem"
          value={problem}
          onChange={(event) => setProblem(event.target.value)}
          placeholder={t.placeholder}
          rows="6"
          maxLength={MAX_PROJECT_LENGTH}
          aria-describedby="project-problem-help project-problem-count"
        />
        <div className="evaluator-meta">
          <span>{t.selfContained}</span>
          <span id="project-problem-count">{problem.length.toLocaleString('en')} / {MAX_PROJECT_LENGTH.toLocaleString('en')}</span>
        </div>
        <div className="evaluator-actions">
          <button className="button button--ink" type="button" onClick={generate}>
            {t.build}
          </button>
          <button className="button button--plain" type="button" onClick={copy}>
            {t.copy}
          </button>
        </div>
        <p className="copy-status" role="status" aria-live="polite">{status}</p>

        {prompt && (
          <div className="prompt-output">
            <div className="prompt-output__bar">
              <span>PORTABLE_DECISION_PACKET.txt</span>
              <span>{prompt.length} {t.characters}</span>
            </div>
            <pre>{prompt}</pre>
          </div>
        )}

        <div className="ai-compatibility" role="group" aria-label={t.assistants}>
          <span>{t.pasteInto}</span>
          {AI_LABELS.map((label) => <span key={label}>{label}</span>)}
          <small>{t.disclaimer}</small>
        </div>
      </div>
    </section>
  );
}

export default FitEvaluator;
