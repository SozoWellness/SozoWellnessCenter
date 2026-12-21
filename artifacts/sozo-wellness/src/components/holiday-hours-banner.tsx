import { CalendarDays } from 'lucide-react';
import './holiday-hours-banner.css';

export function HolidayHoursBanner() {
  return (
    <div
      className="hh-banner"
      role="region"
      aria-label="SOZO Holiday Hours announcement"
      data-testid="banner-holiday-hours"
    >
      <div className="container hh-banner-inner">
        <div className="hh-badge">
          <CalendarDays size={16} aria-hidden="true" />
          <span>Holiday Hours</span>
        </div>
        <p className="hh-copy" data-testid="text-holiday-hours">
          <strong>Closed Christmas Eve, Christmas Day, New Year’s Eve &amp; New Year’s Day.</strong>{' '}
          Regular hours resume <strong>Monday, January 4, 2027</strong>.{' '}
          <span className="hh-wish">Wishing you a happy and healthy holiday season!</span>
        </p>
      </div>
    </div>
  );
}
