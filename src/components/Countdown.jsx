import React, { useEffect, useState } from 'react';
import { useTranslation } from '../i18n.jsx';

function zonedDateTimeToUtc(value, timeZone) {
  const [date, time = '00:00:00'] = value.split('T');
  const [year, month, day] = date.split('-').map(Number);
  const [hour = 0, minute = 0, second = 0] = time.split(':').map(Number);
  const targetAsUtc = Date.UTC(year, month - 1, day, hour, minute, second);
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  });

  // Adjust the initial UTC guess until its displayed zoned time matches the target.
  let timestamp = targetAsUtc;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = Object.fromEntries(formatter.formatToParts(new Date(timestamp))
      .filter(({ type }) => type !== 'literal')
      .map(({ type, value: part }) => [type, Number(part)]));
    const displayedAsUtc = Date.UTC(parts.year, parts.month - 1, parts.day,
      parts.hour, parts.minute, parts.second);
    timestamp += targetAsUtc - displayedAsUtc;
  }
  return timestamp;
}

function getTimeLeft(targetTime) {
  const totalSeconds = Math.max(0, Math.floor((targetTime - Date.now()) / 1000));
  return {
    complete: targetTime <= Date.now(),
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };
}

const units = ['days', 'hours', 'minutes', 'seconds'];

export default function Countdown({ target = '2026-12-08T00:00:00', timeZone = 'Africa/Algiers', className = 'countdown' }) {
  const { t } = useTranslation();
  const targetTime = zonedDateTimeToUtc(target, timeZone);
  const [remaining, setRemaining] = useState(() => getTimeLeft(targetTime));

  useEffect(() => {
    const update = () => setRemaining(getTimeLeft(targetTime));
    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, [targetTime]);

  return <section className={className} aria-label={t('hero.countdown')}>
    <div className="countdown-inner">
      {remaining.complete ? <p className="countdown-started" role="status">{t('hero.started')}</p> :
        <div className="countdown-units" role="timer" aria-live="off">
          {units.map((key) => <div className="countdown-unit" key={key}>
            <span className="countdown-value">{String(remaining[key]).padStart(2, '0')}</span>
            <span className="countdown-label">{t(`hero.${key}`)}</span>
          </div>)}
        </div>}
    </div>
  </section>;
}
