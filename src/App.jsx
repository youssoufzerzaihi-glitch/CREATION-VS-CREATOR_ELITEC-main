import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Globe, Instagram, Linkedin, Menu, X, Sparkles } from 'lucide-react';
import { event } from './data/event.js';
import { submitRegistration } from './services/registration.js';
import { buildRegistrationPayload, validateIndividualRegistration, validateTeamRegistration } from './services/registrationFlow.js';
import Countdown from './components/Countdown.jsx';
import EventSchedule from './components/EventSchedule.jsx';
import LocationVenue from './components/LocationVenue.jsx';
import { LanguageProvider, useTranslation } from './i18n.jsx';

const navLinks = [['nav.about', '#about'], ['nav.speaker', '#speaker'], ['nav.jury', '#jury'], ['nav.themes', '#themes'], ['nav.register', '#register']];

function Mark({ number, children }) { return <div className="section-mark"><span>{number}</span><span>{children}</span></div>; }

function BrandLogo({ footer = false }) {
  const { t } = useTranslation();
  const [logoUnavailable, setLogoUnavailable] = useState(false);
  return <a className={`brand ${footer ? 'footer-brand' : ''}`} href="/" aria-label={t('nav.home')}>
    {logoUnavailable ? <><span className="brand-mark">E</span><span>ELITEC<small>ELITE ENGINEERS CLUB</small></span></> :
      <img className="brand-image" src="/assets/concept-2.png" alt="ELITEC Elite Engineers Club" onError={() => setLogoUnavailable(true)}/>}
  </a>;
}

function Portrait({ label, variant = '' }) {
  const hasSpeakerPhoto = variant === 'speaker-portrait';
  return <div className={`portrait ${variant}`} role="img" aria-label={hasSpeakerPhoto ? `${label} portrait` : `${label} photo placeholder`}>
    {hasSpeakerPhoto ? <img className="portrait-photo" src="/assets/Picture1.png" alt="" aria-hidden="true"/> : <>
      <span className="portrait-orbit"/><span className="portrait-head"/><span className="portrait-body"/>
      <span className="portrait-label">PHOTO<br/>COMING SOON</span>
    </>}
  </div>;
}

