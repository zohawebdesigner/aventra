import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const trades = ['Welding / Fabrication', 'Electrical', 'Plumbing', 'Construction / Masonry', 'Painting / Finishing', 'HVAC / Refrigeration', 'Automotive Mechanic', 'Agriculture / Farming', 'Hospitality / Kitchen', 'Cleaning / Housekeeping', 'Warehouse / Logistics', 'Other'];

export default function Apply() {
  const ref = useRef(null);
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div ref={ref}>
      <section className="page-hero" style={{ minHeight: '50vh' }}>
        <div className="page-hero__bg"><img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80" alt="Worker" /></div>
        <div className="container">
          <div className="page-hero__content">
            <span className="label">Apply</span>
            <h1 className="split-heading">Apply for a European Job</h1>
            <p>Fill out the form below and we will match you with open positions in Europe.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          {submitted ? (
            <div className="fade-up" style={{ textAlign: 'center', padding: '60px 0' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--gold)', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--white)" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
              </div>
              <h2>Application Received</h2>
              <p style={{ marginTop: '12px', fontWeight: 300, maxWidth: '500px', margin: '12px auto 0' }}>Thank you for applying. A recruitment consultant will review your details and contact you within 48 hours.</p>
            </div>
          ) : (
            <>
              <span className="label fade-up">Job Application</span>
              <h2 className="split-heading">Your Details</h2>
              <form className="form fade-up" onSubmit={handleSubmit} style={{ marginTop: '36px' }}>
                <div className="form__row">
                  <div className="form__group"><label>Full Name *</label><input type="text" required placeholder="Your full name" /></div>
                  <div className="form__group"><label>WhatsApp Number *</label><input type="tel" required placeholder="+974 ..." /></div>
                </div>
                <div className="form__row">
                  <div className="form__group"><label>Email</label><input type="email" placeholder="email@example.com" /></div>
                  <div className="form__group"><label>Nationality *</label><input type="text" required placeholder="e.g. Pakistani" /></div>
                </div>
                <div className="form__row">
                  <div className="form__group"><label>Current Country *</label><input type="text" required placeholder="e.g. Qatar" /></div>
                  <div className="form__group">
                    <label>Primary Trade / Skill *</label>
                    <select required defaultValue="">
                      <option value="" disabled>Select your trade</option>
                      {trades.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form__group">
                  <label>Years of Experience *</label>
                  <select required defaultValue="">
                    <option value="" disabled>Select</option>
                    <option>Less than 1 year</option>
                    <option>1–3 years</option>
                    <option>3–5 years</option>
                    <option>5–10 years</option>
                    <option>10+ years</option>
                  </select>
                </div>
                <div className="form__group">
                  <label>Preferred Destination</label>
                  <select defaultValue="">
                    <option value="">No preference</option>
                    <option>Croatia</option>
                    <option>Bosnia & Herzegovina</option>
                    <option>Montenegro</option>
                    <option>Moldova</option>
                    <option>Portugal</option>
                    <option>Malta</option>
                  </select>
                </div>
                <div className="form__group">
                  <label>Tell Us About Yourself</label>
                  <textarea rows="4" placeholder="Briefly describe your work experience, certifications, and what kind of job you are looking for..." />
                </div>
                <button type="submit" className="btn btn--gold" style={{ marginTop: '8px' }}>Submit Application <span className="arrow">&rarr;</span></button>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
