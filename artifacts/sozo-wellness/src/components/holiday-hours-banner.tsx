import { useEffect, useLayoutEffect, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import './holiday-hours-banner.css';

// Automatically stop displaying on Monday, January 4, 2027 at 9:00 AM Eastern Time (EST = UTC-5).
const HOLIDAY_BANNER_END_MS = Date.parse('2027-01-04T09:00:00-05:00');
const MAX_TIMEOUT_MS = 2_147_483_647;
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function HolidayHoursBanner() {
  const [visible, setVisible] = useState(true);

  useIsomorphicLayoutEffect(() => {
    const remaining = HOLIDAY_BANNER_END_MS - Date.now();
    if (remaining <= 0) {
      setVisible(false);
      return;
    }
    if (remaining <= MAX_TIMEOUT_MS) {
      const timer = window.setTimeout(() => setVisible(false), remaining);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, []);

  if (!visible) return null;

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
