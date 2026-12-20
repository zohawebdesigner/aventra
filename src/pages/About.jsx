import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const values = [
  { title: 'Transparency', desc: 'No hidden fees, no surprises. You see the full cost and timeline before you commit.' },
  { title: 'Personal Attention', desc: 'Your case is handled by a named consultant who answers your calls, not a call centre.' },
  { title: 'Results', desc: 'We measure ourselves by visas granted and families reunited, not files opened.' },
  { title: 'Ethical Practice', desc: 'We follow immigration rules to the letter and never promise what we cannot deliver.' },
];

const milestones = [
  { year: '2019', text: 'Founded in Doha, Qatar, with a focus on visit visas for the Gulf community.' },
  { year: '2020', text: 'Expanded into European work-visa recruitment for skilled tradespeople.' },
  { year: '2022', text: 'Launched immigration residency programs for Portugal, Croatia and Montenegro.' },
  { year: '2024', text: 'Serving clients from 30+ nationalities with a team of 15+ consultants.' },
];

export default function About() {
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
        <div className="page-hero__bg"><img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80" alt="Doha skyline" /></div>
        <div className="container">
          <div className="page-hero__content">
            <span className="label">About Us</span>
            <h1 className="split-heading">Aventra Consultancy & Services</h1>
            <p>A Doha-based consultancy helping families visit, work and live abroad since 2019.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div>
              <span className="label fade-up">Our Story</span>
              <h2 className="split-heading">Built on Trust, Driven by Results</h2>
              <p className="fade-up" style={{ marginTop: '20px', lineHeight: 1.8, fontWeight: 300 }}>
                Aventra started with a simple idea: immigration should be straightforward. Too many people were paying too much for too little — unclear timelines, hidden fees, and consultants who disappeared after the deposit cleared.
              </p>
              <p className="fade-up" style={{ marginTop: '16px', lineHeight: 1.8, fontWeight: 300 }}>
                We built Aventra to be different. Every client gets a named consultant, a clear fee schedule, and honest advice — including when a program is not right for them. Five years on, we serve clients from 30+ nationalities across tourist visas, European work permits and residency programs.
              </p>
            </div>
            <div className="fade-up" style={{ borderRadius: 'var(--border-radius-lg)', overflow: 'hidden' }}>
              <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80" alt="Team" style={{ width: '100%', height: '420px', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <span className="label fade-up" style={{ color: 'var(--gold)' }}>Our Values</span>
          <h2 className="split-heading" style={{ color: 'var(--white)' }}>What We Stand For</h2>
          <div className="grid-2 fade-up" style={{ marginTop: '48px' }}>
            {values.map((v, i) => (
              <div key={i} className="card" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="card__body" style={{ padding: '32px' }}>
                  <h4 style={{ color: 'var(--gold)', marginBottom: '12px' }}>{v.title}</h4>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontWeight: 300, lineHeight: 1.7 }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <span className="label fade-up" style={{ textAlign: 'center', display: 'block' }}>Timeline</span>
          <h2 className="split-heading" style={{ textAlign: 'center' }}>Our Journey</h2>
          <div className="fade-up" style={{ marginTop: '48px' }}>
            {milestones.map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: '28px', padding: '28px 0', borderBottom: i < milestones.length - 1 ? '1px solid rgba(0,0,0,0.08)' : 'none' }}>
                <div style={{ color: 'var(--gold)', fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 700, flexShrink: 0, width: '80px' }}>{m.year}</div>
                <p style={{ fontWeight: 300, lineHeight: 1.7, paddingTop: '8px' }}>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="label fade-up">Numbers</span>
          <h2 className="split-heading">Aventra at a Glance</h2>
          <div className="stats-strip fade-up" style={{ marginTop: '48px' }}>
            <div className="stats-strip__item"><div className="stats-strip__number">5+</div><div className="stats-strip__label">Years in Business</div></div>
            <div className="stats-strip__item"><div className="stats-strip__number">30+</div><div className="stats-strip__label">Nationalities Served</div></div>
            <div className="stats-strip__item"><div className="stats-strip__number">15+</div><div className="stats-strip__label">Team Members</div></div>
            <div className="stats-strip__item"><div className="stats-strip__number">7</div><div className="stats-strip__label">Destination Countries</div></div>
          </div>
        </div>
      </section>

      <section className="section section--gold-gradient" style={{ padding: '80px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 className="split-heading" style={{ color: 'var(--white)' }}>Ready to Start Your Journey?</h2>
          <p className="fade-up" style={{ color: 'rgba(255,255,255,0.85)', margin: '0 auto 32px', maxWidth: '500px' }}>Book a free consultation and let us find the right path for you.</p>
          <Link to="/contact-us" className="btn btn--white fade-up">Book a Free Consultation <span className="arrow">&rarr;</span></Link>
        </div>
      </section>
    </div>
  );
}
