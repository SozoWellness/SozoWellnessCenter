import { ArrowUpRight } from 'lucide-react';
import './research-development-banner.css';

const EIGHTLABS_URL = 'https://8ightlabs.com/';
const FILING_IMG = `${import.meta.env.BASE_URL}images/research/8ightlabs-patent-filing.jpg`;
const PATENT_IMG = `${import.meta.env.BASE_URL}images/research/8ightlabs-us-patent-12817321.jpg`;

export function ResearchDevelopmentBanner() {
  return (
    <section
      id="research-development"
      className="rd-banner"
      aria-labelledby="research-development-heading"
      data-testid="section-research-development"
    >
      <div className="container">
        <div className="rd-card">
          <div className="rd-copy">
            <span className="eyebrow">Coming soon to SOZO Wellness</span>
            <h2 id="research-development-heading" className="serif">
              Research &amp; Development is coming soon to SOZO Wellness.
            </h2>
            <p className="rd-caption" data-testid="text-rd-caption">
              We are excited to share that Research &amp; Development with 8ightLabs is coming soon to SOZO Wellness, featuring U.S. Patent No. 12,817,321 and international PCT filing.
            </p>
            <a
              href={EIGHTLABS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary rd-cta"
              data-testid="link-8ightlabs-learn-more"
            >
              Learn More <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="rd-gallery" data-testid="gallery-8ightlabs">
            <figure className="rd-frame rd-frame-wide">
              <img
                src={FILING_IMG}
                width={1672}
                height={941}
                alt="8ightLabs U.S. Patent No. 12,817,321 and International PCT Filing overview graphic"
                loading="lazy"
                data-testid="img-8ightlabs-filing"
              />
            </figure>
            <figure className="rd-frame rd-frame-tall">
              <img
                src={PATENT_IMG}
                width={1108}
                height={1419}
                alt="United States Patent No. 12,817,321 certificate for System and Method for Encoding Information on a Holographic Substrate"
                loading="lazy"
                data-testid="img-8ightlabs-patent"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