function Header() {
  const { t, language, setLanguage } = useTranslation();
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const languageSelectorRef = useRef(null);
  const languageTriggerRef = useRef(null);
  const languageMenuRef = useRef(null);
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'Français' },
    { code: 'ar', name: 'العربية' }
  ];

  useEffect(() => {
    if (!languageOpen) return undefined;
    const closeOnOutsideClick = (event) => {
      if (!languageSelectorRef.current?.contains(event.target)) setLanguageOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setLanguageOpen(false);
        languageTriggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [languageOpen]);

  const handleLanguageMenuKeyDown = (event) => {
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const options = [...languageMenuRef.current.querySelectorAll('[role="menuitemradio"]')];
    const currentIndex = options.indexOf(document.activeElement);
    const offset = event.key === 'ArrowDown' ? 1 : -1;
    options[(currentIndex + offset + options.length) % options.length]?.focus();
  };

  const activeLanguage = languages.find(({ code }) => code === language);
  return <header className="site-header">
    <BrandLogo/>
    <button className="menu-toggle" aria-label={open ? t('nav.menuClose') : t('nav.menuOpen')} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-open' : ''} aria-label={t('nav.menu')}>{navLinks.map(([key, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{t(key)}</a>)}</nav>
    <div className="language-selector" ref={languageSelectorRef}>
      <button
        ref={languageTriggerRef}
        className="language-trigger"
        type="button"
        aria-label={`${t('language')}: ${activeLanguage.name}`}
        aria-haspopup="menu"
        aria-expanded={languageOpen}
        onClick={() => setLanguageOpen((current) => !current)}
      >
        <Globe size={16} strokeWidth={1.7} aria-hidden="true"/>
        <span className="language-trigger-name" lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'}>{activeLanguage.name}</span>
        <span className="language-trigger-code">{activeLanguage.code.toUpperCase()}</span>
        <ChevronDown className="language-trigger-chevron" size={14} aria-hidden="true"/>
      </button>
      <div
        className="language-menu"
        ref={languageMenuRef}
        role="menu"
        aria-label={t('language')}
        aria-hidden={!languageOpen}
        data-open={languageOpen}
        onKeyDown={handleLanguageMenuKeyDown}
      >
        <span className="language-menu-label" role="presentation">{t('language')}</span>
        {languages.map(({ code, name }) => {
          const isActive = language === code;
          return <button
            key={code}
            className={`language-option${isActive ? ' is-active' : ''}`}
            type="button"
            role="menuitemradio"
            aria-checked={isActive}
            tabIndex={languageOpen ? 0 : -1}
            onClick={() => {
              setLanguage(code);
              setLanguageOpen(false);
              languageTriggerRef.current?.focus();
            }}
          >
            <span className="language-option-name" lang={code} dir={code === 'ar' ? 'rtl' : 'ltr'}>{name}</span>
            <span className="language-option-code">{code.toUpperCase()}</span>
            {isActive && <Check size={16} className="language-option-check" aria-hidden="true"/>}
          </button>;
        })}
      </div>
    </div>
  </header>;
}

function Hero() {
  const { t } = useTranslation();
  const slogan = t('hero.slogan');
  const sloganBreak = slogan.lastIndexOf('. ');
  const sloganLead = sloganBreak >= 0 ? slogan.slice(0, sloganBreak + 1) : '';
  const sloganAccent = sloganBreak >= 0 ? slogan.slice(sloganBreak + 2) : slogan;
  return <section className="hero" id="home">
    <div className="hero-stage">
      <div className="hero-title"><span className="title-word title-creator">CREATION</span><span className="versus">{t('hero.versus')}</span><span className="title-word title-creation">CREATOR</span></div>
      <Countdown target={event.countdownTarget} timeZone={event.timezone} className="countdown countdown-in-hero hero-art"/>
      <div className="hero-bottom">
        <p className="hero-slogan" aria-label={slogan}><span className="hero-slogan-lead">{sloganLead}</span><span className="hero-slogan-accent">{sloganAccent}</span></p>
        <div className="hero-actions"><a className="button button-orange" href="#register">{t('hero.register')} <ArrowRight size={17}/></a><a className="scroll-cue" href="#about"><ArrowDown size={16}/> {t('hero.scroll')}</a></div>
      </div>
    </div>
  </section>;
}

function About() {
  const { t } = useTranslation();
  return <section className="about section-pad" id="about"><Mark number="01">{t('about.marker')}</Mark><div className="about-content"><h2>{t('about.title').split('\n').map((line, i) => <React.Fragment key={line}>{i > 0 && <br/>}{i === 1 ? <em>{line}</em> : line}</React.Fragment>)}</h2><div className="about-copy"><p className="lead">{t('about.lead')}</p><p style={{ whiteSpace: 'pre-line' }}>{t('about.description')}</p></div></div><div className="about-quote"><span>{t('about.questionLabel')}</span><p>{t('about.question')}</p><span className="quote-mark">“</span></div></section>;
}

function Speaker() {
  const { t } = useTranslation();
  const s = event.speaker;
  const [bioOpen, setBioOpen] = useState(false);
  const readBioButton = useRef(null);
  const closeBioButton = useRef(null);

  useEffect(() => {
    if (!bioOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setBioOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    closeBioButton.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
      readBioButton.current?.focus();
    };
  }, [bioOpen]);

  return <section className="speaker section-pad" id="speaker">
    <Mark number="02">{t('speaker.marker')}</Mark>
    <div className="speaker-layout">
      <div className="speaker-portrait-wrap"><Portrait label={t('speaker.featured')} variant="speaker-portrait"/><span className="speaker-stamp">{t('speaker.featuredTag').split('\n').map((line) => <React.Fragment key={line}>{line}<br/></React.Fragment>)} <b>↗</b></span></div>
      <div className="speaker-info">
        <p className="eyebrow blue-text">{t('speaker.spotlight')}</p>
        <h2>{s.name}</h2>
        <p className="speaker-title">{t('speaker.title')}</p>
        <div className="talk-box"><span>{t('speaker.talkLabel')}</span><h3>{t('speaker.talk')}</h3></div>
        <button ref={readBioButton} className="speaker-bio-trigger" type="button" onClick={() => setBioOpen(true)}>{t('speaker.readBio')} <ArrowUpRight size={16} aria-hidden="true"/></button>
      </div>
    </div>
    {bioOpen && <div className="speaker-bio-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setBioOpen(false); }}>
      <section className="speaker-bio-modal" role="dialog" aria-modal="true" aria-labelledby="speaker-bio-title">
        <header className="speaker-bio-header"><div><span>{t('speaker.marker')}</span><h3 id="speaker-bio-title">{t('speaker.bioHeading')}</h3></div><button ref={closeBioButton} className="speaker-bio-close" type="button" aria-label={t('speaker.closeBio')} onClick={() => setBioOpen(false)}><X size={21}/></button></header>
        <div className="speaker-bio-content"><p>{t('speaker.bio')}</p></div>
      </section>
    </div>}
  </section>;
}
function Jury() {
  const { t } = useTranslation();
  return <section className="jury section-pad" id="jury">
    <Mark number="03">{t('jury.marker')}</Mark>
    <div className="jury-heading"><h2>{t('jury.title').split('\n').map((line, i) => <React.Fragment key={line}>{i > 0 && <br/>}{i === 1 ? <em>{line}</em> : line}</React.Fragment>)}</h2><p>{t('jury.description')}</p></div>
    <div className="jury-list">{event.jury.map((person, i) => <article className={`jury-item ${person.photo ? 'jury-item-with-photo' : 'jury-item-without-photo'}`} key={person.name}>
      <span className="jury-number">0{i + 1}</span>
      {person.photo && <div className="jury-photo-frame"><img src={person.photo} alt={t('jury.photoAlt', { name: person.name })} loading="lazy"/></div>}
      <div className="jury-person"><h3>{person.name}</h3><p>{t('jury.role')}</p></div>
      <span className="jury-arrow" aria-hidden="true"><ArrowUpRight/></span>
    </article>)}</div>
  </section>;
}

function Themes() {
  const { t } = useTranslation();
  const symbols = ['\u25D2', '\u2301', '\u2733'];
  return <section className="themes section-pad" id="themes">
    <Mark number="04">{t('themes.marker')}</Mark>
    <div className="themes-head"><h2>{t('themes.title').split('\n').map((line, i) => <React.Fragment key={line}>{i > 0 && <br/>}{i === 1 ? <em>{line}</em> : line}</React.Fragment>)}</h2><p>{t('themes.description')}</p></div>
    <div className="theme-strip">{event.themes.map((theme, i) => <article className="theme-item" key={theme}><span className="theme-number">0{i + 1} / {t('themes.categoryLabel')}</span><div className="theme-symbol" aria-hidden="true">{symbols[i]}</div><h3>{t(`themes.categories.${i}`)}</h3></article>)}</div>
    <div className="themes-foot"><span>{t('themes.count')}</span><span>{t('themes.concept')}</span><span>{t('themes.eventName')}</span></div>
  </section>;
}

const emptyIndividual = { fullName: '', email: '', phone: '', institution: '', fieldOfStudy: '', yearOfStudy: '' };
const emptyLeader = { fullName: '', email: '', phone: '' };
const emptyMember = () => ({ fullName: '', email: '', phone: '' });

function Registration() {
  const { t } = useTranslation();
  const r = (key, values) => t(`registration.${key}`, values);
  const [step, setStep] = useState(1);
  const [registrationType, setRegistrationType] = useState(null);
  const [individual, setIndividual] = useState(emptyIndividual);
  const [teamName, setTeamName] = useState('');
  const [teamLeader, setTeamLeader] = useState(emptyLeader);
  const [teamInstitution, setTeamInstitution] = useState('');
  const [members, setMembers] = useState([emptyMember(), emptyMember(), emptyMember()]);
  const [category, setCategory] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [confirmedType, setConfirmedType] = useState(null);
  const submissionLock = useRef(false);

  const clearError = (key) => {
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    setStatus('idle');
  };
  const updateIndividual = (key, value) => {
    setIndividual((current) => ({ ...current, [key]: value }));
    clearError(`individual.${key}`);
  };
  const updateLeader = (key, value) => {
    setTeamLeader((current) => ({ ...current, [key]: value }));
    clearError(`leader.${key}`);
  };
  const formField = (errorKey, label, value, onChange, props = {}) => {
    const id = `registration-${errorKey.replace(/\./g, '-')}`;
    const error = errors[errorKey];
    return <label className="form-field" key={errorKey} htmlFor={id}>
      <span>{label}</span>
      <input id={id} name={errorKey} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props}/>
      {error && <small id={`${id}-error`} className="field-error">{t(error)}</small>}
    </label>;
  };

  const validate = () => {
    const next = registrationType === 'individual'
      ? validateIndividualRegistration(individual)
      : validateTeamRegistration(teamName, teamLeader, teamInstitution, members);
    if (!category || !category.trim()) next.category = 'validation.category';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (submissionLock.current || status === 'loading') return;
    submissionLock.current = true;
    if (!validate()) {
      submissionLock.current = false;
      return;
    }
    setStatus('loading');
    const payload = buildRegistrationPayload(registrationType, individual, teamName, teamLeader, teamInstitution, members, category);
    try {
      const result = await submitRegistration(payload);
      if (result?.ok !== true) throw new Error('The registration could not be confirmed as saved.');
      setConfirmedType(registrationType);
      setStatus('success');
      setErrors({});
    } catch {
      setStatus('error');
    } finally {
      submissionLock.current = false;
    }
  };

  const switchType = (type) => {
    if (status === 'loading') return;
    setRegistrationType(type);
    setErrors({});
    setStatus('idle');
    setStep(2);
  };
  const backToTypeSelection = () => {
    if (status === 'loading') return;
    setErrors({});
    setStatus('idle');
    setStep(1);
  };
  const isLoading = status === 'loading';

  return <section className={`registration ${step === 1 ? 'registration-step-one' : ''} ${step === 2 && status !== 'success' ? 'registration-step-two' : ''} ${status === 'success' ? 'registration-step-success' : ''}`} id="register">
    {step === 2 && status !== 'success' && <div className="registration-step-meta" aria-label={r('eventInfo')}><span>{r('eventDate')} / {r('city')}</span><span>{r('deadline')} / {r('deadlineValue')}</span><span>{r('location')}</span></div>}

    {step === 1 && <div className="registration-choice-screen">
      <div className="registration-progress" role="group" aria-label={r('progressLabel')}><span className="is-current" aria-current="step">01  {r('stepType')}</span><span className="registration-progress-line"/><span>02  {r('stepInfo')}</span></div>
      <header className="registration-choice-heading"><h2>{r('choiceLead')} <em>{r('choiceAccent')}</em></h2><p>{r('choiceSubtitle')}</p></header>
      <div className="registration-type-options registration-type-choices" role="group" aria-label={r('chooseType')}>
        <button type="button" className="registration-type-card registration-path registration-path-solo" aria-pressed={registrationType === 'individual'} onClick={() => switchType('individual')}><span className="registration-path-index">01</span><strong>{r('solo')}</strong><small>{r('individual')}</small><span className="registration-path-arrow"><ArrowUpRight size={23} aria-hidden="true"/></span></button>
        <button type="button" className="registration-type-card registration-path registration-path-team" aria-pressed={registrationType === 'team'} onClick={() => switchType('team')}><span className="registration-path-index">02</span><strong>{r('teamPath')}</strong><small>{r('teamRegistration')}</small><span className="registration-path-arrow"><ArrowUpRight size={23} aria-hidden="true"/></span></button>
      </div>
    </div>}

    {step === 2 && status === 'success' && <div className="registration-confirmation" role="status" aria-live="polite">
      <span className="success-kicker">{r('confirmationLabel')}</span>
      <h2>{r('confirmationHeading')}</h2>
      <p>{r('confirmationReceived')}</p>
      <p>{confirmedType === 'individual' ? r('individualConfirmation') : r('teamConfirmation')}</p>
      <a className="button button-blue submit-button" href="/">{r('home')} <ArrowRight size={17}/></a>
    </div>}

    {step === 2 && status !== 'success' && <form className="registration-form registration-step-form" onSubmit={submit} noValidate>
      <div className="registration-step-form-top"><div className="registration-progress" role="group" aria-label={r('progressLabel')}><span className="is-complete">01  {r('stepType')}</span><span className="registration-progress-line is-complete"/><span className="is-current" aria-current="step">02  {r('stepInfo')}</span></div><button className="registration-back" type="button" onClick={backToTypeSelection}>← {r('back')}</button></div>
      <div className="registration-form-heading"><span>{r('formStep')} / {registrationType === 'individual' ? r('solo') : r('teamPath')}</span><h3>{r('formHeading')}</h3><p>{r('formIntro')}</p></div>
      {registrationType === 'individual' ? <div className="registration-fields">
        <label className="form-field choice-field"><span>Category</span><select value={category} onChange={(e) => { setCategory(e.target.value); clearError('category'); }} aria-invalid={Boolean(errors.category)} required><option value="">Choose category</option>{event.themes.map((theme) => <option key={theme} value={theme}>{theme}</option>)}</select>{errors.category && <small className="field-error">{t(errors.category)}</small>}</label>
        {formField('individual.fullName', r('fullName'), individual.fullName, (v) => updateIndividual('fullName', v), { autoComplete: 'name', placeholder: r('namePlaceholder') })}
        <div className="form-row">{formField('individual.email', r('email'), individual.email, (v) => updateIndividual('email', v), { type: 'email', autoComplete: 'email', placeholder: r('emailPlaceholder') })}{formField('individual.phone', r('phone'), individual.phone, (v) => updateIndividual('phone', v), { type: 'tel', autoComplete: 'tel', placeholder: r('phonePlaceholder') })}</div>
        {formField('individual.institution', r('institution'), individual.institution, (v) => updateIndividual('institution', v), { autoComplete: 'organization', placeholder: r('institutionPlaceholder') })}
        <div className="form-row">{formField('individual.fieldOfStudy', r('field'), individual.fieldOfStudy, (v) => updateIndividual('fieldOfStudy', v), { placeholder: r('fieldPlaceholder') })}{formField('individual.yearOfStudy', r('year'), individual.yearOfStudy, (v) => updateIndividual('yearOfStudy', v), { placeholder: r('yearPlaceholder') })}</div>
        <p className="registration-hint">{r('individualHint')}</p>
      </div> : <div className="registration-fields">
        <label className="form-field choice-field"><span>Category</span><select value={category} onChange={(e) => { setCategory(e.target.value); clearError('category'); }} aria-invalid={Boolean(errors.category)} required><option value="">Choose category</option>{event.themes.map((theme) => <option key={theme} value={theme}>{theme}</option>)}</select>{errors.category && <small className="field-error">{t(errors.category)}</small>}</label>
        {formField('teamName', r('teamName'), teamName, (v) => { setTeamName(v); clearError('teamName'); }, { placeholder: r('teamPlaceholder') })}
        <fieldset className="team-leader-fields"><legend>{r('leader')}</legend>
          {formField('leader.fullName', r('fullName'), teamLeader.fullName, (v) => updateLeader('fullName', v), { autoComplete: 'name', placeholder: r('leaderName') })}
          <div className="form-row">{formField('leader.email', r('email'), teamLeader.email, (v) => updateLeader('email', v), { type: 'email', autoComplete: 'email', placeholder: r('leaderEmail') })}{formField('leader.phone', r('phone'), teamLeader.phone, (v) => updateLeader('phone', v), { type: 'tel', autoComplete: 'tel', placeholder: r('phonePlaceholder') })}</div>
        </fieldset>
        {formField('teamInstitution', r('institution'), teamInstitution, (v) => { setTeamInstitution(v); clearError('teamInstitution'); }, { autoComplete: 'organization', placeholder: r('institutionPlaceholder') })}
        <div className="team-members-heading"><div><strong>{r('otherMembers')}</strong><span>{r('teamRule')}</span></div><span>{members.length + 1} {r('total')}</span></div>
        <label className="form-field choice-field"><span>Team size</span><select value={members.length + 1} onChange={(e) => { const n = Number(e.target.value); setMembers(Array.from({ length: n - 1 }, () => emptyMember())); setErrors({}); setStatus('idle'); }}><option value={4}>4</option><option value={5}>5</option></select></label>
        {members.map((member, index) => <label className="form-field team-member-name-field" key={index}><span>Member {index + 2} full name (optional)</span><input value={member.fullName} onChange={(e) => setMembers((current) => current.map((m, i) => i === index ? { ...m, fullName: e.target.value } : m))} autoComplete="name" placeholder="Member full name"/></label>)}
        {errors.members && <p className="field-error team-count-error" role="alert">{t(errors.members)}</p>}
      </div>}
      {status === 'error' && <p className="form-message failure" role="alert">{r('failed')}</p>}
      <button className="button button-blue submit-button" type="submit" disabled={isLoading}>{isLoading ? r('submitting') : r('submit')}{!isLoading && <ArrowRight size={17}/>}</button>
      <p className="privacy-note">{r('privacy')}</p>
    </form>}
  </section>;
}
function Footer() {
  const { t } = useTranslation();
  return <footer className="footer"><div className="footer-main"><BrandLogo footer/><p>{t('footer.statement').split('\n').map((line) => <React.Fragment key={line}>{line}<br/></React.Fragment>)}</p><div className="footer-links"><span>{t('footer.find')}</span>{event.social.map(({ label, href }) => { const SocialIcon = label === 'Instagram' ? Instagram : Linkedin; return <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={t(`footer.${label === 'Instagram' ? 'instagram' : 'linkedin'}`)}><SocialIcon size={16} aria-hidden="true"/><span>{label}</span><ArrowUpRight size={14} aria-hidden="true"/></a>; })}</div></div><div className="footer-bottom"><span>{t('footer.copyright')}</span><a href="/">{t('footer.back')}</a><span>{t('footer.made')}</span></div></footer>;
}

function Site() { return <><Header/><main><Hero/><About/><Speaker/><Jury/><EventSchedule/><Themes/><LocationVenue/><Registration/></main><Footer/></>; }

export default function App() {
  // No-hash navigation: in-page anchors scroll without leaving '#' in the URL bar.
  useEffect(() => {
    const clearHash = () => {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };
    const onClick = (event) => {
      const anchor = event.target && event.target.closest ? event.target.closest('a[href^="#"]') : null;
      if (!anchor) return;
      const id = (anchor.getAttribute('href') || '').slice(1);
      event.preventDefault();
      if (id === '' || id === 'top' || id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
      clearHash();
    };
    document.addEventListener('click', onClick);
    clearHash();
    return () => document.removeEventListener('click', onClick);
  }, []);
  return <LanguageProvider><Site/></LanguageProvider>;
}
