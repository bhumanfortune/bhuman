import { useEffect, useRef, useState, type FormEvent } from 'react';
import { discoveryOptions, industryQuestions, readinessAreas } from './readinessData';
import { isRatingQuestionId, ratingOptions } from './readinessOptions';
import { languages, translator, type Translate } from './readinessLanguage';

const maturity = ['Initial', 'Foundational', 'Developing', 'Advanced', 'Optimised'];
const priorities: Record<string, string> = {
  A: 'Write down your top business objectives and define how you’ll measure them.',
  B: 'Set up one shared enquiry tracker with owners and follow-up dates.',
  C: 'Track response times and recurring complaints in one place.',
  D: 'Document one recurring workflow and assign an owner for each handoff.',
  E: 'Create a regular review of outstanding invoices and upcoming payments.',
  F: 'Start with a reliable stock register and define when to reorder.',
  G: 'Make your products, services and enquiry channels easy to find online.',
  H: 'Pilot one repetitive workflow with clear approval steps and measure time saved.',
  I: 'Agree on a few business measures and check the quality of their source data.',
  J: 'Pick a narrow use case, check data quality and permissions, and review outputs before acting.',
  K: 'Review access, turn on multi-factor authentication and test a backup restore.',
  L: 'Identify one skills gap and schedule hands-on training for the team.',
};
const profile = readinessAreas[0].questions;
const future = readinessAreas[12].questions;
const industryOptions = ['Professional services', 'Other'];
const quickQuestions = new Set(['A08', 'B02', 'C02', 'D01', 'E03', 'F01', 'G01', 'H01', 'I04', 'J02', 'K03', 'L03']);
type Question = readonly [string, string];
type RatingQuestion = readonly [keyof typeof ratingOptions, string];
type Answers = Record<string, string>;

function isRatingQuestion(question: Question): question is RatingQuestion {
  return isRatingQuestionId(question[0]);
}

function Rating({question, value, onChange, t}: {question: RatingQuestion; value: string; onChange: (value: string) => void; t: Translate}) {
  return <label className="readiness-rating">{t(question[1])}
    <select name={question[0]} value={value} onChange={event => onChange(event.target.value)}>
      <option value="">{t('Choose a response')}</option>
      {ratingOptions[question[0]].map((label, number) => <option key={label} value={number}>{number} · {t(label)}</option>)}
      <option value="na">{t('Not applicable')}</option>
      <option value="unsure">{t('Not sure')}</option>
    </select>
  </label>;
}

function Choice({question, options, t}: {question: Question; options: readonly string[]; t: Translate}) {
  return <label>{t(question[1])}<select name={question[0]} defaultValue="">
    <option value="">{t('Choose an option')}</option>
    {options.map(option => <option key={option} value={option}>{t(option)}</option>)}
  </select></label>;
}

function MultipleChoice({question, options, t}: {question: Question; options: readonly string[]; t: Translate}) {
  return <fieldset className="readiness-choices"><legend>{t(question[1])}</legend>
    {options.map(option => <label className="consent-choice" key={option}><input type="checkbox" name={question[0]} value={option}/> {t(option)}</label>)}
  </fieldset>;
}

function numericAnswer(value: string | undefined) {
  return value !== undefined && /^[0-5]$/.test(value);
}

