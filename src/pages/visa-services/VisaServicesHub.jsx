import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { touristVisas } from '../../data/destinations';
import ConsultationForm from '../../components/ConsultationForm';
import Accordion from '../../components/Accordion';

gsap.registerPlugin(ScrollTrigger);

const hubFaq = [
  { q: 'How early should I apply?', a: 'Schengen, UK and USA visas need the most time, so start 6-8 weeks before travel. UAE and Turkiye e-visas are usually much faster.' },
  { q: 'Can you help if I was refused before?', a: 'Yes. We review the refusal reason and strengthen your new application.' },
  { q: 'Do you pay the embassy fee for me?', a: 'Government and visa-centre fees are paid separately from our service fee. We tell you both before you start.' },
];

const whatWeDo = [
  'Eligibility check for your nationality and residence',
  'Personal document checklist',
  'Form filling and appointment booking',
  'Flight and hotel reservations for your application',
  'Travel insurance where required',
  'File review before submission',
  'Updates until your passport is returned',
];

export default function VisaServicesHub() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.fade-up').forEach(el => {
        gsap.fromTo(el, { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });
      gsap.utils.toArray('.split-heading').forEach(heading => {
        const text = heading.textContent;
        heading.innerHTML = '';
        text.split(' ').forEach((word, wi, arr) => {
          const ws = document.createElement('span');
          ws.className = 'word';
          for (const ch of word) {
            const c = document.createElement('span');
            c.className = 'char';
            c.textContent = ch;
            ws.appendChild(c);
          }
          heading.appendChild(ws);
          if (wi < arr.length - 1) {
            const sp = document.createElement('span');
            sp.innerHTML = '&nbsp;';
            sp.style.display = 'inline-block';
            heading.appendChild(sp);
          }
        });
        gsap.fromTo(heading.querySelectorAll('.char'),
          { y: '110%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 0.8, ease: 'power4.out', stagger: 0.025,
            scrollTrigger: { trigger: heading, start: 'top 85%' } }
        );
      });
      const cards = ref.current.querySelectorAll('.card, .dest-tile');
      gsap.fromTo(cards, { y: 60, opacity: 0, scale: 0.96 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: cards[0]?.parentElement, start: 'top 82%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      <section className="page-hero">
        <div className="page-hero__bg">
          <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80" alt="" />
        </div>
        <div className="container">
          <div className="page-hero__content">
            <span className="label">Tourist Visas</span>
            <h1 className="split-heading">Tourist Visas Made Simple</h1>
            <p>Seven destinations, one team. We check your eligibility, prepare your documents and book your appointment, so you can focus on the trip.</p>
            <div className="page-hero__actions">
              <Link to="/contact-us" className="btn btn--gold">Check My Eligibility <span className="arrow">&rarr;</span></Link>
              <a href="https://wa.me/97431104888" target="_blank" rel="noopener noreferrer" className="btn btn--outline" style={{ borderColor: 'var(--white)', color: 'var(--white)' }}>Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="label fade-up">Destinations</span>
          <h2 className="split-heading">Choose Your Destination</h2>
          <div className="grid-3" style={{ marginTop: '48px' }}>
            {touristVisas.map(v => (
              <Link key={v.slug} to={`/visa-services/${v.slug}`} className="card" style={{ textDecoration: 'none' }}>
                <img src={v.image} alt={v.name} className="card__image" />
                <div className="card__body">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '1.5rem' }}>{v.flag}</span>
                    <h4 style={{ fontSize: '1.1rem' }}>{v.name}</h4>
                  </div>
                  <p style={{ fontSize: '0.9rem' }}>{v.tagline}</p>
                  <span className="btn btn--outline btn--sm" style={{ marginTop: '16px' }}>View details <span className="arrow">&rarr;</span></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <span className="label fade-up">What We Do</span>
          <h2 className="split-heading">What We Do for Every Visa</h2>
          <div className="grid-2 fade-up" style={{ marginTop: '40px', alignItems: 'start' }}>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {whatWeDo.map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" style={{ flexShrink: 0, marginTop: 2 }}>
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/>
                  </svg>
                  <span style={{ fontWeight: 300, fontSize: '1rem', lineHeight: 1.6 }}>{item}</span>
                </li>
              ))}
            </ul>
            <div style={{ background: 'var(--white)', borderRadius: 'var(--border-radius)', padding: '32px' }}>
              <h4 style={{ marginBottom: '16px' }}>Documents Most Visas Need</h4>
              {['Passport valid for at least 6 months, with blank pages', 'Qatar ID (QID) or GCC residence permit, both sides', 'Recent passport photos to the embassy\'s size', 'Bank statements for the last 3-6 months', 'Salary certificate or employer NOC', 'Travel plan: flight and hotel reservations', 'Travel insurance (required for Schengen)'].map((d, i) => (
                <p key={i} style={{ fontSize: '0.9rem', padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>{d}</p>
              ))}
              <p style={{ marginTop: '16px', fontSize: '0.85rem', color: 'var(--text-light)' }}>Each country has its own rules. Your consultant sends you the exact checklist after the first call.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '60px', alignItems: 'start' }}>
            <div>
              <span className="label fade-up">FAQ</span>
              <h2 className="split-heading">Common Questions</h2>
            </div>
            <div className="fade-up" style={{ background: 'var(--off-white)', borderRadius: 'var(--border-radius)' }}>
              <Accordion items={hubFaq} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--gold-gradient" style={{ padding: '80px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 className="split-heading" style={{ color: 'var(--white)' }}>Not sure which visa you need?</h2>
          <p className="fade-up" style={{ color: 'rgba(255,255,255,0.85)', maxWidth: '500px', margin: '0 auto 32px' }}>We'll tell you in one call.</p>
          <Link to="/contact-us" className="btn btn--white fade-up">Book a Free Consultation <span className="arrow">&rarr;</span></Link>
        </div>
      </section>
    </div>
  );
}
