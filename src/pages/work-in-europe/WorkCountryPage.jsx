import { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { workInEurope } from '../../data/destinations';
import ConsultationForm from '../../components/ConsultationForm';
import Accordion from '../../components/Accordion';

gsap.registerPlugin(ScrollTrigger);

const recruitSteps = [
  { num: '01', title: 'Apply online', desc: 'Choose your trade and country and upload your CV.' },
  { num: '02', title: 'Screening call', desc: 'We check your experience, documents and English.' },
  { num: '03', title: 'Skills proof', desc: 'Some roles need a short working video or a trade test.' },
  { num: '04', title: 'Employer selection', desc: 'The employer reviews your profile and confirms the offer.' },
  { num: '05', title: 'Contract and work permit', desc: 'You sign the contract; the employer applies for your work permit.' },
  { num: '06', title: 'Visa and travel', desc: 'We prepare your visa file and brief you before departure.' },
];

export default function WorkCountryPage() {
  const { slug } = useParams();
  const job = workInEurope.find(j => j.slug === slug);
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

  if (!job) {
    return <div style={{ padding: '200px 24px', textAlign: 'center' }}><h2>Page not found</h2><Link to="/work-in-europe" className="btn btn--primary" style={{ marginTop: '24px' }}>Back to Jobs</Link></div>;
  }

  return (
    <div ref={ref}>
      <section className="page-hero">
        <div className="page-hero__bg"><img src={job.image} alt={job.name} /></div>
        <div className="container">
          <div className="page-hero__content">
            <span className="label">Work in Europe</span>
            <h1 className="split-heading">{job.h1}</h1>
            <p>{job.intro}</p>
            <div className="page-hero__actions">
              <Link to="/apply" className="btn btn--gold">{job.cta} <span className="arrow">&rarr;</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: '40px' }}>
        <div className="container">
          <div className="key-facts fade-up">
            <div className="key-facts__item">
              <svg className="key-facts__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>
              <div className="key-facts__text"><strong>{job.openings}</strong> openings</div>
            </div>
            <div className="key-facts__item">
              <svg className="key-facts__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
              <div className="key-facts__text"><strong>{job.salary}</strong> a month</div>
            </div>
            <div className="key-facts__item">
              <svg className="key-facts__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
              <div className="key-facts__text">{job.whoCanApply}</div>
            </div>
          </div>
        </div>
      </section>

      {job.trades.length > 0 && (
        <section className="section section--cream">
          <div className="container">
            <span className="label fade-up">Open Positions</span>
            <h2 className="split-heading">Trades We're Hiring</h2>
            <div className="grid-3 fade-up" style={{ marginTop: '40px' }}>
              {job.trades.map((t, i) => (
                <div key={i} className="card">
                  <div className="card__body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 500 }}>{t.name}</span>
                    <span style={{ color: 'var(--gold)', fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap' }}>{t.salary}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <span className="label fade-up">Process</span>
          <h2 className="split-heading">How It Works</h2>
          <div className="grid-3 fade-up" style={{ marginTop: '48px' }}>
            {recruitSteps.map((s, i) => (
              <div key={i} className="card">
                <div className="card__body" style={{ padding: '28px' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 700, color: 'var(--gold)', opacity: 0.3 }}>{s.num}</div>
                  <h4 style={{ marginBottom: '8px', fontSize: '1rem' }}>{s.title}</h4>
                  <p style={{ fontSize: '0.9rem' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {job.faq.length > 0 && (
        <section className="section section--cream">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '60px', alignItems: 'start' }}>
              <div>
                <span className="label fade-up">FAQ</span>
                <h2 className="split-heading">Questions & Answers</h2>
              </div>
              <div className="fade-up" style={{ background: 'var(--white)', borderRadius: 'var(--border-radius)' }}>
                <Accordion items={job.faq} />
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <ConsultationForm service="Work in Europe" destination={job.name.replace('Jobs in ', '')} />
        </div>
      </section>
    </div>
  );
}
