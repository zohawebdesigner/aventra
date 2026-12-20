import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ConsultationForm from '../components/ConsultationForm';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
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
      <section className="page-hero" style={{ minHeight: '50vh' }}>
        <div className="page-hero__bg"><img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80" alt="Doha" /></div>
        <div className="container">
          <div className="page-hero__content">
            <span className="label">Contact</span>
            <h1 className="split-heading">Get in Touch</h1>
            <p>Book a free consultation or drop us a message. We reply within 24 hours.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '60px', alignItems: 'start' }}>
            <div>
              <span className="label fade-up">Contact Info</span>
              <h2 className="split-heading">Reach Us Directly</h2>
              <div className="fade-up" style={{ marginTop: '32px' }}>
                <div style={{ padding: '20px 0', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                  <h5 style={{ marginBottom: '6px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-light)' }}>Office</h5>
                  <p style={{ fontWeight: 400 }}>Doha, Qatar</p>
                </div>
                <div style={{ padding: '20px 0', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                  <h5 style={{ marginBottom: '6px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-light)' }}>Phone / WhatsApp</h5>
                  <a href="tel:+97433557700" style={{ color: 'var(--navy)', fontWeight: 400, textDecoration: 'none' }}>+974 3355 7700</a>
                </div>
                <div style={{ padding: '20px 0', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                  <h5 style={{ marginBottom: '6px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-light)' }}>Email</h5>
                  <a href="mailto:info@aventraconsultancy.com" style={{ color: 'var(--navy)', fontWeight: 400, textDecoration: 'none' }}>info@aventraconsultancy.com</a>
                </div>
                <div style={{ padding: '20px 0' }}>
                  <h5 style={{ marginBottom: '6px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-light)' }}>Hours</h5>
                  <p style={{ fontWeight: 400 }}>Sun – Thu: 9 am – 6 pm (Doha time)<br />Sat: 10 am – 2 pm</p>
                </div>
              </div>

              <div className="fade-up" style={{ marginTop: '32px', borderRadius: 'var(--border-radius)', overflow: 'hidden', height: '240px', background: '#e5e5e5' }}>
                <iframe
                  title="Aventra office location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d230867.33694351418!2d51.3883!3d25.2854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45c534ffdce87f%3A0x1cfa88cf3549b10e!2sDoha!5e0!3m2!1sen!2sqa!4v1700000000000!5m2!1sen!2sqa"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                />
              </div>
            </div>
            <div className="fade-up">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
