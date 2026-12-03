import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useTranslation } from '../i18n.jsx';

const mapEmbedUrl = 'https://www.google.com/maps?q=Central+Library+University+of+Jijel,RQ33%2B43F,Rue+Rouikha+Mokhtar,Jijel,Algeria&output=embed&z=16';
const directionsUrl = 'https://www.google.com/maps/search/?api=1&query=RQ33%2B43F%2C%20Rue%20Rouikha%20Mokhtar%2C%20Jijel%2C%20Algeria';

export default function LocationVenue() {
  const { t } = useTranslation();
  return <section className="venue-section" id="venue">
    <div className="venue-inner">
      <div className="venue-copy">
        <p className="venue-kicker"><span>{t('venue.marker')}</span><i/> {t('venue.meeting')}</p>
        <h2>{t('venue.title').split('\n').map((line, i) => <React.Fragment key={line}>{i > 0 && <br/>}{i === 1 ? <em>{line}</em> : line}</React.Fragment>)}</h2>
        <div className="venue-address">
          <MapPin size={18} aria-hidden="true"/>
          <div><h3>{t('venue.name')}</h3><p>{t('venue.city')}</p></div>
        </div>
        <a className="venue-directions" href={directionsUrl} target="_blank" rel="noopener noreferrer">
          {t('venue.directions')} <ArrowUpRight size={16} aria-hidden="true"/>
        </a>
      </div>
      <div className="venue-map-frame">
        <iframe title={t('venue.mapTitle')} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        <span className="venue-map-label">{t('venue.mapLabel')}</span>
      </div>
    </div>
  </section>;
}
