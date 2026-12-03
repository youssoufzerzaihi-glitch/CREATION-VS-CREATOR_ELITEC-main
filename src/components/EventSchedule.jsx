import React, { useEffect, useRef, useState } from 'react';
import { schedule } from '../data/schedule.js';
import { useTranslation } from '../i18n.jsx';

export default function EventSchedule() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return <section className={`event-schedule ${revealed ? 'schedule-revealed' : ''}`} id="schedule" ref={sectionRef}>
    <div className="schedule-shell">
      <div className="schedule-heading">
        <div>
          <p className="schedule-kicker"><span>{t('schedule.date')}</span><i/> {t('schedule.marker')}</p>
          <h2>{t('schedule.title').split('\n').map((line, i) => <React.Fragment key={line}>{i > 0 && <br/>}{i === 1 ? <em>{line}</em> : line}</React.Fragment>)}</h2>
        </div>
        <p className="schedule-intro">{t('schedule.intro').split('\n').map((line, i) => <React.Fragment key={line}>{i > 0 && <br/>}{line}</React.Fragment>)}</p>
      </div>
      <div className="schedule-list">
        {schedule.map((item, index) => <article className="schedule-item" key={item.title} style={{ '--schedule-index': index }}>
          <div className="schedule-time">{item.time}</div>
          <div className="schedule-track" aria-hidden="true"><span className="schedule-dot"/></div>
          <div className="schedule-detail">
            <span className="schedule-order">0{index + 1} / {t('schedule.itemLabel')}</span>
            <div className="schedule-description"><h3>{t(`schedule.items.${index}.title`)}</h3><p>{t(`schedule.items.${index}.description`)}</p></div>
          </div>
        </article>)}
      </div>
      <div className="schedule-foot"><span>ELITEC / CREATOR VS CREATION</span><span>{t('schedule.footVenue')}</span></div>
    </div>
  </section>;
}
