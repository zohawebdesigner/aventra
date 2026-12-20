import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { workInEurope } from '../../data/destinations';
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

const faqItems = [
  { q: 'Can I apply from Pakistan?', a: 'Yes, for Portugal D1 and Malta. Croatia, Bosnia, Montenegro and Moldova currently accept the nationalities shown on each page.' },
  { q: 'Are accommodation and food included?', a: 'It depends on the employer. Each country page lists what\'s included.' },
  { q: 'How long does it take?', a: 'Most work permits take 3-6 months from employer selection to travel.' },
];

export default function WorkInEuropeHub() {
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
        <div className="page-hero__bg">
          <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80" alt="" />
        </div>
        <div className="container">
          <div className="page-hero__content">
            <span className="label">Work in Europe</span>
            <h1 className="split-heading">Work in Europe With a Real Contract</h1>
            <p>We recruit for employers in six European countries, in construction, transport, factories, hotels, care and office work. Every role has a stated salary and a signed contract before you travel.</p>
            <div className="page-hero__actions">
              <Link to="/apply" className="btn btn--gold">Apply Now <span className="arrow">&rarr;</span></Link>
              <a href="#countries" className="btn btn--outline" style={{ borderColor: 'var(--white)', color: 'var(--white)' }}>Find Jobs by Country</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: '60px' }}>
        <div className="container">
          <div className="stats-strip fade-up" style={{ justifyContent: 'center', gap: '64px' }}>
            <div className="stats-strip__item"><div className="stats-strip__number">295</div><div className="stats-strip__label">Current openings</div></div>
            <div className="stats-strip__item"><div className="stats-strip__number">6</div><div className="stats-strip__label">Countries</div></div>
            <div className="stats-strip__item"><div className="stats-strip__number">€3,000</div><div className="stats-strip__label">Salaries up to</div></div>
          </div>
        </div>
      </section>

      <section className="section section--cream" id="countries">
        <div className="container">
          <span className="label fade-up">Choose a Country</span>
          <h2 className="split-heading">Where Do You Want to Work?</h2>
          <div className="grid-3 fade-up" style={{ marginTop: '48px' }}>
            {workInEurope.map(job => (
              <Link key={job.slug} to={`/work-in-europe/${job.slug}`} className="card" style={{ textDecoration: 'none' }}>
                <img src={job.image} alt={job.name} className="card__image" />
                <div className="card__body">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '1.5rem' }}>{job.flag}</span>
                    <h4 style={{ fontSize: '1.1rem' }}>{job.name}</h4>
                  </div>
                  <p style={{ fontSize: '0.85rem', marginBottom: '12px' }}>{job.intro.substring(0, 120)}...</p>
                  <div style={{ display: 'flex', gap: '16px', fontSize: '0.8rem', color: 'var(--gold)', fontWeight: 600 }}>
                    <span>{job.salary}/mo</span>
                    <span>{job.openings} openings</span>
                  </div>
                  <span className="btn btn--outline btn--sm" style={{ marginTop: '16px' }}>View jobs <span className="arrow">&rarr;</span></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="label fade-up">How It Works</span>
          <h2 className="split-heading">How Recruitment Works</h2>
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

      <section className="section section--dark">
        <div className="container">
          <span className="label fade-up">Our Promise</span>
          <h2 className="split-heading" style={{ color: 'var(--white)' }}>Our Promise to Job Seekers</h2>
          <div className="grid-3 fade-up" style={{ marginTop: '40px' }}>
            {[
              { title: 'Real employers only', desc: 'With the salary stated in writing.' },
              { title: 'No job is final', desc: 'Until you sign a contract with the employer.' },
              { title: 'Transparent fees', desc: 'You get a receipt for every payment.' },
            ].map((p, i) => (
              <div key={i} className="card card--dark">
                <div className="card__body" style={{ padding: '32px' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" style={{ marginBottom: '16px' }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  <h4 style={{ color: 'var(--white)', marginBottom: '8px' }}>{p.title}</h4>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '60px', alignItems: 'start' }}>
            <div>
              <span className="label fade-up">FAQ</span>
              <h2 className="split-heading">Questions & Answers</h2>
            </div>
            <div className="fade-up" style={{ background: 'var(--off-white)', borderRadius: 'var(--border-radius)' }}>
              <Accordion items={faqItems} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--gold-gradient" style={{ padding: '80px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 className="split-heading" style={{ color: 'var(--white)' }}>Found your trade?</h2>
          <p className="fade-up" style={{ color: 'rgba(255,255,255,0.85)', margin: '0 auto 32px', maxWidth: '400px' }}>Apply in 5 minutes.</p>
          <Link to="/apply" className="btn btn--white fade-up">Apply Now <span className="arrow">&rarr;</span></Link>
        </div>
      </section>
    </div>
  );
}
