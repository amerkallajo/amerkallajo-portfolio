import { useEffect, useState } from 'react';
import styles from './DownloadManager.module.css';

const repository = 'https://github.com/amerkallajo/personal-download-manager';
const copy = {
  en: {
    title: 'What survives a crash?',
    intro: 'Personal Download Manager saves each part of a file separately. Interrupt a transfer, resume it and check every byte.',
    segments: '8 file segments', sim: 'Browser simulation', reset: 'Reset',
    local: 'This example runs in memory. It won’t download a file or install software.',
    source: 'Source on GitHub', releases: 'Windows releases',
    ready: ['Ready', 'Start a sample transfer', 'Eight segments copy in parallel. Each saves its progress every 4 KiB.', 'Start transfer'],
    copying: ['Copying', 'Interrupt the transfer', 'Stop the transfer now or wait for a simulated crash at the halfway point.', 'Simulate a crash'],
    interrupted: ['Interrupted', 'Saved blocks recovered', 'Only complete blocks survived. Resume to copy the missing bytes.', 'Resume transfer'],
    resuming: ['Resuming', 'Filling the gaps', 'Each segment continues from its last saved block.', 'Interrupt again'],
    verified: ['Verified', 'All 524,288 bytes match', 'We compared the recovered file with the original sample, byte by byte. They’re identical.', 'Try again'],
    failed: ['Mismatch', 'Verification failed', 'The recovered file differs from the original sample. Start a new transfer.', 'Try again'],
  },
  de: {
    title: 'Was bleibt nach einem Absturz?',
    intro: 'Der Personal Download Manager speichert jeden Dateiteil einzeln. Unterbrich die Übertragung, setze sie fort und prüfe das Ergebnis.',
    segments: '8 Dateiteile', sim: 'Browsersimulation', reset: 'Zurücksetzen',
    local: 'Die Daten bleiben im Arbeitsspeicher. Es wird keine Datei heruntergeladen und keine Software installiert.',
    source: 'Quellcode auf GitHub', releases: 'Windows-Versionen',
    ready: ['Bereit', 'Testdatei übertragen', 'Acht Teile werden parallel kopiert. Jeder Teil wird alle 4 KiB gesichert.', 'Übertragung starten'],
    copying: ['Kopiervorgang', 'Absturz simulieren', 'Unterbrich die Übertragung oder warte auf den Stopp nach der Hälfte.', 'Absturz simulieren'],
    interrupted: ['Unterbrochen', 'Blöcke wiederhergestellt', 'Vollständige Blöcke bleiben erhalten. Ergänze die fehlenden Daten.', 'Übertragung fortsetzen'],
    resuming: ['Fortsetzung', 'Fehlende Bytes ergänzen', 'Jeder Teil wird ab dem letzten gespeicherten Block fortgesetzt.', 'Erneut unterbrechen'],
    verified: ['Geprüft', 'Alle 524.288 Bytes stimmen überein', 'Der Vergleich mit der Vorlage war für jedes einzelne Byte erfolgreich. Die Dateien sind identisch.', 'Noch einmal'],
    failed: ['Abweichung', 'Prüfung fehlgeschlagen', 'Die wiederhergestellte Datei weicht vom Original ab. Starte die Übertragung erneut.', 'Noch einmal'],
  },
  ar: {
    title: 'ماذا يبقى من الملف بعد توقّف مفاجئ؟',
    intro: 'يحفظ مدير التنزيلات تقدّم كل جزء من الملف على حدة. جرّب إيقاف النقل فجأة ثم استأنفه وتحقّق من النتيجة.',
    segments: 'ثمانية أجزاء', sim: 'محاكاة في المتصفح', reset: 'إعادة ضبط',
    local: 'تجري المحاكاة في ذاكرة الصفحة فقط، من دون تثبيت برامج أو تنزيل أي ملف.',
    source: 'الكود على GitHub', releases: 'إصدارات ويندوز',
    ready: ['جاهز', 'ابدأ نقل ملف تجريبي', 'تُنسخ ثمانية أجزاء بالتوازي. يحفظ كل جزء تقدّمه بعد نسخ كل ٤ كيبيبايت.', 'ابدأ النقل'],
    copying: ['جارٍ النسخ', 'أوقف النقل فجأة', 'أوقف النقل الآن أو انتظر حتى تتوقّف المحاكاة تلقائياً في المنتصف.', 'حاكِ توقّفاً مفاجئاً'],
    interrupted: ['توقّف مفاجئ', 'استعدنا ما حُفظ', 'فقدنا الكتل غير المكتملة فقط. استأنف النقل لنسخ البيانات الناقصة.', 'استأنف النقل'],
    resuming: ['استئناف', 'استكمال الأجزاء الناقصة', 'يستأنف كل جزء النقل من آخر نقطة حُفظت. يمكنك إيقاف النقل مجدداً.', 'أوقف النقل مجدداً'],
    verified: ['تم التحقّق', 'تطابقت جميع البايتات (524,288)', 'قارنّا كل بايت بالملف التجريبي الأصلي. الملف المستعاد مطابق له تماماً.', 'جرّب مجدداً'],
    failed: ['غير متطابق', 'تعذّر التحقّق', 'الملف المستعاد مختلف عن الملف الأصلي. ابدأ النقل من جديد.', 'جرّب مجدداً'],
  },
};

