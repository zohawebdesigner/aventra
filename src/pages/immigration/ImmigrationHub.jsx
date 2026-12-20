import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { immigration } from '../../data/destinations';
import Accordion from '../../components/Accordion';

gsap.registerPlugin(ScrollTrigger);

const whyEurope = [
  'Live and work legally, with your family beside you',
  'Travel to other Schengen countries for short visits (Portugal and Croatia)',
  'Access to European schools and healthcare',
  'A long-term path to permanent residence',
];

const faqItems = [
  { q: 'Which program is right for me?', a: 'If you have a job offer, D1. If you run a business or freelance, D2. If you work remotely for a company abroad, D8. We confirm this on the call.' },
  { q: 'Can I bring my spouse and children?', a: 'Yes, in most programs. Timing depends on the program; see the comparison table.' },
  { q: 'Do I have to live there full time?', a: 'Portugal expects you to spend most of the year there to keep and renew the permit. We explain each country\'s stay rules.' },
];

export default function ImmigrationHub() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.fade-up').forEach(el => {
        gsap.fromTo(el, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
      });
      gsap.utils.toArray('.split-heading').forEach(heading => {
        const text = heading.textContent; heading.innerHTML = '';
        text.split(' ').forEach((word, wi, arr) => {
          const ws = document.createElement('span'); ws.className = 'word';
          for (const ch of word) { const c = document.createElement('span'); c.className = 'char'; c.textContent = ch; ws.appendChild(c); }
          heading.appendChild(ws);
          if (wi < arr.length - 1) { const sp = document.createElement('span'); sp.innerHTML = '&nbsp;'; sp.style.display = 'inline-block'; heading.appendChild(sp); }
        });
        gsap.fromTo(heading.querySelectorAll('.char'), { y: '110%', opacity: 0 }, { y: '0%', opacity: 1, duration: 0.8, ease: 'power4.out', stagger: 0.025, scrollTrigger: { trigger: heading, start: 'top 85%' } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      <section className="page-hero">
        <div className="page-hero__bg"><img src="https://images.unsplash.com/photo-1534126511673-b6899657816a?w=1600&q=80" alt="" /></div>
        <div className="container">
          <div className="page-hero__content">
            <span className="label">Immigration</span>
            <h1 className="split-heading">Live in Europe With Your Family</h1>
            <p>Residency programs for entrepreneurs, remote workers and professionals, from your first consultation to your residence card.</p>
            <div className="page-hero__actions">
              <a href="#compare" className="btn btn--gold">Compare Programs <span className="arrow">&rarr;</span></a>
              <Link to="/contact-us" className="btn btn--outline" style={{ borderColor: 'var(--white)', color: 'var(--white)' }}>Book a Free Consultation</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="label fade-up">Programs</span>
          <h2 className="split-heading">Choose Your Path</h2>
          <div className="grid-2 fade-up" style={{ marginTop: '48px' }}>
            {immigration.map(prog => (
              <Link key={prog.slug} to={`/immigration/${prog.slug}`} className="card" style={{ textDecoration: 'none' }}>
                <img src={prog.image} alt={prog.name} className="card__image" />
                <div className="card__body">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '1.5rem' }}>{prog.flag}</span>
                    <h4>{prog.name}</h4>
                  </div>
                  <p style={{ fontSize: '0.9rem', marginBottom: '16px' }}>{prog.intro.substring(0, 140)}...</p>
                  <span className="btn btn--outline btn--sm">Explore <span className="arrow">&rarr;</span></span>
                </div>
              </Link>
            ))}
            <div className="card" style={{ background: 'var(--off-white)' }}>
              <div className="card__body" style={{ padding: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
                <h4>Looking for a job in Portugal?</h4>
                <p style={{ marginTop: '8px', marginBottom: '20px' }}>The D1 Work Visa is under Work in Europe — it starts with a job offer.</p>
                <Link to="/work-in-europe/portugal-d1-work-visa" className="btn btn--primary btn--sm">See the D1 Work Visa <span className="arrow">&rarr;</span></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream" id="compare">
        <div className="container">
          <span className="label fade-up">Compare</span>
          <h2 className="split-heading">Compare Programs</h2>
          <div className="fade-up" style={{ overflowX: 'auto', marginTop: '40px' }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', background: 'var(--white)', borderRadius: 'var(--border-radius)', overflow: 'hidden', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ background: 'var(--navy)', color: 'var(--white)' }}>
                  <th style={{ padding: '16px 20px', textAlign: 'left' }}>Program</th>
                  <th style={{ padding: '16px 20px', textAlign: 'left' }}>Best for</th>
                  <th style={{ padding: '16px 20px', textAlign: 'left' }}>Main requirement</th>
                  <th style={{ padding: '16px 20px', textAlign: 'left' }}>Family</th>
                  <th style={{ padding: '16px 20px', textAlign: 'left' }}>Aventra fee</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 500 }}>Portugal D1</td>
                  <td style={{ padding: '16px 20px' }}>Workers with a job offer</td>
                  <td style={{ padding: '16px 20px' }}>Employment contract with a Portuguese employer</td>
                  <td style={{ padding: '16px 20px' }}>Usually after 2 years of residence</td>
                  <td style={{ padding: '16px 20px' }}>Down payment PKR 5-10 lakh</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 500 }}>Portugal D2</td>
                  <td style={{ padding: '16px 20px' }}>Business owners and freelancers</td>
                  <td style={{ padding: '16px 20px' }}>Business plan or service contracts, and funds to live on</td>
                  <td style={{ padding: '16px 20px' }}>Can be included</td>
                  <td style={{ padding: '16px 20px' }}>QAR 35,000</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 500 }}>Portugal D8</td>
                  <td style={{ padding: '16px 20px' }}>Remote employees and freelancers</td>
                  <td style={{ padding: '16px 20px' }}>€3,680+ a month from work outside Portugal</td>
                  <td style={{ padding: '16px 20px' }}>Spouse and children can accompany</td>
                  <td style={{ padding: '16px 20px' }}>QAR 35,000</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 500 }}>Croatia Residency</td>
                  <td style={{ padding: '16px 20px' }}>Confirm route</td>
                  <td style={{ padding: '16px 20px' }}>Confirm requirement</td>
                  <td style={{ padding: '16px 20px' }}>Confirm family rule</td>
                  <td style={{ padding: '16px 20px' }}>Confirm fee</td>
                </tr>
                <tr>
                  <td style={{ padding: '16px 20px', fontWeight: 500 }}>Montenegro Residency</td>
                  <td style={{ padding: '16px 20px' }}>Confirm route</td>
                  <td style={{ padding: '16px 20px' }}>Confirm requirement</td>
                  <td style={{ padding: '16px 20px' }}>Confirm family rule</td>
                  <td style={{ padding: '16px 20px' }}>Confirm fee</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="fade-up" style={{ marginTop: '20px', fontSize: '0.85rem', color: 'var(--text-light)' }}>All Portugal permits start with a 2-year residence permit and can lead to permanent residence after 5 years. Government fees are separate from Aventra's fee.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div>
              <span className="label fade-up">Why Europe</span>
              <h2 className="split-heading">Why European Residency</h2>
              <div className="fade-up" style={{ marginTop: '24px' }}>
                {whyEurope.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '12px 0' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" style={{ flexShrink: 0, marginTop: 2 }}><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
                    <span style={{ fontWeight: 300, fontSize: '1rem', lineHeight: 1.6 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="fade-up" style={{ borderRadius: 'var(--border-radius-lg)', overflow: 'hidden' }}>
              <img src="https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80" alt="Europe" style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '60px', alignItems: 'start' }}>
            <div>
              <span className="label fade-up">FAQ</span>
              <h2 className="split-heading">Common Questions</h2>
            </div>
            <div className="fade-up" style={{ background: 'var(--white)', borderRadius: 'var(--border-radius)' }}>
              <Accordion items={faqItems} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--gold-gradient" style={{ padding: '80px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 className="split-heading" style={{ color: 'var(--white)' }}>Not sure which program fits?</h2>
          <p className="fade-up" style={{ color: 'rgba(255,255,255,0.85)', margin: '0 auto 32px', maxWidth: '500px' }}>Book a free call and get a personal plan.</p>
          <Link to="/contact-us" className="btn btn--white fade-up">Book a Free Consultation <span className="arrow">&rarr;</span></Link>
        </div>
      </section>
    </div>
  );
}
