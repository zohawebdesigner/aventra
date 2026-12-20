import { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { touristVisas } from '../../data/destinations';
import ConsultationForm from '../../components/ConsultationForm';
import Accordion from '../../components/Accordion';

gsap.registerPlugin(ScrollTrigger);

const howItWorks = [
  { num: '01', title: 'Share your travel plan', desc: 'Tell us where and when you want to travel.' },
  { num: '02', title: 'Get your checklist', desc: 'We send your exact document list.' },
  { num: '03', title: 'We prepare and submit', desc: 'We fill forms, book appointments and submit.' },
  { num: '04', title: 'Collect your visa', desc: 'We track the status and let you know.' },
];

export default function VisaCountryPage() {
  const { slug } = useParams();
  const visa = touristVisas.find(v => v.slug === slug);
  const ref = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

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
    }, ref);
    return () => ctx.revert();
  }, [slug]);

  if (!visa) {
    return (
      <div style={{ padding: '200px 24px', textAlign: 'center' }}>
        <h2>Page not found</h2>
        <Link to="/visa-services" className="btn btn--primary" style={{ marginTop: '24px' }}>Back to Tourist Visas</Link>
      </div>
    );
  }

  return (
    <div ref={ref}>
      <section className="page-hero">
        <div className="page-hero__bg">
          <img src={visa.image} alt={visa.name} />
        </div>
        <div className="container">
          <div className="page-hero__content">
            <span className="label">Tourist Visa</span>
            <h1 className="split-heading">{visa.h1}</h1>
            <p>{visa.intro}</p>
            <div className="page-hero__actions">
              <Link to="/contact-us" className="btn btn--gold">{visa.cta} <span className="arrow">&rarr;</span></Link>
              <a href="https://wa.me/97431104888" target="_blank" rel="noopener noreferrer" className="btn btn--outline" style={{ borderColor: 'var(--white)', color: 'var(--white)' }}>Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
            <div>
              <span className="label fade-up">Visa Options</span>
              <h2 className="split-heading">Your Visa Options</h2>
              <div className="fade-up" style={{ marginTop: '24px' }}>
                {visa.visaOptions.map((opt, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
                    <span style={{ fontWeight: 400, fontSize: '1rem' }}>{opt}</span>
                  </div>
                ))}
              </div>
              {visa.note && (
                <div className="fade-up" style={{ marginTop: '24px', padding: '20px 24px', background: 'var(--off-white)', borderRadius: 'var(--border-radius-sm)', borderLeft: '3px solid var(--gold)' }}>
                  <p style={{ fontSize: '0.9rem', fontWeight: 400 }}>{visa.note}</p>
                </div>
              )}
            </div>
            <div>
              <span className="label fade-up">Requirements</span>
              <h2 className="split-heading">What You Need</h2>
              <div className="fade-up" style={{ marginTop: '24px', background: 'var(--off-white)', borderRadius: 'var(--border-radius)', padding: '28px' }}>
                {visa.requirements.map((req, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '10px 0', borderBottom: i < visa.requirements.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none' }}>
                    <span style={{ color: 'var(--gold)', fontWeight: '600', flexShrink: 0 }}>•</span>
                    <span style={{ fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.6 }}>{req}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <span className="label fade-up">How It Works</span>
          <h2 className="split-heading">Four Simple Steps</h2>
          <div className="grid-4 fade-up" style={{ marginTop: '48px' }}>
            {howItWorks.map((s, i) => (
              <div key={i} className="card">
                <div className="card__body" style={{ textAlign: 'center', padding: '32px 20px' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 700, color: 'var(--gold)', opacity: 0.3 }}>{s.num}</div>
                  <h4 style={{ marginBottom: '8px' }}>{s.title}</h4>
                  <p style={{ fontSize: '0.9rem' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {visa.faq.length > 0 && (
        <section className="section">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '60px', alignItems: 'start' }}>
              <div>
                <span className="label fade-up">FAQ</span>
                <h2 className="split-heading">Questions & Answers</h2>
              </div>
              <div className="fade-up" style={{ background: 'var(--off-white)', borderRadius: 'var(--border-radius)' }}>
                <Accordion items={visa.faq} />
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section section--cream">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
            <ConsultationForm service="Tourist Visa" destination={visa.shortName} />
            <div className="fade-up">
              <h3>Ready to apply?</h3>
              <p style={{ marginTop: '12px', marginBottom: '24px' }}>Book a free consultation and we'll check your eligibility, explain the process and give you a personal document checklist.</p>
              <img src={visa.image} alt={visa.name} style={{ borderRadius: 'var(--border-radius)', width: '100%', height: '300px', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
