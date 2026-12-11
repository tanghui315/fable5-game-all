import { useId, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  buildPrefilledSubmitUrl,
  buildReceiptCardSvg,
  buildReceiptMarkdown,
  exportReceiptCardPng,
  svgToDataUri,
  type ReceiptCardInput,
} from '../lib/receipt-card';

export interface ReceiptMakerStrings {
  heading: string;
  lede: string;
  previewAlt: string;
  titleLabel: string;
  titleHint: string;
  titleError: string;
  modelLabel: string;
  modelHint: string;
  modelError: string;
  authorLabel: string;
  authorHint: string;
  toolLabel: string;
  toolHint: string;
  turnsLabel: string;
  turnsHint: string;
  turnsError: string;
  durationLabel: string;
  durationHint: string;
  durationError: string;
  costLabel: string;
  costHint: string;
  costError: string;
  evidenceLegend: string;
  evidenceL1: string;
  evidenceL2: string;
  evidenceL3: string;
  downloadPng: string;
  downloaded: string;
  copyMd: string;
  copied: string;
  submitGame: string;
  errorPrefix: string;
}

export interface ReceiptMakerProps {
  lang: 'en' | 'zh';
  strings: ReceiptMakerStrings;
}

type FieldName = 'title' | 'model' | 'turns' | 'duration' | 'cost';

interface MakerValues {
  title: string;
  model: string;
  author: string;
  tool: string;
  turns: string;
  duration: string;
  cost: string;
  evidence: 'L1' | 'L2' | 'L3';
}

function validateField(name: FieldName, value: string): boolean {
  const trimmed = value.trim();
  if (name === 'title' || name === 'model') return trimmed.length > 0;
  if (trimmed === '') return true;
  if (name === 'turns') return /^\d+$/.test(trimmed);
  return /^\d+(?:\.\d+)?$/.test(trimmed);
}

async function copyClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below.
    }
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '-9999px';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } finally {
    area.remove();
  }
  return ok;
}