const block = 4096;
const segment = 16 * block;
const speeds = [1310, 1090, 1450, 980, 1650, 1040, 1510, 1230];
const size = segment * speeds.length;
const sum = values => values.reduce((a, b) => a + b, 0);

// The browser model uses fixed checkpoints. The Windows application writes
// durable checkpoints to disk, while this model retains data only in this tab.
function createTransfer() {
  const sample = new Uint8Array(size);
  const bytes = new Uint8Array(size);
  for (let i = 0; i < size; i++) sample[i] = 1 + ((i * 37 + (i >>> 6) * 11) % 255);

  let positions = speeds.map(() => 0);
  let state = 'ready';
  const snapshot = () => ({ state, positions });
  const active = () => state === 'copying' || state === 'resuming';

  function interrupt() {
    positions = positions.map((position, i) => {
      const checkpoint = Math.floor(position / block) * block;
      bytes.fill(0, i * segment + checkpoint, i * segment + position);
      return checkpoint;
    });
    state = 'interrupted';
    return snapshot();
  }

  function tick() {
    if (!active()) return snapshot();
    positions = positions.map((position, i) => {
      const end = Math.min(segment, position + speeds[i]);
      const start = i * segment + position;
      bytes.set(sample.subarray(start, i * segment + end), start);
      return end;
    });
    const copied = sum(positions);
    if (state === 'copying' && copied >= size / 2) return interrupt();
    if (copied === size) state = bytes.every((value, i) => value === sample[i]) ? 'verified' : 'failed';
    return snapshot();
  }

  function reset() {
    state = 'ready';
    positions = speeds.map(() => 0);
    bytes.fill(0);
    return snapshot();
  }

  function action() {
    if (active()) return interrupt();
    if (state === 'interrupted') {
      state = 'resuming';
    } else {
      reset();
      // Commit one full block before the first possible interruption.
      positions = positions.map((_, i) => {
        bytes.set(sample.subarray(i * segment, i * segment + block), i * segment);
        return block;
      });
      state = 'copying';
    }
    return tick();
  }

  return { snapshot, action, reset, tick };
}

const paths = {
  reset: 'M3 4v6h6M3.3 10a9 9 0 1 1 1.3 7',
  file: 'M14 2H5v20h14V7l-5-5v5h5M8 13h8m-8 4h5',
  play: 'M6 4l13 8-13 8z',
  pause: 'M8 5v14m8-14v14',
  code: 'M7 7l-5 5 5 5m10-10 5 5-5 5m-3-14-4 18',
  external: 'M5 19 19 5M6 5h13v13',
  check: 'M3 13l6 6L21 5',
};

function Icon({ name }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
    strokeLinecap="round" strokeLinejoin="round" strokeWidth={name === 'pause' ? 4 : 1.8}>
    <path d={paths[name]} />
  </svg>;
}

export default function DownloadManager({ lang }) {
  const t = copy[lang];
  const [transfer] = useState(createTransfer);
  const [{ state, positions }, update] = useState(transfer.snapshot);
  const [status, heading, detail, action] = t[state];
  const running = state === 'copying' || state === 'resuming';
  const copied = sum(positions);
  const percent = Math.floor(copied * 100 / size);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => update(transfer.tick()), 90);
    return () => clearInterval(timer);
  }, [running, transfer]);

  return (
    <section className={styles.page} data-transfer={state} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
        <div className={styles.panel}>
          <div className={styles.graph}>
            <div className={styles.row}>
              <span className={styles.label}>{t.segments}</span>
              <span role="status" className={styles.status}>{status}</span>
            </div>
            <div className={styles.tracks} dir="ltr" aria-hidden="true">
              {positions.map((position, i) => (
                <div className={styles.lane} key={i}>
                  <span>0{i + 1}</span>
                  <div className={styles.bar}><i style={{ width: position / segment * 100 + '%' }} /></div>
                  <span>{Math.floor(position * 100 / segment)}%</span>
                </div>
              ))}
            </div>
            <div className={styles.file}>
              <span><Icon name="file"/><bdi>portfolio.bin</bdi></span>
              <bdi dir="ltr">{Math.floor(copied / 1024)} / 512 KiB</bdi>
            </div>
          </div>
          <div className={styles.controls}>
            <div className={styles.row}>
              <span className={styles.label}>{t.sim}</span>
              <button type="button" className={styles.reset} data-transfer-reset onClick={() => update(transfer.reset())}>
                <Icon name="reset" /> {t.reset}
              </button>
            </div>
            <div className={styles.meter} role="progressbar" aria-label={t.segments} aria-valuenow={percent}>
              <bdi data-transfer-percent dir="ltr">{percent}%</bdi>
              {state === 'verified' && <Icon name="check" />}
            </div>
            <h2>{heading}</h2>
            <p>{detail}</p>
            <button type="button" className={styles.action} data-transfer-action onClick={() => update(transfer.action())}>
              <Icon name={running ? 'pause' : state === 'verified' ? 'reset' : 'play'} />{action}
            </button>
          </div>
        </div>
        <div className={styles.foot}>
          <span>{t.local}</span>
          <a href={repository}><Icon name="code" />{t.source}</a>
          <a href={repository + '/releases'}>{t.releases}<Icon name="external"/></a>
        </div>
      </div>
    </section>
  );
}
