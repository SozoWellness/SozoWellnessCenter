import { Link } from 'wouter';
import { ArrowRight, Phone, Info } from 'lucide-react';
import { ASSESSMENT_CTA } from '../lib/inquiry';
import './chiropractic.css';

const PHONE_LABEL = 'Text or Call 352-802-2248';
const PHONE_HREF = 'tel:+13528022248';

const reasons = [
  { t: 'Neck and back pain', d: 'Chiropractic care is widely sought to relieve neck and back pain, whether it has crept up over time or followed a specific strain.' },
  { t: 'Mobility and function', d: 'Care focuses on helping joints move well, so everyday motion like turning, bending and reaching can feel easier.' },
  { t: 'Sport and active life', d: 'From pickleball courts to golf courses, active people often look for support recovering from injury and staying in the game.' },
  { t: 'After an accident', d: 'Post-accident rehabilitation is a focus area for our chiropractors, with care tailored to your recovery.' },
];

export function ChiropracticPage() {
  return <>
    <section className="page-hero cx-hero">
      <div className="container">
        <span className="crumb"><Link href="/" data-testid="link-breadcrumb-home">Home</Link> / Chiropractic Care</span>
        <div style={{ marginTop: 32 }}><span className="eyebrow">Chiropractic Care</span></div>
        <h1 className="serif fade-up">Move with more ease, <em>meet your chiropractors.</em></h1>
        <p className="fade-up delay-1">Chiropractic care helps relieve neck and back pain and improve mobility and function. At SOZO, two experienced chiropractors offer hands-on care in a calm, patient-first setting.</p>
        <div className="cx-hero-actions fade-up delay-2">
          <a href={PHONE_HREF} className="btn btn-primary" data-testid="link-hero-phone"><Phone size={17} aria-hidden="true" /> {PHONE_LABEL}</a>
          <a href="#chiropractors" className="btn btn-outline" data-testid="link-hero-team">Meet the chiropractors <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <nav className="cx-jump fade-up delay-3" aria-label="Chiropractors">
          <a href="#jt-anderson" data-testid="link-jump-jt-anderson"><img src="/images/team/jt-anderson.jpg" alt="" />Dr. J.T. Anderson, DC</a>
          <a href="#lauren-alvarez-schmitz" data-testid="link-jump-lauren-alvarez-schmitz"><img src="/images/team/lauren-alvarez-schmitz.jpg" alt="" />Lauren Alvarez Schmitz, DC</a>
        </nav>
      </div>
    </section>

    <section className="section" aria-labelledby="cx-why-heading">
      <div className="container cx-why">
        <div>
          <span className="eyebrow">Understanding care</span>
          <h2 id="cx-why-heading" className="serif">Why people seek chiropractic care</h2>
          <p>Chiropractic care is a hands-on approach centered on the spine and joints. Adjustments and related techniques aim to restore healthy movement, relieve pain, and help your body function the way it should.</p>
          <p>Your chiropractor will listen first, then talk through what they find and the care they recommend. Chiropractic care can work alongside the other care you receive, so keep your physician informed about your health decisions.</p>
        </div>
        <ol className="cx-reasons">
          {reasons.map((r, i) => (
            <li key={r.t}>
              <span className="cx-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{r.t}</h3><p>{r.d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section id="chiropractors" className="section cx-team" aria-labelledby="cx-team-heading">
      <div className="container">
        <div className="cx-team-head">
          <span className="eyebrow">Our chiropractors</span>
          <h2 id="cx-team-heading" className="serif">Two chiropractors, two distinct strengths.</h2>
          <p>One brings decades of sports and injury experience; the other brings a family-centered approach and a broad toolkit of techniques. Both are Certified Shockwave Practitioners.</p>
        </div>

        <article id="jt-anderson" className="cx-provider" aria-labelledby="jt-anderson-name" data-testid="card-provider-jt-anderson">
          <figure className="cx-photo"><img src="/images/team/jt-anderson.jpg" alt="Dr. J.T. Anderson, DC" loading="lazy" /></figure>
          <div className="cx-body">
            <span className="cx-label">Independent Chiropractor</span>
            <h3 id="jt-anderson-name">Dr. J.T. Anderson, DC</h3>
            <p className="cx-tagline">Concierge Chiropractic | Sports Medicine | Injury Recovery | Healthy Aging</p>
            <p>With 32 years of chiropractic experience, Dr. J.T. Anderson brings extensive knowledge of sports injuries, spinal health, injury prevention and post-accident rehabilitation to SOZO Wellness Clinic.</p>
            <p>A graduate of Parker College of Chiropractic, Dr. Anderson owned and operated a successful chiropractic practice in Colorado for three decades. His professional career includes serving as a team chiropractor for the Denver Broncos, Colorado Crush professional indoor football team and Denver Outlaws professional lacrosse team. He has also worked with professional and competitive athletes in golf, baseball, hockey, bowling, billiards and darts.</p>
            <p>Dr. Anderson is an accomplished author, speaker, educator and mentor. He has published four books:</p>
            <ul className="cx-books" aria-label="Books by Dr. Anderson">
              <li><cite>Outside the Fence – A Father’s Journey from Coach to Fan</cite></li>
              <li><cite>No Bones About It! – A Memoir of a Chiropractor</cite></li>
              <li><cite>Motion Is Lotion – Live an Oily Life</cite></li>
              <li><cite>Younger Me, Older Me – Live Life Now!</cite></li>
            </ul>
            <p>Now a resident of The Villages, Florida, Dr. Anderson serves as a USA Pickleball Ambassador and is the founder of PickleFit Doc and Golftastic, educational platforms dedicated to injury prevention, performance, recovery and longevity.</p>
            <p>As a concierge chiropractor and Certified Shockwave Practitioner, Dr. Anderson provides personalized care utilizing traditional and light-force chiropractic adjustments, shockwave therapy, therapeutic stretching and individualized exercise recommendations.</p>
            <p>At SOZO Wellness Clinic, Dr. Anderson embraces a synergistic, whole-person approach to health. His chiropractic care complements the clinic’s broader wellness services, including red light therapy and mild hyperbaric oxygen therapy, when appropriate. By coordinating care with the SOZO team, he helps patients pursue individualized wellness goals, with an emphasis on mobility, recovery and long-term well-being.</p>
            <p>His philosophy, “Motion Is Lotion,” emphasizes the importance of maintaining mobility, flexibility and strength throughout every stage of life.</p>
            <p>Whether helping patients recover from an automobile accident, return to the pickleball court or golf course, or simply enjoy everyday activities with greater mobility, Dr. Anderson is passionate about helping individuals remain active, independent and healthy.</p>
            <div className="cx-contact" aria-labelledby="jt-contact-heading">
              <h4 id="jt-contact-heading">Learn more about Dr. Anderson</h4>
              <ul>
                <li>Website: <a href="https://www.jtanderson.biz" target="_blank" rel="noopener noreferrer" data-testid="link-jt-website">www.jtanderson.biz</a></li>
                <li>YouTube: <a href="https://www.youtube.com/@PickleFitDoc" target="_blank" rel="noopener noreferrer" data-testid="link-jt-youtube">@PickleFitDoc</a></li>
                <li>Facebook: <a href="https://www.facebook.com/docjtanderson" target="_blank" rel="noopener noreferrer" data-testid="link-jt-facebook">PickleFit Doc</a></li>
                <li>Phone: <a href="tel:+13527206270" data-testid="link-jt-phone">352-720-6270</a></li>
              </ul>
            </div>
            <aside className="cx-notice" role="note" data-testid="text-jt-independent">
              <Info size={20} aria-hidden="true" />
              <div><strong>Independent practitioner</strong><p>Dr. J.T. Anderson, DC is an independent practitioner with an office inside SOZO Wellness Center.</p></div>
            </aside>
          </div>
        </article>

        <article id="lauren-alvarez-schmitz" className="cx-provider" aria-labelledby="lauren-name" data-testid="card-provider-lauren-alvarez-schmitz">
          <figure className="cx-photo"><img src="/images/team/lauren-alvarez-schmitz.jpg" alt="Lauren Alvarez Schmitz, DC" loading="lazy" /></figure>
          <div className="cx-body">
            <span className="cx-label">Chiropractor</span>
            <h3 id="lauren-name">Lauren Alvarez Schmitz, DC</h3>
            <p className="cx-tagline">Family-centered chiropractic care</p>
            <p>Lauren Alvarez Schmitz earned her Bachelor of Science before completing her chiropractic education at Palmer College of Chiropractic. While there she was involved in the PX Pediatrics Club and the MoPal Club, and founded and served as president of the Applied Kinesiology Club.</p>
            <p>Her care is family-centered, drawing on a range of techniques so treatment can be matched to each person.</p>
            <dl className="cx-facts">
              <div><dt>Education</dt><dd>Bachelor of Science; Palmer College of Chiropractic</dd></div>
              <div><dt>Techniques</dt><dd><ul className="cx-chips"><li>Diversified</li><li>Thompson</li><li>Gonstead</li><li>Activator</li><li>TRT</li><li>Webster</li></ul></dd></div>
              <div><dt>Credentials</dt><dd><ul className="cx-chips"><li>Certified Shockwave Practitioner</li></ul></dd></div>
              <div><dt>Leadership</dt><dd>Founder and president, Applied Kinesiology Club; member, PX Pediatrics Club and MoPal Club</dd></div>
            </dl>
            <p className="cx-personal">A wife and mother, Lauren enjoys gardening, paddleboarding, her chickens and time with family.</p>
          </div>
        </article>
      </div>
    </section>

    <section className="section" aria-labelledby="cx-related-heading">
      <div className="container">
        <div className="cx-related">
          <div>
            <span className="eyebrow">Related treatment</span>
            <h2 id="cx-related-heading">ReGen RCT shockwave</h2>
            <p>Both chiropractors are Certified Shockwave Practitioners. Learn how ReGen RCT compares with other shockwave options on our shockwave page.</p>
          </div>
          <Link href="/services/shockwave" className="btn btn-outline" data-testid="link-related-shockwave">Explore shockwave <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <section className="cx-close" aria-labelledby="cx-close-heading">
      <div className="container">
        <div>
          <span className="eyebrow light">Next step</span>
          <h2 id="cx-close-heading">Questions about a <em>chiropractic appointment?</em></h2>
          <p>For chiropractic appointments and questions, please text or call our front desk. Interested in a broader SOZO wellness assessment? You can request one online.</p>
        </div>
        <div className="cx-close-actions">
          <a href={PHONE_HREF} className="btn btn-light" data-testid="link-close-phone"><Phone size={17} aria-hidden="true" /> {PHONE_LABEL}</a>
          <Link href="/request-assessment" className="cx-close-phone" data-testid="link-close-assessment">{ASSESSMENT_CTA} <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  </>;
}

export default ChiropracticPage;