export function Readiness({t}: {t: Translate}) {
  const [full, setFull] = useState(false);
  const [industry, setIndustry] = useState('');
  const [answers, setAnswers] = useState<Answers>({});
  const [reportFields, setReportFields] = useState<FormData | null>(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [shareStatus, setShareStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const industryArea = industryQuestions.find(area => area.title === industry);
  const sections = [
    ...readinessAreas.slice(0, 12).map(area => ({
      ...area,
      questions: (area.questions as readonly Question[]).filter(isRatingQuestion)
        .filter(([id]) => full || quickQuestions.has(id)),
    })),
    ...(industryArea ? [industryArea] : []),
  ];
  const visibleQuestions = sections.flatMap(area => area.questions);
  const scored = visibleQuestions.filter(([id]) => numericAnswer(answers[id]));
  const answered = visibleQuestions.filter(([id]) => answers[id]).length;
  const index = scored.length ? Math.round(scored.reduce((sum, [id]) => sum + Number(answers[id]), 0) / (scored.length * 5) * 100) : null;
  const areaScores = sections.map(area => {
    const rated = area.questions.filter(([id]) => numericAnswer(answers[id]));
    const percent = rated.length ? Math.round(rated.reduce((sum, [id]) => sum + Number(answers[id]), 0) / (rated.length * 5) * 100) : null;
    return {...area, rated: rated.length, percent};
  });
  const priorityAreas = areaScores.filter(area => area.percent !== null && area.percent < 80)
    .sort((a, b) => a.percent! - b.percent!).slice(0, 3);
  const level = index === null ? '' : maturity[Math.min(4, Math.floor(index / 20))];
  const counts = {answered, total: visibleQuestions.length, scored: scored.length};
  const [beforePolicy, afterPolicy] = t('See our {policy}.').split('{policy}');
  const nextSteps = [
    'Days 1–30: Validate the gaps with your team, choose one priority and record a baseline.',
    'Days 31–60: Pilot a small improvement with a named owner and agreed success measures.',
    'Days 61–90: Compare results with the baseline, document what worked and decide what to scale.',
  ];
  function areaTitle(area: {id: string; title: string}, translate: Translate) {
    return area.id.startsWith('industry-') ? translate('Industry practices: {industry}', {industry: translate(area.title)}) : translate(area.title);
  }

  function buildReport(translate: Translate) {
    return [
      translate('Bhuman Fortune Business Readiness Index'),
      ...(industry ? [translate('Industry: {industry}', {industry: translate(industry)})] : []),
      translate(full ? 'Full assessment' : 'Quick check') + ' · ' + translate('{scored} of {total} scored', counts),
      translate('Overall maturity: {score} · {level}', {score: index + '%', level: translate(level)}),
      ...areaScores.map(area => areaTitle(area, translate) + ' — ' + (area.percent === null ? translate('Not scored') : area.percent + '%')),
      translate('Top improvement priorities'),
      ...priorityAreas.map(area => areaTitle(area, translate) + ' — ' + translate(recommendation(area.id))),
      translate('Suggested 90-day roadmap'),
      ...nextSteps.map(step => translate(step)),
    ].join('\n');
  }

  useEffect(() => { if (reportFields) resultHeading.current?.focus(); }, [reportFields]);

  function recommendation(id: string) {
    return priorities[id] ?? 'Pick one industry-specific practice to measure and improve.';
  }

  function hideReport() {
    setReportFields(null);
    setCopyStatus('');
    setShareStatus('');
  }

  function showScorecard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (index === null) return;
    setReportFields(new FormData(event.currentTarget));
  }

  async function copyReport() {
    try {
      await navigator.clipboard.writeText(buildReport(t));
      setCopyStatus('Scorecard copied.');
    } catch {
      setCopyStatus('Copy is unavailable here. Select and copy the scorecard text directly.');
    }
  }

  async function shareScorecard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !reportFields || index === null) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const discovery = [...profile, ...future].flatMap(([id, question]) => {
      const values = reportFields.getAll(id).filter(Boolean);
      return values.length ? [question + ' ' + values.join(', ')] : [];
    });
    const responseCodes = visibleQuestions.filter(([id]) => answers[id]).map(([id]) => id + '=' + answers[id]);
    const details = [buildReport(translator()), '', 'Assessment responses (question ID and answer):', responseCodes.join(', '), '', ...discovery].join('\n');
    setBusy(true);
    setShareStatus('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...fields, kind: 'readiness', message: details}),
      });
      if (!response.ok) throw new Error('Request failed');
      form.reset();
      setShareStatus('Thanks for sharing your scorecard. Bhuman Fortune will contact you about the consultation.');
    } catch {
      setShareStatus('We couldn’t send your scorecard. Your details are still here. Please try again or use our Contact page.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="readiness">
    <noscript><p className="card">{t('Enable JavaScript to complete the interactive assessment.')}</p></noscript>
    <form className="readiness-stack" onSubmit={showScorecard} onChange={hideReport}>
      <section className="card contact-form" aria-labelledby="readiness-start">
        <h2 id="readiness-start">{t('Choose your assessment')}</h2>
        <p>{t('Start with one question per area or work through the full checklist. Select your industry to see any additional questions for your sector. You can skip questions, choose “Not sure”, or mark them as not applicable. Only responses from 0 to 5 count towards your score.')}</p>
        <fieldset className="readiness-choices"><legend>{t('Assessment length')}</legend>
          <label className="consent-choice"><input type="radio" name="assessment" checked={!full} onChange={() => setFull(false)}/> {t('Quick check')}</label>
          <label className="consent-choice"><input type="radio" name="assessment" checked={full} onChange={() => setFull(true)}/> {t('Full assessment')}</label>
        </fieldset>
        <label>{t(profile[0][1])}<select name="A01" value={industry} onChange={event => setIndustry(event.target.value)}>
          <option value="">{t('Choose an industry (optional)')}</option>
          {[...industryQuestions.map(area => area.title), ...industryOptions].map(option => <option key={option} value={option}>{t(option)}</option>)}
        </select></label>
        {full && <details className="readiness-details">
          <summary>{t('Business profile and growth objectives')}</summary>
          <div className="readiness-stack">
            <div className="form-grid">
              <Choice t={t} question={profile[1]} options={['Less than 1 year', '1–3 years', '4–10 years', 'More than 10 years']}/>
              <Choice t={t} question={profile[2]} options={['1–9', '10–49', '50–249', '250 or more']}/>
              <Choice t={t} question={profile[3]} options={['Below ₹25 lakh', '₹25 lakh–₹1 crore', 'Above ₹1 crore–₹5 crore', 'Above ₹5 crore', 'Prefer not to disclose']}/>
              <label>{t(profile[4][1])}<input name="A05" maxLength={160} placeholder={t('For example, local, national or export markets')}/></label>
            </div>
            <MultipleChoice t={t} question={profile[5]} options={discoveryOptions.growth}/>
            <label>{t(profile[6][1])}<textarea name="A07" rows={2} maxLength={400}/></label>
          </div>
        </details>}
      </section>

      <section aria-labelledby="readiness-checklist" className="readiness-stack">
        <h2 id="readiness-checklist">{t('Readiness checklist')}</h2>
        <p aria-live="polite">{t('{answered} of {total} rating questions answered. {scored} will count towards your score.', counts)}</p>
        <div className="readiness-areas">
        {sections.map(area => <details className="card readiness-details" key={area.id} name="readiness-area">
          <summary>{areaTitle(area, t)}</summary>
          <div className="contact-form">{area.questions.map(question => <Rating key={question[0]} question={question} t={t}
            value={answers[question[0]] ?? ''} onChange={value => setAnswers(previous => ({...previous, [question[0]]: value}))}/>)}</div>
        </details>)}
        {full && <details className="card readiness-details" name="readiness-area">
          <summary>{t('Future business requirements')}</summary>
          <div className="contact-form">
            <label>{t(future[0][1])}<textarea name="M01" rows={2} maxLength={400}/></label>
            <MultipleChoice t={t} question={future[1]} options={discoveryOptions.technology}/>
            <MultipleChoice t={t} question={future[2]} options={discoveryOptions.barriers}/>
            <div className="form-grid">
              <Choice t={t} question={future[3]} options={discoveryOptions.budgets}/>
              <Choice t={t} question={future[4]} options={discoveryOptions.timelines}/>
            </div>
            <p>{t(future[5][1])} {t('You can request one after viewing your scorecard.')}</p>
          </div>
        </details>}
        </div>
        <p>{t('Give at least one response from 0 to 5 to generate a scorecard. Your answers stay on this page unless you choose to share them.')}</p>
        <button className="button primary" disabled={index === null}>{t('View my scorecard')}</button>
      </section>
    </form>

    {reportFields && index !== null && <div className="readiness-stack readiness-results">
      <section className="card readiness-stack" aria-labelledby="readiness-results">
        <h2 id="readiness-results" tabIndex={-1} ref={resultHeading}>{t('Your readiness scorecard')}</h2>
        <p className="readiness-score"><strong>{index}%</strong> {t('{level} maturity', {level: t(level)})}</p>
        <p>{t('Based on {scored} of {total} questions. Use this self-assessment as a starting point for discussion.', counts)}</p>
        <dl className="readiness-area-scores">{areaScores.map(area => <div key={area.id}><dt>{areaTitle(area, t)}</dt>
          <dd>{area.percent === null ? t('Not scored') : t('{score} · {rated} rated', {score: area.percent + '%', rated: area.rated})}</dd>
        </div>)}</dl>
        <h3>{t('Top improvement priorities')}</h3>
        {priorityAreas.length ? <ul className="copy-list">{priorityAreas.map(area => <li key={area.id}><strong>{areaTitle(area, t)}.</strong> {t(recommendation(area.id))}</li>)}</ul>
          : <p>{t('Check any unscored areas and review your ratings with your team to identify the next opportunity.')}</p>}
        <h3>{t('Suggested 90-day roadmap')}</h3>
        <ul className="copy-list">{nextSteps.map(step => <li key={step}>{t(step)}</li>)}</ul>
        <button type="button" className="button primary" onClick={copyReport}>{t('Copy scorecard')}</button>
        <p role="status">{copyStatus && t(copyStatus)}</p>
      </section>
      <form className="card contact-form" onSubmit={shareScorecard}>
        <h2>{t('Request a free initial consultation')}</h2>
        <p>{t('Share your scorecard and assessment answers with Bhuman Fortune so we can discuss your priorities. Avoid entering confidential information.')}</p>
        <div className="form-grid">
          <label>{t('Business name')}<input name="organization" required maxLength={150} autoComplete="organization"/></label>
          <label>{t('Contact person')}<input name="name" required maxLength={120} autoComplete="name"/></label>
          <label>{t('Mobile number')}<input name="phone" type="tel" required maxLength={30} autoComplete="tel" pattern="\+?(?: *[0-9]){7,15} *" title={t('Enter 7 to 15 digits. A leading plus and spaces are allowed.')}/></label>
          <label>{t('Work email')} <span>{t('(optional)')}</span><input name="email" type="email" maxLength={254} autoComplete="email"/></label>
          <label>{t('Expo stall number')} <span>{t('(if applicable)')}</span><input name="stall" maxLength={30}/></label>
          <label>{t('Preferred language')} <span>{t('(optional)')}</span><select name="language" defaultValue=""><option value="">{t('Select a language')}</option><option value="English" lang="en">{languages.en}</option><option value="Marathi" lang="mr">{languages.mr}</option><option value="Hindi" lang="hi">{languages.hi}</option></select></label>
        </div>
        <div hidden><label>{t('Website')}<input name="website" autoComplete="off" tabIndex={-1}/></label></div>
        <label className="consent-choice"><input name="consent" type="checkbox" value="yes" required/> {t('I agree to share this assessment and my contact details with Bhuman Fortune and be contacted about this consultation.')}</label>
        <p className="form-note">{beforePolicy}<a href="/privacy">{t('Privacy Policy')}</a>{afterPolicy}</p>
        <button className="button primary" disabled={busy}>{t(busy ? 'Sending…' : 'Share and request consultation')}</button>
        <p className="form-status" role="status">{shareStatus && t(shareStatus)}</p>
      </form>
    </div>}
  </div>;
}