export default function ReceiptMaker({ lang, strings }: ReceiptMakerProps) {
  const baseId = useId();
  const titleRef = useRef<HTMLInputElement>(null);
  const modelRef = useRef<HTMLInputElement>(null);
  const turnsRef = useRef<HTMLInputElement>(null);
  const durationRef = useRef<HTMLInputElement>(null);
  const costRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState<MakerValues>(() =>
    lang === 'zh'
      ? {
          title: 'Voidlight Depths',
          model: 'fable-5.2',
          author: 'your-handle',
          tool: 'Claude Code',
          turns: '18',
          duration: '42',
          cost: '14.80',
          evidence: 'L3',
        }
      : {
          title: 'Voidlight Depths',
          model: 'fable-5.2',
          author: 'your-handle',
          tool: 'Claude Code',
          turns: '18',
          duration: '42',
          cost: '14.80',
          evidence: 'L3',
        },
  );
  const [invalid, setInvalid] = useState<Record<FieldName, boolean>>({
    title: false,
    model: false,
    turns: false,
    duration: false,
    cost: false,
  });
  const [status, setStatus] = useState('');
  const [mdCopied, setMdCopied] = useState(false);

  const cardInput: ReceiptCardInput = useMemo(() => {
    const parseNum = (raw: string): number | undefined => {
      const t = raw.trim();
      if (!t || !/^\d+(?:\.\d+)?$/.test(t)) return undefined;
      return Number(t);
    };
    const parseIntVal = (raw: string): number | undefined => {
      const t = raw.trim();
      if (!t || !/^\d+$/.test(t)) return undefined;
      return Number.parseInt(t, 10);
    };
    return {
      title: values.title,
      author: values.author,
      model: values.model,
      tool: values.tool.trim() || undefined,
      turns: parseIntVal(values.turns),
      durationMin: parseNum(values.duration),
      costUsd: parseNum(values.cost),
      evidence: values.evidence,
      lang,
    };
  }, [values, lang]);

  const svgString = useMemo(() => buildReceiptCardSvg(cardInput), [cardInput]);
  const previewSrc = useMemo(() => svgToDataUri(svgString), [svgString]);
  const submitUrl = useMemo(() => buildPrefilledSubmitUrl(cardInput), [cardInput]);

  const updateValue = <K extends keyof MakerValues>(field: K, val: MakerValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (
      field === 'title' ||
      field === 'model' ||
      field === 'turns' ||
      field === 'duration' ||
      field === 'cost'
    ) {
      const checkField: FieldName = field;
      if (invalid[checkField] && validateField(checkField, String(val))) {
        setInvalid((prev) => ({ ...prev, [checkField]: false }));
      }
    }
  };

  const handleBlur = (field: FieldName) => {
    const ok = validateField(field, values[field]);
    setInvalid((prev) => ({ ...prev, [field]: !ok }));
  };

  const validateAll = (): boolean => {
    const checks: [FieldName, HTMLInputElement | null][] = [
      ['title', titleRef.current],
      ['model', modelRef.current],
      ['turns', turnsRef.current],
      ['duration', durationRef.current],
      ['cost', costRef.current],
    ];
    const nextInvalid: Record<FieldName, boolean> = {
      title: false,
      model: false,
      turns: false,
      duration: false,
      cost: false,
    };
    let firstBad: HTMLInputElement | null = null;
    for (const [field, el] of checks) {
      const ok = validateField(field, values[field]);
      nextInvalid[field] = !ok;
      if (!ok && !firstBad) firstBad = el;
    }
    setInvalid(nextInvalid);
    if (firstBad) {
      firstBad.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;
    const ok = await exportReceiptCardPng(svgString, values.title);
    if (ok) {
      setStatus(strings.downloaded);
    }
  };

  const handleCopyMd = async () => {
    if (!validateAll()) return;
    const ok = await copyClipboard(buildReceiptMarkdown(cardInput));
    if (!ok) return;
    setMdCopied(true);
    setStatus(strings.copied);
    window.setTimeout(() => setMdCopied(false), 1800);
  };

  const ids = {
    title: `${baseId}-title`,
    titleHint: `${baseId}-title-hint`,
    titleErr: `${baseId}-title-err`,
    model: `${baseId}-model`,
    modelHint: `${baseId}-model-hint`,
    modelErr: `${baseId}-model-err`,
    modelList: `${baseId}-models`,
    author: `${baseId}-author`,
    authorHint: `${baseId}-author-hint`,
    tool: `${baseId}-tool`,
    toolHint: `${baseId}-tool-hint`,
    turns: `${baseId}-turns`,
    turnsHint: `${baseId}-turns-hint`,
    turnsErr: `${baseId}-turns-err`,
    duration: `${baseId}-duration`,
    durationHint: `${baseId}-duration-hint`,
    durationErr: `${baseId}-duration-err`,
    cost: `${baseId}-cost`,
    costHint: `${baseId}-cost-hint`,
    costErr: `${baseId}-cost-err`,
  };

  return (
    <section className="receipt-maker-section" id="maker" aria-labelledby="receipt-maker-title">
      <div className="receipt-maker-head">
        <h2 className="section-title" id="receipt-maker-title">
          {strings.heading}
        </h2>
        <p className="lede">{strings.lede}</p>
      </div>

      <div className="receipt-maker-grid">
        <form
          className="receipt-form"
          aria-labelledby="receipt-maker-title"
          noValidate
          onSubmit={handleSubmit}
        >
          <div className="field">
            <label htmlFor={ids.title}>
              {strings.titleLabel} <span aria-hidden="true">*</span>
            </label>
            <span id={ids.titleHint} className="field-hint">
              {strings.titleHint}
            </span>
            <input
              ref={titleRef}
              id={ids.title}
              name="title"
              type="text"
              required
              maxLength={80}
              value={values.title}
              aria-invalid={invalid.title ? 'true' : 'false'}
              aria-describedby={invalid.title ? `${ids.titleHint} ${ids.titleErr}` : ids.titleHint}
              className={invalid.title ? 'is-invalid' : undefined}
              onChange={(e) => updateValue('title', e.currentTarget.value)}
              onBlur={() => handleBlur('title')}
            />
            {invalid.title && (
              <div id={ids.titleErr} className="field-error">
                <span role="img" aria-label={strings.errorPrefix}>
                  !
                </span>{' '}
                {strings.titleError}
              </div>
            )}
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor={ids.model}>
                {strings.modelLabel} <span aria-hidden="true">*</span>
              </label>
              <span id={ids.modelHint} className="field-hint">
                {strings.modelHint}
              </span>
              <input
                ref={modelRef}
                id={ids.model}
                name="model"
                type="text"
                list={ids.modelList}
                required
                autoCapitalize="none"
                spellCheck={false}
                value={values.model}
                aria-invalid={invalid.model ? 'true' : 'false'}
                aria-describedby={
                  invalid.model ? `${ids.modelHint} ${ids.modelErr}` : ids.modelHint
                }
                className={invalid.model ? 'is-invalid' : undefined}
                onChange={(e) => updateValue('model', e.currentTarget.value)}
                onBlur={() => handleBlur('model')}
              />
              <datalist id={ids.modelList}>
                <option value="fable-5.2" />
                <option value="opus-5.5" />
                <option value="gpt-6.2" />
                <option value="gemini-3.1-pro" />
                <option value="deepseek-v3" />
              </datalist>
              {invalid.model && (
                <div id={ids.modelErr} className="field-error">
                  <span role="img" aria-label={strings.errorPrefix}>
                    !
                  </span>{' '}
                  {strings.modelError}
                </div>
              )}
            </div>

            <div className="field">
              <label htmlFor={ids.author}>{strings.authorLabel}</label>
              <span id={ids.authorHint} className="field-hint">
                {strings.authorHint}
              </span>
              <input
                id={ids.author}
                name="author"
                type="text"
                autoCapitalize="none"
                spellCheck={false}
                value={values.author}
                aria-describedby={ids.authorHint}
                onChange={(e) => updateValue('author', e.currentTarget.value)}
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor={ids.tool}>{strings.toolLabel}</label>
              <span id={ids.toolHint} className="field-hint">
                {strings.toolHint}
              </span>
              <input
                id={ids.tool}
                name="tool"
                type="text"
                value={values.tool}
                aria-describedby={ids.toolHint}
                onChange={(e) => updateValue('tool', e.currentTarget.value)}
              />
            </div>

            <div className="field">
              <label htmlFor={ids.turns}>{strings.turnsLabel}</label>
              <span id={ids.turnsHint} className="field-hint">
                {strings.turnsHint}
              </span>
              <input
                ref={turnsRef}
                id={ids.turns}
                name="turns"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={values.turns}
                aria-invalid={invalid.turns ? 'true' : 'false'}
                aria-describedby={
                  invalid.turns ? `${ids.turnsHint} ${ids.turnsErr}` : ids.turnsHint
                }
                className={invalid.turns ? 'is-invalid' : undefined}
                onChange={(e) => updateValue('turns', e.currentTarget.value)}
                onBlur={() => handleBlur('turns')}
              />
              {invalid.turns && (
                <div id={ids.turnsErr} className="field-error">
                  <span role="img" aria-label={strings.errorPrefix}>
                    !
                  </span>{' '}
                  {strings.turnsError}
                </div>
              )}
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor={ids.duration}>{strings.durationLabel}</label>
              <span id={ids.durationHint} className="field-hint">
                {strings.durationHint}
              </span>
              <input
                ref={durationRef}
                id={ids.duration}
                name="duration"
                type="text"
                inputMode="decimal"
                value={values.duration}
                aria-invalid={invalid.duration ? 'true' : 'false'}
                aria-describedby={
                  invalid.duration ? `${ids.durationHint} ${ids.durationErr}` : ids.durationHint
                }
                className={invalid.duration ? 'is-invalid' : undefined}
                onChange={(e) => updateValue('duration', e.currentTarget.value)}
                onBlur={() => handleBlur('duration')}
              />
              {invalid.duration && (
                <div id={ids.durationErr} className="field-error">
                  <span role="img" aria-label={strings.errorPrefix}>
                    !
                  </span>{' '}
                  {strings.durationError}
                </div>
              )}
            </div>

            <div className="field">
              <label htmlFor={ids.cost}>{strings.costLabel}</label>
              <span id={ids.costHint} className="field-hint">
                {strings.costHint}
              </span>
              <input
                ref={costRef}
                id={ids.cost}
                name="cost"
                type="text"
                inputMode="decimal"
                value={values.cost}
                aria-invalid={invalid.cost ? 'true' : 'false'}
                aria-describedby={invalid.cost ? `${ids.costHint} ${ids.costErr}` : ids.costHint}
                className={invalid.cost ? 'is-invalid' : undefined}
                onChange={(e) => updateValue('cost', e.currentTarget.value)}
                onBlur={() => handleBlur('cost')}
              />
              {invalid.cost && (
                <div id={ids.costErr} className="field-error">
                  <span role="img" aria-label={strings.errorPrefix}>
                    !
                  </span>{' '}
                  {strings.costError}
                </div>
              )}
            </div>
          </div>

          <fieldset className="field-fieldset">
            <legend>{strings.evidenceLegend}</legend>
            <div className="radio-group">
              {(['L1', 'L2', 'L3'] as const).map((level) => {
                const radioId = `${baseId}-ev-${level}`;
                const radioLabel =
                  level === 'L1'
                    ? strings.evidenceL1
                    : level === 'L2'
                      ? strings.evidenceL2
                      : strings.evidenceL3;
                return (
                  <label key={level} className="radio-choice" htmlFor={radioId}>
                    <input
                      id={radioId}
                      type="radio"
                      name="evidence"
                      value={level}
                      checked={values.evidence === level}
                      onChange={() => updateValue('evidence', level)}
                    />
                    <span>{radioLabel}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="maker-actions">
            <button type="submit" className="btn btn-primary">
              {strings.downloadPng}
            </button>
            <button
              type="button"
              className={`btn btn-ghost${mdCopied ? ' is-copied' : ''}`}
              onClick={handleCopyMd}
            >
              {mdCopied ? strings.copied : strings.copyMd}
            </button>
            <a className="btn btn-ghost" href={submitUrl} target="_blank" rel="noopener noreferrer">
              {strings.submitGame}
            </a>
          </div>
          <span className="visually-hidden" aria-live="polite">
            {status}
          </span>
        </form>

        <div className="receipt-maker-preview">
          <div className="receipt-preview-frame">
            <img
              src={previewSrc}
              alt={strings.previewAlt.replace('{title}', values.title || 'Stub')}
              width="1200"
              height="675"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
