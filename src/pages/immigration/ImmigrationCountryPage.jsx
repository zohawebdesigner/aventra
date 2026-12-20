import { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { immigration } from '../../data/destinations';
import ConsultationForm from '../../components/ConsultationForm';
import Accordion from '../../components/Accordion';

gsap.registerPlugin(ScrollTrigger);

export default function ImmigrationCountryPage() {
  const { slug } = useParams();
  const prog = immigration.find(p => p.slug === slug);
  const ref = useRef(null);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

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
  }, [slug]);

  if (!prog) {
    return <div style={{ padding: '200px 24px', textAlign: 'center' }}><h2>Page not found</h2><Link to="/immigration" className="btn btn--primary" style={{ marginTop: '24px' }}>Back to Immigration</Link></div>;
  }

  return (
    <div ref={ref}>
      <section className="page-hero">
        <div className="page-hero__bg"><img src={prog.image} alt={prog.name} /></div>
        <div className="container">
          <div className="page-hero__content">
            <span className="label">Immigration</span>
            <h1 className="split-heading">{prog.h1}</h1>
            <p>{prog.intro}</p>
            <div className="page-hero__actions">
              <Link to="/contact-us" className="btn btn--gold">{prog.cta} <span className="arrow">&rarr;</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: '40px' }}>
        <div className="container">
          <div className="key-facts fade-up">
            {prog.keyFacts.map((fact, i) => (
              <div key={i} className="key-facts__item">
                <svg className="key-facts__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
                <div className="key-facts__text">{fact}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {prog.whoFor.length > 0 && (
        <section className="section section--cream">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
              <div>
                <span className="label fade-up">Who It's For</span>
                <h2 className="split-heading">Is This Right for You?</h2>
                <div className="fade-up" style={{ marginTop: '24px' }}>
                  {prog.whoFor.map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '12px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" style={{ flexShrink: 0, marginTop: 2 }}><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
                      <span style={{ fontWeight: 300, fontSize: '1rem', lineHeight: 1.6 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="fade-up" style={{ borderRadius: 'var(--border-radius-lg)', overflow: 'hidden' }}>
                <img src={prog.image} alt="" style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
            <div>
              <span className="label fade-up">Requirements</span>
              <h2 className="split-heading">What You Need</h2>
              <div className="fade-up" style={{ marginTop: '24px', background: 'var(--off-white)', borderRadius: 'var(--border-radius)', padding: '28px' }}>
                {prog.requirements.map((req, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '10px 0', borderBottom: i < prog.requirements.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none' }}>
                    <span style={{ color: 'var(--gold)', fontWeight: '600', flexShrink: 0 }}>•</span>
                    <span style={{ fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.6 }}>{req}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <span className="label fade-up">Your Path</span>
              <h2 className="split-heading">Steps to Residency</h2>
              <div className="fade-up" style={{ marginTop: '24px' }}>
                {prog.steps.map((step, i) => (
                  <div key={i} style={{ display: 'flex', gap: '16px', padding: '16px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--gold)', color: 'var(--white)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '0.9rem', flexShrink: 0 }}>{i + 1}</div>
                    <span style={{ fontWeight: 400, fontSize: '1rem', lineHeight: 1.6, paddingTop: '6px' }}>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {prog.faq.length > 0 && (
        <section className="section section--cream">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '60px', alignItems: 'start' }}>
              <div>
                <span className="label fade-up">FAQ</span>
                <h2 className="split-heading">Questions & Answers</h2>
              </div>
              <div className="fade-up" style={{ background: 'var(--white)', borderRadius: 'var(--border-radius)' }}>
                <Accordion items={prog.faq} />
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container" style={{ maxWidth: '700px' }}>
          <ConsultationForm service="Immigration" destination={prog.name} />
        </div>
      </section>
    </div>
  );
}
