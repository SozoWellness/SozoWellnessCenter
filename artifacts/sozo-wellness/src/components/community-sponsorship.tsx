import { ArrowDown, ArrowUpRight, CalendarDays } from 'lucide-react';
import './community-sponsorship.css';

const KBC_URL = 'https://www.kidsbeatingcancer.org/';
const KBC_LOGO = `${import.meta.env.BASE_URL}images/community/kids-beating-cancer-the-villages.png`;

export function CommunitySponsorshipBanner() {
  return (
    <div
      className="cs-banner"
      role="region"
      aria-label="Community sponsorship announcement"
      data-testid="banner-community-sponsorship"
    >
      <div className="container cs-banner-inner">
        <div className="cs-banner-main">
          <a
            href={KBC_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cs-banner-logo"
            aria-label="Visit Kids Beating Cancer – The Villages website"
            data-testid="link-kbc-banner-logo"
          >
            <img
              src={KBC_LOGO}
              width={547}
              height={258}
              alt="Kids Beating Cancer – The Villages logo"
              loading="eager"
              data-testid="img-kbc-banner-logo"
            />
          </a>
          <p className="cs-banner-caption" data-testid="text-kbc-banner-caption">
            <strong>Proud sponsor of Miracles &amp; Mardi Gras</strong> · February 23, 2027, supporting Kids Beating Cancer – The Villages.
          </p>
        </div>
        <a
          href="#community-sponsorship"
          className="cs-banner-more"
          data-testid="link-kbc-learn-more"
        >
          Learn more <ArrowDown size={15} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function CommunitySponsorship() {
  return (
    <section
      id="community-sponsorship"
      className="section community-sponsorship"
      aria-labelledby="community-sponsorship-heading"
      data-testid="section-community-sponsorship"
    >
      <div className="container">
        <div className="cs-card">
          <div className="cs-logo-col">
            <a
              href={KBC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cs-logo-link"
              aria-label="Visit Kids Beating Cancer – The Villages website"
              data-testid="link-kbc-logo"
            >
              <img
                src={KBC_LOGO}
                width={547}
                height={258}
                alt="Kids Beating Cancer – The Villages logo"
                loading="lazy"
                data-testid="img-kbc-logo"
              />
            </a>
          </div>
          <div className="cs-copy">
            <span className="eyebrow">Community sponsorship</span>
            <h2 id="community-sponsorship-heading" className="serif">
              Proud sponsor of Miracles &amp; Mardi Gras.
            </h2>
            <p className="cs-event" data-testid="text-kbc-event">
              <CalendarDays size={18} aria-hidden="true" />
              <span>
                <time dateTime="2027-02-23">February 23, 2027</time> · Benefiting Kids Beating Cancer – The Villages
              </span>
            </p>
            <p className="cs-body">
              We are proud to sponsor the upcoming Miracles &amp; Mardi Gras and to partner with Kids Beating Cancer – The Villages in their mission to provide hope, healing, and lifesaving care to children battling cancer and their families.
            </p>
            <a
              href={KBC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-text cs-link"
              data-testid="link-kbc-website"
            >
              Visit Kids Beating Cancer <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
